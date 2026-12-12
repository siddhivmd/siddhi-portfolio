// Lightweight access to Supabase for the PUBLIC site, using plain fetch
// (the full Supabase library is only loaded on /admin).
// Row Level Security limits the public key to: reading settings/content and recording events.

import { normalizeSection } from './contentSchema';

const URL_BASE = import.meta.env.VITE_SUPABASE_URL;
const KEY = import.meta.env.VITE_SUPABASE_ANON_KEY;
const configured = Boolean(URL_BASE && KEY);

const headers = { apikey: KEY };

async function getJson(path) {
  const res = await fetch(`${URL_BASE}/rest/v1/${path}`, { headers });
  if (!res.ok) throw new Error(`${path}: HTTP ${res.status}`);
  return res.json();
}

/** Settings + content overrides, or null if Supabase isn't configured / unreachable. */
export async function fetchSiteData() {
  if (!configured) return null;
  try {
    const [settingsRows, contentRows] = await Promise.all([
      getJson('site_settings?select=open_to_work,open_to_work_text,resume_url,resume_updated_at&id=eq.1'),
      getJson('site_content?select=key,value'),
    ]);
    const content = {};
    for (const row of contentRows) {
      const value = normalizeSection(row.key, row.value);
      if (value) content[row.key] = value;
    }
    return { settings: settingsRows[0] ?? null, content };
  } catch (err) {
    console.warn('[site data] using built-in content:', err.message);
    return null;
  }
}

/** Record a resume download or link click. Never throws; never blocks navigation. */
export function trackEvent(type, target = null) {
  if (!configured) return;
  try {
    fetch(`${URL_BASE}/rest/v1/events`, {
      method: 'POST',
      keepalive: true, // still delivered if the click navigates away
      headers: { ...headers, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
      body: JSON.stringify({ type, target: target ? String(target).slice(0, 120) : null }),
    }).catch(() => {});
  } catch {
    /* tracking must never break the site */
  }
}
