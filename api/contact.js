// POST /api/contact — Vercel serverless function.
// Validates a contact submission, drops bot traffic, rate-limits by hashed IP,
// then inserts the message into Supabase using the PUBLIC (anon) key.
// Row Level Security only allows that key to INSERT, so this function cannot read messages.

import { createHmac } from 'node:crypto';
import { createClient } from '@supabase/supabase-js';
import { normalizeContact, validateContact } from '../src/lib/contactRules.js';

const RATE_LIMIT = { max: 3, minutes: 10 }; // per visitor
const MAX_BODY_BYTES = 20_000;

const escapeHtml = (s) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

/**
 * Emails you about a new message via Resend (https://resend.com, free tier).
 * Optional: skipped when RESEND_API_KEY / CONTACT_NOTIFY_EMAIL are not set.
 * Never throws: the message is already saved, so a failed email must not fail the request.
 */
async function notifyByEmail({ name, email, message }) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_NOTIFY_EMAIL;
  if (!apiKey || !to) return;

  const from = process.env.CONTACT_FROM_EMAIL || "Portfolio <onboarding@resend.dev>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email, // hit Reply in your inbox to answer the sender directly
        subject: `New portfolio message from ${name}`,
        text: `${message}\n\n— ${name} <${email}>`,
        html: `<p style="white-space:pre-wrap">${escapeHtml(message)}</p><p>— <strong>${escapeHtml(name)}</strong> &lt;${escapeHtml(email)}&gt;</p>`,
      }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) console.error("[contact] email notification failed:", res.status, await res.text());
  } catch (err) {
    console.error("[contact] email notification failed:", err.message);
  }
}

function json(status, body, headers = {}) {
  return Response.json(body, { status, headers: { 'Cache-Control': 'no-store', ...headers } });
}

function clientIp(request) {
  const forwarded = request.headers.get('x-forwarded-for');
  return forwarded?.split(',')[0].trim() || request.headers.get('x-real-ip') || 'unknown';
}

export async function POST(request) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  const salt = process.env.RATE_LIMIT_SALT;

  if (!url || !key || !salt) {
    console.error('[contact] Missing VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY or RATE_LIMIT_SALT');
    return json(503, { error: 'The contact form is not set up yet. Please email me directly.' });
  }

  // ── Parse ────────────────────────────────────────────────
  const raw = await request.text();
  if (raw.length > MAX_BODY_BYTES) return json(413, { error: 'That message is too long.' });

  let body;
  try {
    body = JSON.parse(raw);
  } catch {
    return json(400, { error: 'Invalid request.' });
  }

  // ── Honeypot: real visitors never see or fill the "website" field ──
  // Pretend it worked so bots don't learn they were caught.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json(200, { ok: true });
  }

  // ── Validate ─────────────────────────────────────────────
  const contact = normalizeContact(body);
  const fields = validateContact(contact);
  if (Object.keys(fields).length > 0) {
    return json(422, { error: 'Please check the highlighted fields.', fields });
  }

  const supabase = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  // ── Rate limit by salted IP hash (the raw IP is never stored) ──
  const ipHash = createHmac('sha256', salt).update(clientIp(request)).digest('hex');

  const { data: recent, error: countError } = await supabase.rpc('recent_message_count', {
    p_ip_hash: ipHash,
    p_minutes: RATE_LIMIT.minutes,
  });
  if (countError) {
    console.error('[contact] rate-limit check failed:', countError.message);
    return json(500, { error: 'Something went wrong. Please try again or email me directly.' });
  }
  if (recent >= RATE_LIMIT.max) {
    return json(
      429,
      { error: 'You have sent several messages recently. Please try again in a few minutes.' },
      { 'Retry-After': String(RATE_LIMIT.minutes * 60) },
    );
  }

  // ── Save ─────────────────────────────────────────────────
  const { error } = await supabase.from('messages').insert({ ...contact, ip_hash: ipHash });

  if (error) {
    if (error.code === 'P0001') return json(429, { error: error.message }); // database flood guard
    if (error.code === '23514') return json(422, { error: 'Please check your message and try again.' });
    console.error('[contact] insert failed:', error.code, error.message);
    return json(500, { error: 'Something went wrong. Please try again or email me directly.' });
  }

  // Awaited (not fire-and-forget) because Vercel may freeze the function once it responds.
  await notifyByEmail(contact);

  return json(201, { ok: true });
}
