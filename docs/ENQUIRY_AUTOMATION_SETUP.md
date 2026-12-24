# Tech by Teddy – Customer Enquiry Automation Setup Guide

This guide connects your website enquiry form → secure backend proxy (`/api/enquiry`) → **n8n Workflow** → **Google Sheets (`Tech by Teddy – Enquiry Tracker`)** + **Meta WhatsApp Cloud API**.

No API tokens, webhook secrets, or Meta credentials are ever exposed in frontend JavaScript.

---

## 1. Create the Google Sheet

Create a spreadsheet named **`Tech by Teddy – Enquiry Tracker`** with a tab named **`Enquiries`**.

Add these exact column headers in **Row 1**:

| Col | Header |
|-----|--------|
| A | `Enquiry ID` |
| B | `Received Date` |
| C | `Customer Name` |
| D | `WhatsApp Number` |
| E | `Email` |
| F | `Business Name` |
| G | `Service` |
| H | `Project Requirements` |
| I | `Budget` |
| J | `Preferred Contact Time` |
| K | `Lead Source` |
| L | `Enquiry Status` |
| M | `Priority` |
| N | `Assigned To` |
| O | `Next Follow-up Date` |
| P | `Notes` |

Default values inserted automatically by n8n:
- `Lead Source`: `Tech by Teddy Website`
- `Enquiry Status`: `New`
- `Priority`: `Normal`
- `Assigned To`: `Rashin`

The workflow uses **Append Row (`useAppend: true`)**, so existing records are never overwritten.

---

## 2. Import the n8n Workflow

1. Open your n8n dashboard → **Workflows** → **Import from File**.
2. Select [`tech-by-teddy-enquiry-automation.json`](./tech-by-teddy-enquiry-automation.json).
3. Open **Google Sheets – Append Row**:
   - Connect your Google Sheets OAuth2 credential.
   - Replace `REPLACE_WITH_GOOGLE_SHEET_ID` with the Spreadsheet ID from your Google Sheet URL (`https://docs.google.com/spreadsheets/d/<ID>/edit`).
4. Set these **n8n Environment Variables** (never put Meta tokens in the website project):
   - `N8N_WEBHOOK_SECRET` *(optional, must match your website server env)*
   - `WHATSAPP_PHONE_NUMBER_ID` *(from Meta Developers → WhatsApp → API Setup)*
   - `WHATSAPP_ACCESS_TOKEN` *(permanent System User token from Meta Business Manager)*
   - `WHATSAPP_BUSINESS_TO_NUMBER` *(your business number in E.164 digits only, e.g. `917639061086`)*
5. **Activate** the workflow and copy the **Production Webhook URL** from the `Webhook Trigger` node.

> **WhatsApp Approved Template Note:** Meta allows free-form `text` messages within a 24-hour customer service window. To guarantee delivery outside a 24-hour window (for cold admin alerts), create a **Utility** template in Meta Business Manager (e.g., `new_enquiry_alert`) and switch the `Meta WhatsApp Cloud API` node body from `"type": "text"` to `"type": "template"` with your template variables.

---

## 3. Connect Your Website Server Environment

On your hosting provider (**Vercel** or **Netlify**), add these **server-side** environment variables (do **NOT** prefix with `VITE_`):

```env
N8N_WEBHOOK_URL=https://your-n8n-domain.com/webhook/tech-by-teddy-enquiry
N8N_WEBHOOK_SECRET=your-long-random-secret
```

Optional backup email notification via Resend:
```env
RESEND_API_KEY=re_xxxxxxxxx
ENQUIRY_TO_EMAIL=rashinrashu1515@gmail.com
ENQUIRY_FROM_EMAIL=Tech by Teddy <onboarding@resend.dev>
```

---

## 4. Resilience & Security Architecture

- **Zero Exposed Secrets**: The browser posts only to `/api/enquiry`. Your `N8N_WEBHOOK_URL`, `N8N_WEBHOOK_SECRET`, and Meta API tokens stay completely server-side.
- **Validation & Sanitization**: Enforced on the frontend, `/api/enquiry`, and n8n.
- **Spam & Abuse Protection**: Hidden honeypot field, IP rate limiting (5 submissions per 10 minutes), and 5-minute duplicate fingerprinting (both server-side and in n8n).
- **Fault Isolation**: Google Sheets saves **first** (with 3 automatic retries). If the Meta WhatsApp API call fails (also retried 3 times), the error is logged to n8n execution logs while **preserving the saved Google Sheets row**.
- **Honest Confirmation**: The website displays `"Your enquiry has been received successfully! Our Tech by Teddy team will contact you shortly."` **only** after the backend confirms successful processing.

---

## 5. Local Testing

During `npm run dev`:
- If `N8N_WEBHOOK_URL` is set in `.env`, `/api/enquiry` forwards directly to your live n8n webhook.
- If `N8N_WEBHOOK_URL` is not set yet, `/api/enquiry` validates all fields, blocks duplicates, and writes the exact standardized JSON payload to `data/enquiries.json` (gitignored) so you can inspect the exact structure before going live.
