import { createHash, timingSafeEqual } from 'node:crypto';
import { sendMetaEvent } from './meta-conversions.js';

// Lead quality feedback from the CMS (cms.vizitor.hu → "Ügyfelek"). Authenticated with the
// BLOG_EXPORT_TOKEN that the CMS and the Vercel project already share.
const sha256 = value => createHash('sha256').update(value).digest('hex');
const sameSecret = (a, b) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b));
const stages = { qualified: 'QualifiedLead', won: 'Purchase' };
const json = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });

export async function handleCrmEvent(request, { env = process.env, fetchImpl = fetch, now = Date.now() } = {}) {
  if (request.method !== 'POST') return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  const token = env.BLOG_EXPORT_TOKEN || '';
  const given = request.headers.get('authorization')?.replace(/^Bearer\s+/i, '') || '';
  if (!token || !sameSecret(given, token)) return json(401, { ok: false, error: 'Unauthorized' });
  if (env.VERCEL_ENV !== 'production' || !/^\d{10,25}$/.test(env.META_PIXEL_ID || '')) return json(503, { ok: false, error: 'Meta nincs beállítva ezen a környezeten' });
  let input;
  try { input = await request.json(); } catch { return json(400, { ok: false, error: 'Hibás kérés' }); }
  const email = typeof input?.email === 'string' ? input.email.trim().toLowerCase() : '';
  const eventName = stages[input?.stage];
  const time = Date.parse(input?.convertedAt);
  const id = typeof input?.id === 'string' && /^[A-Za-z0-9_-]{1,40}$/.test(input.id) ? input.id : '';
  const value = input?.value === undefined || input?.value === null ? undefined : Number(input.value);
  if (!/^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/.test(email) || email.length > 254 || !eventName || !id ||
      !Number.isFinite(time) || (value !== undefined && !(Number.isFinite(value) && value >= 0))) return json(400, { ok: false, error: 'Hibás adat' });
  // Meta accepts website/CRM events up to 7 days old.
  if (time > now + 60_000 || now - time > 7 * 24 * 60 * 60 * 1000) return json(422, { ok: false, error: 'A dátum 7 napnál régebbi vagy jövőbeli; a Meta nem fogadja' });
  const accepted = await sendMetaEvent({
    event_name: eventName, event_time: Math.floor(time / 1000), event_id: 'vzcrm_' + id + '_' + input.stage,
    action_source: 'system_generated',
    // Same identifiers as the original website Lead, so Meta can connect them.
    user_data: { em: [sha256(email)], external_id: [sha256('vizitor:' + email)] },
    custom_data: { event_source: 'crm', lead_event_source: 'vizitor CMS', ...(value !== undefined ? { value, currency: 'HUF' } : {}) },
  }, { env, fetchImpl });
  return accepted ? json(200, { ok: true }) : json(502, { ok: false, error: 'A Meta nem fogadta az eseményt' });
}
