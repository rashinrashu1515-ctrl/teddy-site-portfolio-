import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';

const recentSubmissions = new Map();
const ipRateLimits = new Map();

const DEDUPE_WINDOW_MS = 5 * 60 * 1000;
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX_REQUESTS = 5;
const MAX_BODY_BYTES = 64 * 1024;
const LOGO_CID = 'tech-by-teddy-logo';

const DEFAULT_RECIPIENT = 'rashinrashu1515@gmail.com';
const BUSINESS_PHONE_DISPLAY = '+91 76390 61086';
const BUSINESS_WHATSAPP = '917639061086';
const BUSINESS_INSTAGRAM_URL = 'https://www.instagram.com/igtech_by_teddy/';
const BUSINESS_INSTAGRAM_HANDLE = '@igtech_by_teddy';

/**
 * Strip ASCII control characters, enforce max length, and trim.
 */
export function cleanText(val = '', maxLen = 2000) {
  return String(val ?? '')
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

/**
 * Strip CR/LF and control characters to prevent email header injection.
 */
export function cleanHeaderText(val = '', maxLen = 180) {
  return cleanText(val, maxLen).replace(/[\r\n]+/g, ' ').trim();
}

/**
 * Escape HTML special characters before interpolating user data into templates.
 */
export function escapeHtml(value = '') {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Allow only http(s) URLs or relative paths for the website source page field.
 */
export function sanitizeSourceUrl(raw = '') {
  const cleaned = cleanHeaderText(raw, 400);
  if (!cleaned) return 'Tech by Teddy Website';
  if (/^https?:\/\//i.test(cleaned)) {
    try {
      const u = new URL(cleaned);
      if (u.protocol === 'http:' || u.protocol === 'https:') {
        return u.toString();
      }
    } catch {
      return 'Tech by Teddy Website';
    }
  }
  if (cleaned.startsWith('/')) {
    return cleaned;
  }
  return 'Tech by Teddy Website';
}

export function isValidEmail(email = '') {
  if (email.length > 160 || /[\r\n\s]/.test(email)) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidPhone(value = '') {
  const digits = String(value || '').replace(/\D/g, '');
  return digits.length >= 10 && digits.length <= 15 && /^[+\d\s\-()]+$/.test(String(value || '').trim());
}

export function normalizeWhatsAppDigits(phone = '') {
  const digits = String(phone || '').replace(/\D/g, '');
  if (digits.length === 10) return `91${digits}`;
  return digits;
}

export function generateEnquiryId() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const suffix = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `TBT-${y}${m}${d}-${suffix}`;
}

export function formatSubmissionTime(isoString) {
  const date = isoString ? new Date(isoString) : new Date();
  if (Number.isNaN(date.getTime())) return String(isoString || '');
  try {
    const formatted = new Intl.DateTimeFormat('en-IN', {
      timeZone: 'Asia/Kolkata',
      weekday: 'short',
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    }).format(date);
    return `${formatted} IST`;
  } catch {
    return date.toUTCString();
  }
}

function pruneOldEntries(map, windowMs) {
  const now = Date.now();
  if (map.size < 250) return;
  for (const [key, val] of map.entries()) {
    if (Array.isArray(val)) {
      const fresh = val.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) map.delete(key);
      else map.set(key, fresh);
    } else if (now - val >= windowMs) {
      map.delete(key);
    }
  }
}

export function checkRateLimit(ip = 'unknown') {
  pruneOldEntries(ipRateLimits, RATE_WINDOW_MS);
  const now = Date.now();
  const bucket = (ipRateLimits.get(ip) || []).filter((ts) => now - ts < RATE_WINDOW_MS);
  if (bucket.length >= RATE_MAX_REQUESTS) {
    return { allowed: false, retryAfterSec: Math.ceil((RATE_WINDOW_MS - (now - bucket[0])) / 1000) };
  }
  bucket.push(now);
  ipRateLimits.set(ip, bucket);
  return { allowed: true, retryAfterSec: 0 };
}

export function computeSubmissionHash(data) {
  const normalizedContact = data.contact_type === 'email'
    ? data.customer_email
    : data.customer_phone.replace(/\D/g, '');
  return crypto
    .createHash('sha256')
    .update(`${data.customer_name.toLowerCase()}|${normalizedContact}|${data.message.toLowerCase()}`)
    .digest('hex');
}

export function isDuplicateSubmission(hash) {
  pruneOldEntries(recentSubmissions, DEDUPE_WINDOW_MS);
  const prev = recentSubmissions.get(hash);
  return Boolean(prev && Date.now() - prev < DEDUPE_WINDOW_MS);
}

export function markSubmissionSeen(hash) {
  recentSubmissions.set(hash, Date.now());
}

/**
 * Compute strict CORS + security headers.
 */
export function buildCorsHeaders(reqHeaders = {}, env = process.env) {
  const origin = String(reqHeaders.origin || reqHeaders.Origin || '').trim();
  const host = String(reqHeaders.host || reqHeaders.Host || '').trim();
  const configured = String(env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((o) => o.trim())
    .filter(Boolean);

  let allowOrigin = '';
  if (origin) {
    try {
      const originUrl = new URL(origin);
      const isSameHost = host && originUrl.host === host;
      const isLocalDev =
        (originUrl.hostname === 'localhost' || originUrl.hostname === '127.0.0.1') &&
        env.NODE_ENV !== 'production';
      if (isSameHost || isLocalDev || configured.includes(origin)) {
        allowOrigin = origin;
      }
    } catch {
      allowOrigin = '';
    }
  }

  const headers = {
    'Content-Type': 'application/json; charset=utf-8',
    'X-Content-Type-Options': 'nosniff',
    'Cache-Control': 'no-store',
    Vary: 'Origin',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Accept',
    'Access-Control-Max-Age': '86400',
  };
  if (allowOrigin) {
    headers['Access-Control-Allow-Origin'] = allowOrigin;
  }
  return headers;
}

/**
 * Validate and normalize the simplified 3-field enquiry payload:
 * - Name
 * - Email or WhatsApp Number
 * - How can we help you? (message)
 */
export function validateAndNormalizeEnquiry(rawBody = {}) {
  const body = rawBody && typeof rawBody === 'object' ? rawBody : {};

  // Honeypot anti-spam trap — silently accept bots without sending emails.
  if (body.website && String(body.website).trim() !== '') {
    return { spam: true };
  }

  const customer_name = cleanHeaderText(
    body.name || body.customer_name || body.fullName,
    120
  );
  const contact = cleanHeaderText(
    body.contact || body.customer_email || body.email || body.customer_phone || body.phone,
    160
  );
  const message = cleanText(
    body.message || body.description,
    2500
  );
  const source_page = sanitizeSourceUrl(body.source_page || body.sourcePage || body.source);

  const isEmail = isValidEmail(contact.toLowerCase());
  const isPhone = !isEmail && isValidPhone(contact);

  const errors = [];
  if (customer_name.length < 2) {
    errors.push('Please enter your name.');
  }
  if (!isEmail && !isPhone) {
    errors.push('Please enter a valid email address or WhatsApp number (10–15 digits).');
  }
  if (message.length < 5) {
    errors.push('Please tell us briefly how we can help you.');
  }

  if (errors.length > 0) {
    return { ok: false, error: errors[0], errors };
  }

  const incomingId = cleanHeaderText(body.enquiry_id, 32);
  const enquiry_id = /^TBT-\d{8}-[A-Z0-9]{4}$/.test(incomingId) ? incomingId : generateEnquiryId();
  const submitted_at = new Date().toISOString();

  return {
    ok: true,
    data: {
      enquiry_id,
      customer_name,
      contact: isEmail ? contact.toLowerCase() : contact,
      contact_type: isEmail ? 'email' : 'whatsapp',
      customer_email: isEmail ? contact.toLowerCase() : '',
      customer_phone: isPhone ? contact : '',
      message,
      source_page,
      source: 'Tech by Teddy Website',
      submitted_at,
      submitted_at_display: formatSubmissionTime(submitted_at),
    },
  };
}

/**
 * Resolve the Tech by Teddy logo file for inline CID embedding in Gmail.
 */
function resolveLogoAttachment() {
  const candidates = [
    path.resolve(process.cwd(), 'public', 'favicon.png'),
    path.resolve(process.cwd(), 'src', 'assets', 'tech-by-teddy-mark.png'),
  ];
  for (const filePath of candidates) {
    try {
      if (fs.existsSync(filePath)) {
        return {
          filename: 'tech-by-teddy-logo.png',
          path: filePath,
          cid: LOGO_CID,
        };
      }
    } catch {
      // Ignore filesystem errors in restricted serverless environments.
    }
  }
  return null;
}

function renderBrandHeader(subtitle, hasLogo) {
  const logoMarkup = hasLogo
    ? `<img src="cid:${LOGO_CID}" alt="Tech by Teddy" width="54" height="54" style="display:block;width:54px;height:54px;border-radius:50%;border:2px solid #D4AF37;object-fit:cover;" />`
    : `<div style="width:52px;height:52px;line-height:52px;text-align:center;border-radius:50%;border:2px solid #D4AF37;background:#0A0A0D;color:#F3D27A;font-size:18px;font-weight:700;letter-spacing:1px;">TB</div>`;

  return `
  <tr>
    <td style="padding:26px 30px;background:#0A0A0D;background-image:linear-gradient(135deg,#17130A 0%,#0A0A0D 62%,#131008 100%);border-bottom:2px solid #D4AF37;">
      <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
        <tr>
          <td style="width:66px;vertical-align:middle;">${logoMarkup}</td>
          <td style="vertical-align:middle;padding-left:10px;">
            <div style="font-size:10px;font-weight:700;letter-spacing:0.26em;text-transform:uppercase;color:#D4AF37;margin-bottom:4px;">${escapeHtml(subtitle)}</div>
            <div style="font-size:21px;font-weight:800;letter-spacing:0.08em;color:#FFFFFF;line-height:1.15;">TECH BY <span style="color:#F3D27A;">TEDDY</span></div>
            <div style="font-size:11px;letter-spacing:0.14em;text-transform:uppercase;color:#B8A878;margin-top:3px;">The Complete Software Solution</div>
          </td>
        </tr>
      </table>
    </td>
  </tr>`;
}

function renderDetailRow(label, valueHtml) {
  return `
  <tr>
    <td style="padding:12px 16px;border-bottom:1px solid #262218;color:#B8A878;font-size:12px;font-weight:600;letter-spacing:0.06em;text-transform:uppercase;width:160px;vertical-align:top;">${escapeHtml(label)}</td>
    <td style="padding:12px 16px;border-bottom:1px solid #262218;color:#F8F5EC;font-size:14px;line-height:1.5;vertical-align:top;word-break:break-word;">${valueHtml}</td>
  </tr>`;
}

/**
 * Black & Gold corporate HTML notification email sent to Tech by Teddy owner Gmail.
 */
export function buildOwnerEmailHtml(data, hasLogo = false) {
  const isEmail = data.contact_type === 'email';
  const waDigits = isEmail ? '' : normalizeWhatsAppDigits(data.customer_phone);
  const waHref = waDigits
    ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
        `Hello ${data.customer_name}, thank you for contacting Tech by Teddy! (Ref: ${data.enquiry_id})`
      )}`
    : '';
  const mailHref = isEmail
    ? `mailto:${encodeURIComponent(data.customer_email)}?subject=${encodeURIComponent(
        `Re: Tech by Teddy Enquiry (${data.enquiry_id})`
      )}`
    : '';

  const contactHtml = isEmail
    ? `<a href="${escapeHtml(mailHref)}" style="color:#F3D27A;text-decoration:none;font-weight:600;">${escapeHtml(data.customer_email)}</a>`
    : `<a href="${escapeHtml(waHref)}" style="color:#4ADE80;text-decoration:none;font-weight:600;">${escapeHtml(data.customer_phone)}</a>`;

  const sourceHtml = /^https?:\/\//i.test(data.source_page)
    ? `<a href="${escapeHtml(data.source_page)}" style="color:#F3D27A;text-decoration:underline;">${escapeHtml(data.source_page)}</a>`
    : escapeHtml(data.source_page);

  const actionButtonHtml = isEmail
    ? `<a href="${escapeHtml(mailHref)}" style="display:inline-block;padding:13px 28px;background:linear-gradient(135deg,#D4AF37 0%,#F3D27A 100%);color:#0A0A0D;font-size:13px;font-weight:800;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;border-radius:10px;">Reply via Email</a>`
    : `<a href="${escapeHtml(waHref)}" style="display:inline-block;padding:13px 28px;background:#0F2418;border:1px solid #22C55E;color:#86EFAC;font-size:13px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;text-decoration:none;border-radius:10px;">Open WhatsApp Chat</a>`;

  const safeMessage = escapeHtml(data.message).replace(/\n/g, '<br />');

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>New Business Enquiry – Tech by Teddy</title>
</head>
<body style="margin:0;padding:0;background:#050507;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#F8F5EC;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#050507;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:600px;background:#111116;border:1px solid #4A3D1B;border-radius:16px;overflow:hidden;">
          ${renderBrandHeader('NEW ENQUIRY', hasLogo)}

          <tr>
            <td style="padding:20px 28px 8px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%">
                <tr>
                  <td style="background:#1A160B;border:1px solid #5D4B1E;border-radius:10px;padding:12px 16px;">
                    <span style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#B8A878;">Reference ID</span>
                    <div style="font-size:15px;font-weight:700;color:#F3D27A;font-family:'Courier New',monospace;margin-top:2px;">${escapeHtml(data.enquiry_id)}</div>
                  </td>
                  <td style="width:12px;"></td>
                  <td style="background:#1A160B;border:1px solid #5D4B1E;border-radius:10px;padding:12px 16px;text-align:right;">
                    <span style="font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#B8A878;">Submitted</span>
                    <div style="font-size:12px;font-weight:600;color:#FFFFFF;margin-top:4px;">${escapeHtml(data.submitted_at_display)}</div>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:14px 28px 8px;">
              <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#0C0C10;border:1px solid #2C2618;border-radius:12px;overflow:hidden;">
                ${renderDetailRow('Name', `<strong style="color:#FFFFFF;">${escapeHtml(data.customer_name)}</strong>`)}
                ${renderDetailRow(isEmail ? 'Email Address' : 'WhatsApp Number', contactHtml)}
                ${renderDetailRow('Source Page', sourceHtml)}
              </table>
            </td>
          </tr>

          <tr>
            <td style="padding:14px 28px 8px;">
              <div style="font-size:11px;font-weight:700;letter-spacing:0.2em;text-transform:uppercase;color:#D4AF37;margin-bottom:8px;">Message</div>
              <div style="background:#0C0C10;border:1px solid #2C2618;border-left:3px solid #D4AF37;border-radius:10px;padding:16px 18px;font-size:14px;line-height:1.65;color:#EAE6DC;">
                ${safeMessage}
              </div>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:22px 28px 26px;">
              ${actionButtonHtml}
            </td>
          </tr>

          <tr>
            <td style="padding:16px 28px;background:#09090C;border-top:1px solid #262218;text-align:center;font-size:11px;color:#8E856B;line-height:1.6;">
              Sent automatically from the <strong style="color:#D4AF37;">Tech by Teddy</strong> website.<br />
              Ambur, Tamil Nadu, India &bull; ${escapeHtml(BUSINESS_PHONE_DISPLAY)}
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildOwnerEmailText(data) {
  const isEmail = data.contact_type === 'email';
  const contactLine = isEmail
    ? `Email: ${data.customer_email}`
    : `WhatsApp: ${data.customer_phone} (https://wa.me/${normalizeWhatsAppDigits(data.customer_phone)})`;

  return [
    `NEW BUSINESS ENQUIRY – TECH BY TEDDY`,
    `Reference ID: ${data.enquiry_id}`,
    `Submitted: ${data.submitted_at_display}`,
    ``,
    `Name: ${data.customer_name}`,
    contactLine,
    `Source Page: ${data.source_page}`,
    ``,
    `Message:`,
    data.message,
  ].join('\n');
}

/**
 * Automatic Black & Gold acknowledgement email sent when the customer provides an email address.
 */
export function buildCustomerEmailHtml(data, hasLogo = false) {
  const waHref = `https://wa.me/${BUSINESS_WHATSAPP}?text=${encodeURIComponent(
    `Hello Tech by Teddy! Following up on my enquiry (${data.enquiry_id}).`
  )}`;

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width,initial-scale=1.0" />
  <title>Thank You for Contacting Tech by Teddy!</title>
</head>
<body style="margin:0;padding:0;background:#050507;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;color:#F8F5EC;">
  <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="background:#050507;padding:28px 12px;">
    <tr>
      <td align="center">
        <table role="presentation" cellpadding="0" cellspacing="0" border="0" width="100%" style="max-width:580px;background:#111116;border:1px solid #4A3D1B;border-radius:16px;overflow:hidden;">
          ${renderBrandHeader('ENQUIRY RECEIVED', hasLogo)}

          <tr>
            <td style="padding:28px 30px 10px;font-size:15px;line-height:1.7;color:#EDE8DB;">
              <p style="margin:0 0 14px;">Hello <strong style="color:#F3D27A;">${escapeHtml(data.customer_name)}</strong>,</p>
              <p style="margin:0 0 14px;">Thank you for reaching out to Tech by Teddy. We have successfully received your enquiry.</p>
              <p style="margin:0 0 14px;">Our team will review your requirements and contact you shortly.</p>
              <p style="margin:0 0 20px;">We appreciate your interest in our services.</p>

              <p style="margin:0;color:#FFFFFF;">
                Best Regards,<br />
                <strong style="color:#F3D27A;letter-spacing:0.04em;">Tech by Teddy</strong><br />
                <span style="font-size:12px;color:#B8A878;letter-spacing:0.08em;">The Complete Software Solution</span>
              </p>
            </td>
          </tr>

          <tr>
            <td align="center" style="padding:18px 30px 26px;">
              <a href="${escapeHtml(waHref)}" style="display:inline-block;padding:12px 24px;background:linear-gradient(135deg,#D4AF37 0%,#F3D27A 100%);color:#0A0A0D;font-size:12px;font-weight:800;letter-spacing:0.08em;text-transform:uppercase;text-decoration:none;border-radius:999px;">Chat on WhatsApp</a>
            </td>
          </tr>

          <tr>
            <td style="padding:16px 28px;background:#09090C;border-top:1px solid #262218;text-align:center;font-size:11px;color:#8E856B;line-height:1.6;">
              Call <a href="tel:+917639061086" style="color:#D4AF37;text-decoration:none;">${escapeHtml(BUSINESS_PHONE_DISPLAY)}</a> &bull; Follow <a href="${BUSINESS_INSTAGRAM_URL}" style="color:#D4AF37;text-decoration:none;">${escapeHtml(BUSINESS_INSTAGRAM_HANDLE)}</a>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export function buildCustomerEmailText(data) {
  return [
    `Hello ${data.customer_name},`,
    ``,
    `Thank you for reaching out to Tech by Teddy. We have successfully received your enquiry.`,
    `Our team will review your requirements and contact you shortly.`,
    `We appreciate your interest in our services.`,
    ``,
    `Best Regards,`,
    `Tech by Teddy`,
    `The Complete Software Solution`,
  ].join('\n');
}

function createGmailTransporter(env) {
  const gmailUser = cleanHeaderText(env.GMAIL_USER || '', 160);
  const gmailPass = String(env.GMAIL_APP_PASSWORD || '').replace(/\s+/g, '');
  if (!gmailUser || !gmailPass) return null;

  return {
    gmailUser,
    transporter: nodemailer.createTransport({
      host: 'smtp.gmail.com',
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailPass,
      },
      connectionTimeout: 12000,
      greetingTimeout: 12000,
      socketTimeout: 15000,
    }),
  };
}

/**
 * Send owner notification email to rashinrashu1515@gmail.com + optional customer auto-reply.
 */
export async function deliverEnquiryNotifications(data, env = process.env) {
  const toEmail = cleanHeaderText(
    env.GMAIL_TO_EMAIL || env.ENQUIRY_TO_EMAIL || DEFAULT_RECIPIENT,
    160
  );
  const logoAttachment = resolveLogoAttachment();
  const hasLogo = Boolean(logoAttachment);
  const attachments = logoAttachment ? [logoAttachment] : [];

  const ownerSubject = `New Business Enquiry – Tech by Teddy | ${cleanHeaderText(data.customer_name, 80)}`;
  const customerSubject = 'Thank You for Contacting Tech by Teddy!';

  const ownerHtml = buildOwnerEmailHtml(data, hasLogo);
  const ownerText = buildOwnerEmailText(data);
  const customerHtml = data.customer_email ? buildCustomerEmailHtml(data, hasLogo) : '';
  const customerText = data.customer_email ? buildCustomerEmailText(data) : '';

  const gmail = createGmailTransporter(env);
  if (gmail) {
    const fromHeader = `"Tech by Teddy" <${gmail.gmailUser}>`;
    await gmail.transporter.sendMail({
      from: fromHeader,
      to: toEmail,
      ...(data.customer_email ? { replyTo: data.customer_email } : {}),
      subject: ownerSubject,
      text: ownerText,
      html: ownerHtml,
      attachments,
    });

    let customerEmailSent = false;
    if (data.customer_email) {
      try {
        await gmail.transporter.sendMail({
          from: fromHeader,
          to: data.customer_email,
          replyTo: toEmail,
          subject: customerSubject,
          text: customerText,
          html: customerHtml,
          attachments,
        });
        customerEmailSent = true;
      } catch (err) {
        console.error('Customer confirmation email failed:', err?.message || err);
      }
    }

    if (env.N8N_WEBHOOK_URL) {
      const headers = { 'Content-Type': 'application/json', Accept: 'application/json' };
      if (env.N8N_WEBHOOK_SECRET) headers['X-Webhook-Secret'] = env.N8N_WEBHOOK_SECRET;
      fetch(env.N8N_WEBHOOK_URL, {
        method: 'POST',
        headers,
        body: JSON.stringify(data),
      }).catch((err) => console.error('Optional n8n forward failed:', err?.message || err));
    }

    return { ok: true, mode: 'gmail-smtp', customerEmailSent };
  }

  // Optional Resend API fallback if configured without Gmail SMTP.
  if (env.RESEND_API_KEY) {
    const fromEmail = env.ENQUIRY_FROM_EMAIL || 'Tech by Teddy <onboarding@resend.dev>';
    const ownerRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        ...(data.customer_email ? { reply_to: data.customer_email } : {}),
        subject: ownerSubject,
        text: ownerText,
        html: buildOwnerEmailHtml(data, false),
      }),
    });
    if (!ownerRes.ok) {
      throw new Error(`Email service returned HTTP ${ownerRes.status}`);
    }

    let customerEmailSent = false;
    if (data.customer_email) {
      try {
        const custRes = await fetch('https://api.resend.com/emails', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${env.RESEND_API_KEY}`,
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            from: fromEmail,
            to: [data.customer_email],
            reply_to: toEmail,
            subject: customerSubject,
            text: customerText,
            html: buildCustomerEmailHtml(data, false),
          }),
        });
        customerEmailSent = custRes.ok;
      } catch {
        customerEmailSent = false;
      }
    }

    return { ok: true, mode: 'resend', customerEmailSent };
  }

  return {
    ok: false,
    notConfigured: true,
    ownerHtml,
    customerHtml,
    ownerSubject,
    customerSubject,
  };
}

/**
 * Shared request handler for Vercel, Netlify, and Vite dev middleware.
 */
export async function handleEnquiryRequest({
  method,
  headers = {},
  ip = 'unknown',
  rawBody,
  env = process.env,
  allowLocalFallback = false,
}) {
  const responseHeaders = buildCorsHeaders(headers, env);

  if (method === 'OPTIONS') {
    return { status: 204, headers: responseHeaders, body: null };
  }

  if (method !== 'POST') {
    responseHeaders.Allow = 'POST, OPTIONS';
    return {
      status: 405,
      headers: responseHeaders,
      body: { ok: false, error: 'Method not allowed. Please submit via POST.' },
    };
  }

  const rate = checkRateLimit(ip);
  if (!rate.allowed) {
    responseHeaders['Retry-After'] = String(rate.retryAfterSec);
    return {
      status: 429,
      headers: responseHeaders,
      body: {
        ok: false,
        error: 'Too many requests. Please wait a few minutes or message us on WhatsApp.',
      },
    };
  }

  let parsedBody = rawBody;
  if (typeof rawBody === 'string') {
    if (Buffer.byteLength(rawBody, 'utf8') > MAX_BODY_BYTES) {
      return {
        status: 413,
        headers: responseHeaders,
        body: { ok: false, error: 'Message payload is too large.' },
      };
    }
    try {
      parsedBody = rawBody ? JSON.parse(rawBody) : {};
    } catch {
      return {
        status: 400,
        headers: responseHeaders,
        body: { ok: false, error: 'Invalid request format.' },
      };
    }
  }

  const validated = validateAndNormalizeEnquiry(parsedBody);
  if (validated.spam) {
    return { status: 200, headers: responseHeaders, body: { ok: true, enquiry_id: 'accepted' } };
  }
  if (!validated.ok) {
    return {
      status: 400,
      headers: responseHeaders,
      body: { ok: false, error: validated.error, errors: validated.errors },
    };
  }

  const { data } = validated;
  const hash = computeSubmissionHash(data);
  if (isDuplicateSubmission(hash)) {
    return {
      status: 409,
      headers: responseHeaders,
      body: {
        ok: false,
        error: 'We already received this exact message moments ago. Thank you!',
      },
    };
  }

  try {
    const result = await deliverEnquiryNotifications(data, env);

    if (result.notConfigured) {
      if (allowLocalFallback) {
        const dataDir = path.resolve(process.cwd(), 'data');
        const dataFile = path.join(dataDir, 'enquiries.json');
        fs.mkdirSync(dataDir, { recursive: true });
        const existing = fs.existsSync(dataFile)
          ? JSON.parse(fs.readFileSync(dataFile, 'utf8') || '[]')
          : [];
        existing.unshift({ ...data, status: 'New', mode: 'local-dev' });
        fs.writeFileSync(dataFile, JSON.stringify(existing, null, 2), 'utf8');
        fs.writeFileSync(path.join(dataDir, 'last-owner-email.html'), result.ownerHtml, 'utf8');
        if (result.customerHtml) {
          fs.writeFileSync(path.join(dataDir, 'last-customer-email.html'), result.customerHtml, 'utf8');
        }
        markSubmissionSeen(hash);

        return {
          status: 200,
          headers: responseHeaders,
          body: {
            ok: true,
            enquiry_id: data.enquiry_id,
            id: data.enquiry_id,
            mode: 'local-dev',
            customerEmailSent: false,
            message: 'Thank you! Your enquiry has been sent successfully',
          },
        };
      }

      return {
        status: 503,
        headers: responseHeaders,
        body: {
          ok: false,
          error:
            'Email service is not configured yet on this server. Please message us directly on WhatsApp or email rashinrashu1515@gmail.com.',
        },
      };
    }

    markSubmissionSeen(hash);
    return {
      status: 200,
      headers: responseHeaders,
      body: {
        ok: true,
        enquiry_id: data.enquiry_id,
        id: data.enquiry_id,
        mode: result.mode,
        customerEmailSent: Boolean(result.customerEmailSent),
        message: 'Thank you! Your enquiry has been sent successfully',
      },
    };
  } catch (err) {
    console.error('Enquiry email delivery failed:', err?.message || err);
    return {
      status: 502,
      headers: responseHeaders,
      body: {
        ok: false,
        error:
          'We could not send your enquiry right now. Please try again or reach us directly on WhatsApp.',
      },
    };
  }
}
