# Raybuild Group — Google Sheets & Email Lead Management Setup Guide

All website lead forms (Group Contact, Solar Contact, Solar Service Enquiry, Solar Popup, Construction Contact, Construction Service Enquiry, and Construction Popup) submit to the server-side Next.js API route `/api/leads`, which validates, sanitizes, and forwards every submission to your private Google Apps Script Web App.

## Step 1: Create Your Private Google Spreadsheet

1. Go to [Google Sheets](https://sheets.google.com) and create a new blank spreadsheet named **Raybuild Group – Website Leads**.
2. Keep the spreadsheet **Restricted** (do **not** make it public).

## Step 2: Add the Google Apps Script Backend (`Code.gs`)

1. In your Google Spreadsheet, click **Extensions → Apps Script**.
2. Delete any default starter code in `Code.gs`.
3. Open `/google-apps-script/Code.gs` from this project and paste its entire contents into the Apps Script editor.
4. Click **Save** (or `Ctrl+S` / `Cmd+S`) and name the project **Raybuild Lead Backend**.
5. *(Recommended)* In the Apps Script left sidebar, open **Project Settings → Script Properties → Add script property**:
   - Property: `SHARED_SECRET`
   - Value: a strong random string (e.g., 32+ random characters)

## Step 3: Initialize the Sheets & Test Email Delivery

1. In the Apps Script toolbar, select the function **`setupSheets`** and click **Run**.
2. Approve the Google authorization prompt when asked (grants the script permission to write to your spreadsheet and send emails via `MailApp`).
3. Confirm that three formatted tabs now exist in your spreadsheet:
   - `Group Leads`
   - `Solar Leads`
   - `Construction Leads`
4. Select **`testLeadSubmission`** in the toolbar and click **Run**.
5. Verify:
   - A test row appears in the **Solar Leads** tab with an IST timestamp.
   - A formatted HTML notification email arrives at **`atharva@acpce.ac.in`**.

## Step 4: Deploy as a Web App

1. In Apps Script, click **Deploy → New deployment**.
2. Click the gear icon next to *Select type* and choose **Web app**.
3. Configure:
   - **Description**: `Raybuild Lead Management API v1`
   - **Execute as**: `Me`
   - **Who has access**: `Anyone` *(required so the Next.js server can POST to it; the spreadsheet itself stays completely private)*
4. Click **Deploy** and copy the generated **Web app URL** (`https://script.google.com/macros/s/.../exec`).

## Step 5: Connect the Deployed URL to Your Website

Add these server-side environment variables to your `.env.local` (or hosting environment secrets — **never** prefix with `NEXT_PUBLIC_`):

```bash
GOOGLE_APPS_SCRIPT_URL=https://script.google.com/macros/s/YOUR_DEPLOYMENT_ID/exec
GOOGLE_APPS_SCRIPT_SECRET=your-matching-shared-secret
```

Restart the Next.js server after updating environment variables.

## Step 6: End-to-End Verification

Submit one test enquiry from each of the following forms on the live site:
1. Main Group page (`/#contact`) → verify new row in **Group Leads** + email at `atharva@acpce.ac.in`.
2. Solar Contact (`/solar/contact`) or Solar Popup → verify new row in **Solar Leads** + email at `atharva@acpce.ac.in`.
3. Construction Contact (`/construction/contact`) or Construction Popup → verify new row in **Construction Leads** + email at `atharva@acpce.ac.in`.
