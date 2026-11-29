/**
 * =============================================================================
 * RAYBUILD GROUP — GOOGLE APPS SCRIPT LEAD MANAGEMENT & EMAIL NOTIFICATION API
 * =============================================================================
 *
 * Stores all website enquiries into dedicated sheets inside your private
 * Google Spreadsheet:
 *   1. "Group Leads"
 *   2. "Solar Leads"
 *   3. "Construction Leads"
 *
 * After each lead is successfully saved to the spreadsheet, an HTML email
 * notification is automatically sent to: atharva@acpce.ac.in
 *
 * SETUP:
 *   1. Create a Google Spreadsheet (keep it private — Restricted access).
 *   2. Open Extensions -> Apps Script, paste this entire file into Code.gs.
 *   3. (Optional) In Project Settings -> Script Properties, add:
 *        SHARED_SECRET = <any-strong-random-secret>
 *      and set the same value in your website's GOOGLE_APPS_SCRIPT_SECRET env var.
 *   4. Run `setupSheets` once to initialize headers and formatting.
 *   5. Click Deploy -> New deployment -> Web app:
 *        - Execute as: Me
 *        - Who has access: Anyone
 *   6. Copy the Web App URL into your website's server-side .env.local as:
 *        GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/.../exec
 *   7. Run `testLeadSubmission` from the editor to verify sheet + email delivery.
 */

var NOTIFICATION_EMAIL = "atharva@acpce.ac.in";
var TIMEZONE = "Asia/Kolkata";
var DUPLICATE_WINDOW_MINUTES = 5;

var SHEET_CONFIG = {
  group: {
    name: "Group Leads",
    divisionLabel: "Raybuild Group",
    headers: [
      "Timestamp",
      "Customer Name",
      "Email",
      "Contact Number",
      "Service Interest",
      "Message",
      "Source Page",
      "Form Type",
    ],
    accentColor: "#111827",
  },
  solar: {
    name: "Solar Leads",
    divisionLabel: "Raybuild Solar",
    headers: [
      "Timestamp",
      "Customer Name",
      "Contact Number",
      "Email",
      "Location / City",
      "Average Monthly Electricity Bill",
      "Available Roof Space",
      "Service Type",
      "Message",
      "Source Page",
      "Form Type",
    ],
    accentColor: "#D97706",
  },
  construction: {
    name: "Construction Leads",
    divisionLabel: "Raybuild Construction",
    headers: [
      "Timestamp",
      "Customer Name",
      "Contact Number",
      "Email",
      "Project Location",
      "Total Area / Plot Size",
      "Service Type",
      "Message",
      "Source Page",
      "Form Type",
    ],
    accentColor: "#1E3A5F",
  },
};

/**
 * Run once from Apps Script editor to pre-create and style all three sheets.
 */
function setupSheets() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(SHEET_CONFIG).forEach(function (key) {
    getOrCreateSheet_(ss, SHEET_CONFIG[key]);
  });
}

/**
 * HTTP GET health check (does not expose any private lead data).
 */
function doGet() {
  return jsonResponse_({
    ok: true,
    service: "Raybuild Group Lead Management API",
    status: "ready",
  });
}

/**
 * HTTP POST endpoint called by the Raybuild Next.js server-side /api/leads route.
 */
function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);

    if (!e || !e.postData || !e.postData.contents) {
      return jsonResponse_({ ok: false, error: "Empty request body." });
    }

    var payload;
    try {
      payload = JSON.parse(e.postData.contents);
    } catch (parseErr) {
      return jsonResponse_({ ok: false, error: "Malformed JSON payload." });
    }

    // Optional shared secret validation (configure SHARED_SECRET in Script Properties)
    var expectedSecret = PropertiesService.getScriptProperties().getProperty("SHARED_SECRET");
    if (expectedSecret && payload.shared_secret !== expectedSecret) {
      return jsonResponse_({ ok: false, error: "Unauthorized request." });
    }

    // Server-side honeypot check
    if (cleanText_(payload.company_website, 100) !== "") {
      return jsonResponse_({ ok: true, saved: false, emailSent: false, ignored: true });
    }

    var division = normalizeDivision_(payload.division);
    if (!division) {
      return jsonResponse_({ ok: false, error: "Invalid division specified." });
    }

    // Sanitize and validate all fields
    var lead = {
      division: division,
      customer_name: cleanText_(payload.customer_name, 120),
      contact_number: cleanText_(payload.contact_number, 25),
      email: cleanText_(payload.email, 160),
      location: cleanText_(payload.location, 160),
      monthly_bill: cleanNumeric_(payload.monthly_bill, 30),
      roof_space: cleanNumeric_(payload.roof_space, 30),
      project_area: cleanNumeric_(payload.project_area, 30),
      service_type: cleanText_(payload.service_type, 140),
      message: cleanText_(payload.message, 2000),
      source_page: cleanText_(payload.source_page || "/", 240),
      form_type: cleanText_(payload.form_type || "Website Enquiry Form", 80),
    };

    var validationError = validateLead_(lead);
    if (validationError) {
      return jsonResponse_({ ok: false, error: validationError });
    }

    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var config = SHEET_CONFIG[division];
    var sheet = getOrCreateSheet_(ss, config);

    // Prevent accidental duplicate submissions within DUPLICATE_WINDOW_MINUTES
    if (isDuplicateLead_(sheet, division, lead)) {
      return jsonResponse_({
        ok: true,
        saved: true,
        duplicate: true,
        emailSent: false,
        sheet: config.name,
        message: "Enquiry already received recently.",
      });
    }

    var now = new Date();
    var formattedTimestamp = Utilities.formatDate(now, TIMEZONE, "dd-MMM-yyyy hh:mm:ss a 'IST'");

    var rowValues = buildRowValues_(division, formattedTimestamp, lead);
    sheet.appendRow(rowValues);
    SpreadsheetApp.flush();

    var savedRowNumber = sheet.getLastRow();

    // Send HTML email notification ONLY after the row is confirmed saved
    var emailSent = false;
    var emailError = null;
    try {
      sendNotificationEmail_(config, lead, formattedTimestamp);
      emailSent = true;
    } catch (mailErr) {
      emailError = String(mailErr);
      Logger.log("Raybuild email notification error: " + emailError);
    }

    return jsonResponse_({
      ok: true,
      saved: true,
      emailSent: emailSent,
      emailError: emailError,
      sheet: config.name,
      row: savedRowNumber,
      timestamp: formattedTimestamp,
    });
  } catch (err) {
    Logger.log("Raybuild doPost error: " + String(err));
    return jsonResponse_({
      ok: false,
      saved: false,
      error: "Internal server error while saving lead.",
    });
  } finally {
    try {
      lock.releaseLock();
    } catch (_) {}
  }
}

/**
 * Creates the target sheet with styled headers if it does not exist yet.
 */
function getOrCreateSheet_(ss, config) {
  var sheet = ss.getSheetByName(config.name);
  if (!sheet) {
    sheet = ss.insertSheet(config.name);
  }

  if (sheet.getLastRow() === 0) {
    sheet.appendRow(config.headers);
    var headerRange = sheet.getRange(1, 1, 1, config.headers.length);
    headerRange
      .setBackground(config.accentColor)
      .setFontColor("#FFFFFF")
      .setFontWeight("bold")
      .setHorizontalAlignment("left")
      .setVerticalAlignment("middle");
    sheet.setRowHeight(1, 34);
    sheet.setFrozenRows(1);
    for (var i = 1; i <= config.headers.length; i++) {
      sheet.setColumnWidth(i, i === 1 ? 195 : 175);
    }
  }
  return sheet;
}

/**
 * Validates required fields per division on the server side.
 */
function validateLead_(lead) {
  if (!lead.customer_name || lead.customer_name.length < 2) {
    return "Please enter a valid customer name.";
  }

  if (!/^[+]?[\d\s()-]{8,18}$/.test(lead.contact_number)) {
    return "Please enter a valid contact number.";
  }

  if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
    return "Please enter a valid email address.";
  }

  if (lead.division === "group") {
    if (!lead.email) {
      return "Email address is required for Raybuild Group enquiries.";
    }
    if (!lead.message || lead.message.length < 3) {
      return "Please include a short message about your requirement.";
    }
  }

  if (lead.division === "solar") {
    if (!lead.location) return "Location / City is required.";
    if (!lead.service_type) return "Please select a Solar requirement.";
    if (lead.monthly_bill === "") return "Average Monthly Electricity Bill is required.";
    if (lead.roof_space === "") return "Available Roof Space is required.";
  }

  if (lead.division === "construction") {
    if (!lead.location) return "Project Location is required.";
    if (!lead.service_type) return "Please select a Project requirement.";
    if (lead.project_area === "") return "Total Area / Plot Size is required.";
  }

  return null;
}

/**
 * Builds the spreadsheet row matching the division's column schema.
 * Uses safeCell_() to neutralize spreadsheet formula injection (=, +, -, @).
 */
function buildRowValues_(division, timestamp, lead) {
  if (division === "group") {
    return [
      timestamp,
      safeCell_(lead.customer_name),
      safeCell_(lead.email),
      safeCell_(lead.contact_number),
      safeCell_(lead.service_type || "General Enquiry"),
      safeCell_(lead.message),
      safeCell_(lead.source_page),
      safeCell_(lead.form_type),
    ];
  }

  if (division === "solar") {
    return [
      timestamp,
      safeCell_(lead.customer_name),
      safeCell_(lead.contact_number),
      safeCell_(lead.email),
      safeCell_(lead.location),
      safeCell_(lead.monthly_bill),
      safeCell_(lead.roof_space),
      safeCell_(lead.service_type),
      safeCell_(lead.message),
      safeCell_(lead.source_page),
      safeCell_(lead.form_type),
    ];
  }

  return [
    timestamp,
    safeCell_(lead.customer_name),
    safeCell_(lead.contact_number),
    safeCell_(lead.email),
    safeCell_(lead.location),
    safeCell_(lead.project_area),
    safeCell_(lead.service_type),
    safeCell_(lead.message),
    safeCell_(lead.source_page),
    safeCell_(lead.form_type),
  ];
}

/**
 * Checks the last 20 rows for a duplicate phone + service submission within
 * DUPLICATE_WINDOW_MINUTES to prevent accidental double-submits.
 */
function isDuplicateLead_(sheet, division, lead) {
  var lastRow = sheet.getLastRow();
  if (lastRow <= 1) return false;

  var checkCount = Math.min(20, lastRow - 1);
  var startRow = lastRow - checkCount + 1;
  var numCols = SHEET_CONFIG[division].headers.length;
  var rows = sheet.getRange(startRow, 1, checkCount, numCols).getValues();

  var targetPhone = normalizePhone_(lead.contact_number);
  var targetService = (lead.service_type || "").toLowerCase();
  var phoneColIdx = division === "group" ? 3 : 2;
  var serviceColIdx = division === "group" ? 4 : division === "solar" ? 7 : 6;
  var cutoffMs = Date.now() - DUPLICATE_WINDOW_MINUTES * 60 * 1000;

  for (var i = rows.length - 1; i >= 0; i--) {
    var row = rows[i];
    var rowPhone = normalizePhone_(String(row[phoneColIdx] || ""));
    var rowService = String(row[serviceColIdx] || "").toLowerCase();
    if (rowPhone === targetPhone && rowService === targetService) {
      var parsedDate = new Date(String(row[0] || "").replace(" IST", " +0530"));
      if (!isNaN(parsedDate.getTime()) && parsedDate.getTime() >= cutoffMs) {
        return true;
      }
    }
  }
  return false;
}

/**
 * Sends a clean, professionally formatted HTML email notification to
 * atharva@acpce.ac.in with all available fields dynamically rendered.
 */
function sendNotificationEmail_(config, lead, timestamp) {
  var subject = "New Website Enquiry Received – " + config.divisionLabel;

  var detailRows = [
    ["Division", config.divisionLabel],
    ["Customer Name", lead.customer_name],
    ["Contact Number", lead.contact_number],
  ];

  if (lead.email) detailRows.push(["Email Address", lead.email]);
  if (lead.location) detailRows.push(["Location", lead.location]);
  if (lead.monthly_bill) detailRows.push(["Average Monthly Electricity Bill", "Rs. " + lead.monthly_bill]);
  if (lead.roof_space) detailRows.push(["Available Roof Space", lead.roof_space + " sq. ft."]);
  if (lead.project_area) detailRows.push(["Total Area / Plot Size", lead.project_area + " sq. ft."]);
  if (lead.service_type) detailRows.push(["Service Interested In", lead.service_type]);
  if (lead.message) detailRows.push(["Message", lead.message]);

  detailRows.push(["Submission Date & Time", timestamp]);
  detailRows.push(["Source Page", lead.source_page]);
  detailRows.push(["Form Type", lead.form_type]);

  var rowsHtml = detailRows
    .map(function (pair) {
      var isHighlight = pair[0] === "Contact Number" || pair[0] === "Customer Name" || pair[0] === "Email Address";
      return (
        '<tr>' +
        '<td style="padding:11px 16px;border-bottom:1px solid #e5e7eb;font-size:13px;font-weight:600;color:#4b5563;width:38%;vertical-align:top;background:#f9fafb;">' +
        escapeHtml_(pair[0]) +
        "</td>" +
        '<td style="padding:11px 16px;border-bottom:1px solid #e5e7eb;font-size:14px;color:' +
        (isHighlight ? "#111827" : "#1f2937") +
        ";font-weight:" +
        (isHighlight ? "700" : "400") +
        ';vertical-align:top;">' +
        escapeHtml_(pair[1]).replace(/\n/g, "<br/>") +
        "</td>" +
        "</tr>"
      );
    })
    .join("");

  var plainBody =
    "Hello,\n\n" +
    "A new enquiry has been submitted through the Raybuild Group website.\n\n" +
    "Lead Details\n" +
    detailRows
      .map(function (pair) {
        return "- " + pair[0] + ": " + pair[1];
      })
      .join("\n") +
    "\n\nPlease review the enquiry and contact the customer accordingly.\n\n" +
    "Regards,\nRaybuild Group – Website Lead Management System";

  var htmlBody =
    '<!DOCTYPE html><html><body style="margin:0;padding:24px;background:#f3f4f6;font-family:-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica,Arial,sans-serif;color:#111827;">' +
    '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="max-width:620px;margin:0 auto;background:#ffffff;border-radius:12px;overflow:hidden;border:1px solid #e5e7eb;">' +
    '<tr><td style="background:' +
    config.accentColor +
    ';padding:24px 28px;color:#ffffff;">' +
    '<div style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;opacity:0.85;font-weight:700;">RAYBUILD GROUP · LEAD MANAGEMENT</div>' +
    '<h1 style="margin:8px 0 4px;font-size:22px;line-height:1.25;font-weight:700;">New Website Enquiry Received</h1>' +
    '<div style="font-size:14px;opacity:0.92;">Division: ' +
    escapeHtml_(config.divisionLabel) +
    "</div>" +
    "</td></tr>" +
    '<tr><td style="padding:26px 28px;">' +
    '<p style="margin:0 0 18px;font-size:15px;line-height:1.6;color:#374151;">Hello,<br/><br/>A new enquiry has been submitted through the <strong>Raybuild Group</strong> website and saved to the <strong>' +
    escapeHtml_(config.name) +
    "</strong> sheet.</p>" +
    '<table role="presentation" cellpadding="0" cellspacing="0" width="100%" style="border-collapse:collapse;border:1px solid #e5e7eb;border-radius:8px;overflow:hidden;">' +
    rowsHtml +
    "</table>" +
    '<p style="margin:22px 0 0;font-size:14px;line-height:1.6;color:#4b5563;">Please review the enquiry and contact the customer accordingly.</p>' +
    '<p style="margin:18px 0 0;font-size:13px;line-height:1.6;color:#6b7280;">Regards,<br/><strong style="color:#111827;">Raybuild Group – Website Lead Management System</strong></p>' +
    "</td></tr>" +
    "</table></body></html>";

  var mailOptions = {
    to: NOTIFICATION_EMAIL,
    subject: subject,
    body: plainBody,
    htmlBody: htmlBody,
    name: "Raybuild Group Lead System",
  };

  if (lead.email) {
    mailOptions.replyTo = lead.email;
  }

  MailApp.sendEmail(mailOptions);
}

/**
 * One-click verification helper — run this inside the Apps Script editor
 * to confirm that all sheets are created, a test row is written, and
 * an email arrives at atharva@acpce.ac.in.
 */
function testLeadSubmission() {
  setupSheets();
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        division: "solar",
        customer_name: "Test Verification Lead",
        contact_number: "+91 9876543210",
        email: "test.lead@example.com",
        location: "Navi Mumbai",
        monthly_bill: "4500",
        roof_space: "800",
        service_type: "Residential Rooftop",
        message: "Automated verification test from Google Apps Script editor.",
        source_page: "/solar/contact",
        form_type: "Contact Form",
      }),
    },
  };
  var result = doPost(fakeEvent);
  Logger.log(result.getContent());
}

/* =========================== UTILITIES =========================== */

function normalizeDivision_(value) {
  var normalized = String(value || "").trim().toLowerCase();
  if (normalized === "group" || normalized === "solar" || normalized === "construction") {
    return normalized;
  }
  return "";
}

function cleanText_(value, maxLength) {
  var str = String(value == null ? "" : value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
  if (maxLength && str.length > maxLength) {
    return str.slice(0, maxLength);
  }
  return str;
}

function cleanNumeric_(value, maxLength) {
  var str = cleanText_(value, maxLength).replace(/[^\d.,]/g, "");
  return str;
}

function normalizePhone_(value) {
  return String(value || "").replace(/\D/g, "").slice(-10);
}

function safeCell_(value) {
  var str = String(value == null ? "" : value);
  if (/^[=+\-@\t\r]/.test(str)) {
    return "'" + str;
  }
  return str;
}

function escapeHtml_(str) {
  return String(str == null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function jsonResponse_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(
    ContentService.MimeType.JSON
  );
}
