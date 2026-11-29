import { NextRequest, NextResponse } from "next/server";

type Division = "group" | "solar" | "construction";

interface SanitizedLead {
  division: Division;
  customer_name: string;
  contact_number: string;
  email: string;
  location: string;
  monthly_bill: string;
  roof_space: string;
  project_area: string;
  service_type: string;
  message: string;
  source_page: string;
  form_type: string;
}

const DEFAULT_APPS_SCRIPT_URL =
  "https://script.google.com/macros/s/AKfycbwYhNKxJbIpR6xLaT7uUL3vuIo1uhY5kV1ezDeddBUz80UO8sQyQ63jUCTws13DwCY/exec";

const ALLOWED_APPS_SCRIPT_HOSTS = new Set([
  "script.google.com",
  "script.googleusercontent.com",
]);

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 15;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000;

const ipBuckets = new Map<string, number[]>();
const recentSubmissions = new Map<string, number>();

function cleanText(value: unknown, maxLength: number): string {
  if (typeof value !== "string" && typeof value !== "number") return "";
  return String(value)
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim()
    .slice(0, maxLength);
}

function cleanNumeric(value: unknown, maxLength: number): string {
  return cleanText(value, maxLength).replace(/[^\d.,]/g, "");
}

function normalizePhone(value: string): string {
  return value.replace(/\D/g, "").slice(-10);
}

function getClientKey(req: NextRequest): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    return forwarded.split(",")[0].trim().slice(0, 64);
  }
  return req.headers.get("x-real-ip")?.trim().slice(0, 64) || "unknown";
}

function checkRateLimit(clientKey: string): boolean {
  const now = Date.now();
  const timestamps = (ipBuckets.get(clientKey) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipBuckets.set(clientKey, timestamps);
    return false;
  }
  timestamps.push(now);
  ipBuckets.set(clientKey, timestamps);
  return true;
}

function checkDuplicate(lead: SanitizedLead): boolean {
  const now = Date.now();
  for (const [key, ts] of recentSubmissions.entries()) {
    if (now - ts > DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(key);
    }
  }
  const fingerprint = `${lead.division}|${normalizePhone(lead.contact_number)}|${lead.service_type.toLowerCase()}`;
  const prev = recentSubmissions.get(fingerprint);
  if (prev && now - prev < DUPLICATE_WINDOW_MS) {
    return true;
  }
  recentSubmissions.set(fingerprint, now);
  return false;
}

function validateAppsScriptUrl(rawUrl: string): URL | null {
  try {
    const parsed = new URL(rawUrl.trim());
    if (parsed.protocol !== "https:") return null;
    if (!ALLOWED_APPS_SCRIPT_HOSTS.has(parsed.hostname)) return null;
    return parsed;
  } catch {
    return null;
  }
}

export async function POST(request: NextRequest) {
  try {
    const clientKey = getClientKey(request);
    if (!checkRateLimit(clientKey)) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many enquiries sent in a short period. Please try again in a few minutes.",
        },
        { status: 429 }
      );
    }

    let body: Record<string, unknown>;
    try {
      const parsed = await request.json();
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
        return NextResponse.json({ ok: false, error: "Invalid request payload." }, { status: 400 });
      }
      body = parsed as Record<string, unknown>;
    } catch {
      return NextResponse.json({ ok: false, error: "Invalid JSON payload." }, { status: 400 });
    }

    // Honeypot spam protection
    if (cleanText(body.company_website, 120) !== "") {
      return NextResponse.json({ ok: true, saved: false });
    }

    // Fast-bot timing check
    if (typeof body.form_started_at === "number" && body.form_started_at > 0) {
      const elapsed = Date.now() - body.form_started_at;
      if (elapsed >= 0 && elapsed < 500) {
        return NextResponse.json({ ok: true, saved: false });
      }
    }

    const rawDivision = cleanText(body.division, 24).toLowerCase();
    if (rawDivision !== "group" && rawDivision !== "solar" && rawDivision !== "construction") {
      return NextResponse.json({ ok: false, error: "Invalid division specified." }, { status: 400 });
    }

    const lead: SanitizedLead = {
      division: rawDivision,
      customer_name: cleanText(body.customer_name, 120),
      contact_number: cleanText(body.contact_number, 25),
      email: cleanText(body.email, 160),
      location: cleanText(body.location, 160),
      monthly_bill: cleanNumeric(body.monthly_bill, 30),
      roof_space: cleanNumeric(body.roof_space, 30),
      project_area: cleanNumeric(body.project_area, 30),
      service_type: cleanText(body.service_type, 140),
      message: cleanText(body.message, 2000),
      source_page: cleanText(body.source_page || "/", 240),
      form_type: cleanText(body.form_type || "Website Enquiry Form", 80),
    };

    if (lead.customer_name.length < 2) {
      return NextResponse.json({ ok: false, error: "Please enter your full name." }, { status: 400 });
    }

    if (!/^[+]?[\d\s()-]{8,18}$/.test(lead.contact_number)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid contact number." },
        { status: 400 }
      );
    }

    if (lead.email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(lead.email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (lead.division === "group") {
      if (!lead.email) {
        return NextResponse.json(
          { ok: false, error: "Please enter your email address." },
          { status: 400 }
        );
      }
      if (lead.message.length < 3) {
        return NextResponse.json(
          { ok: false, error: "Please enter a brief message about your project." },
          { status: 400 }
        );
      }
    }

    if (lead.division === "solar") {
      if (!lead.location) {
        return NextResponse.json({ ok: false, error: "Please enter your location / city." }, { status: 400 });
      }
      if (!lead.monthly_bill) {
        return NextResponse.json(
          { ok: false, error: "Please enter your average monthly electricity bill." },
          { status: 400 }
        );
      }
      if (!lead.roof_space) {
        return NextResponse.json(
          { ok: false, error: "Please enter your available roof space." },
          { status: 400 }
        );
      }
      if (!lead.service_type) {
        return NextResponse.json(
          { ok: false, error: "Please select your solar requirement." },
          { status: 400 }
        );
      }
    }

    if (lead.division === "construction") {
      if (!lead.location) {
        return NextResponse.json({ ok: false, error: "Please enter your project site location." }, { status: 400 });
      }
      if (!lead.project_area) {
        return NextResponse.json(
          { ok: false, error: "Please enter the total area / plot size." },
          { status: 400 }
        );
      }
      if (!lead.service_type) {
        return NextResponse.json(
          { ok: false, error: "Please select your project requirement." },
          { status: 400 }
        );
      }
    }

    if (checkDuplicate(lead)) {
      return NextResponse.json({
        ok: true,
        saved: true,
        duplicate: true,
        message: "Your enquiry was already received. Our team will contact you shortly.",
      });
    }

    const appsScriptUrlRaw =
      process.env.GOOGLE_APPS_SCRIPT_URL?.trim() || DEFAULT_APPS_SCRIPT_URL;

    const validatedUrl = validateAppsScriptUrl(appsScriptUrlRaw);
    if (!validatedUrl) {
      console.error("Raybuild leads: Invalid GOOGLE_APPS_SCRIPT_URL configured.");
      return NextResponse.json(
        { ok: false, error: "Lead backend configuration is invalid. Please contact us directly." },
        { status: 500 }
      );
    }

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);

    try {
      const forwardPayload: Record<string, string> = { ...lead };
      const sharedSecret = process.env.GOOGLE_APPS_SCRIPT_SECRET?.trim();
      if (sharedSecret) {
        forwardPayload.shared_secret = sharedSecret;
      }

      const upstream = await fetch(validatedUrl.toString(), {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(forwardPayload),
        redirect: "follow",
        signal: controller.signal,
      });

      const text = await upstream.text();
      let result: {
        ok?: boolean;
        saved?: boolean;
        error?: string;
        sheet?: string;
        emailSent?: boolean;
        row?: number;
      } = {};

      try {
        result = JSON.parse(text);
      } catch {
        console.error("Raybuild leads: Non-JSON response from Apps Script.");
        return NextResponse.json(
          {
            ok: false,
            error: "Could not confirm lead storage. Please try again or call us directly.",
          },
          { status: 502 }
        );
      }

      if (!upstream.ok || !result.ok) {
        return NextResponse.json(
          {
            ok: false,
            error: result.error || "Unable to save your enquiry right now. Please try again.",
          },
          { status: 502 }
        );
      }

      console.info("Raybuild lead stored via Google Apps Script:", {
        division: lead.division,
        sheet: result.sheet,
        row: result.row,
        emailSent: result.emailSent,
        source_page: lead.source_page,
        form_type: lead.form_type,
      });

      return NextResponse.json({
        ok: true,
        saved: Boolean(result.saved ?? true),
        emailSent: Boolean(result.emailSent),
        sheet: result.sheet,
        row: result.row,
      });
    } catch (err) {
      const isAbort = err instanceof Error && err.name === "AbortError";
      console.error(
        "Raybuild leads: Upstream Apps Script error:",
        isAbort ? "Timeout" : "Network error"
      );
      return NextResponse.json(
        {
          ok: false,
          error: "Lead submission timed out. Please try again or reach us via phone or WhatsApp.",
        },
        { status: 504 }
      );
    } finally {
      clearTimeout(timeout);
    }
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
}
