import { createHash } from 'crypto'

type LeadOutcome = { id: number | string; email: string; stage: 'qualified' | 'won'; value?: number | null; convertedAt: string }

const site = () => (process.env.PUBLIC_SITE_URL || 'https://vizitor.hu').replace(/\/+$/, '')

/** Sends the lead stage to the website, which forwards it to Meta with the shared Meta token. */
export async function sendCrmEvent(doc: LeadOutcome) {
  const token = process.env.BLOG_EXPORT_TOKEN
  if (!token) throw new Error('BLOG_EXPORT_TOKEN hiányzik a CMS .env-ből')
  const response = await fetch(site() + '/api/crm-event/', {
    method: 'POST',
    headers: { Authorization: 'Bearer ' + token, 'Content-Type': 'application/json' },
    body: JSON.stringify({ id: String(doc.id), email: doc.email, stage: doc.stage, value: doc.value ?? undefined, convertedAt: doc.convertedAt }),
    signal: AbortSignal.timeout(10000),
  })
  const result = await response.json().catch(() => null) as { ok?: boolean; error?: string } | null
  if (!response.ok || result?.ok !== true) throw new Error(result?.error || 'HTTP ' + response.status)
}

// Google normalisation: trimmed, lowercase; gmail.com/googlemail.com without dots in the local part.
export function googleEmailHash(value: string) {
  const email = value.trim().toLowerCase()
  const [local, domain] = email.split('@')
  const normalized = domain === 'gmail.com' || domain === 'googlemail.com' ? local.replace(/\./g, '') + '@' + domain : email
  return createHash('sha256').update(normalized).digest('hex')
}

const conversionNames = { qualified: 'Minőségi lead', won: 'Megnyert ügyfél' }
const pad = (n: number) => String(n).padStart(2, '0')
// Conversion time in Budapest local time; the TimeZone parameter row tells Google how to read it.
function budapestTime(iso: string) {
  const parts = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Budapest', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    .formatToParts(new Date(iso)).map(part => [part.type, part.value]))
  return `${parts.year}-${parts.month}-${parts.day} ${pad(Number(parts.hour) % 24)}:${parts.minute}:${parts.second}`
}
const csv = (value: string | number) => /[",\n]/.test(String(value)) ? '"' + String(value).replace(/"/g, '""') + '"' : String(value)

/** Google Ads "Enhanced conversions for leads" upload file (hashed e-mail, no plain personal data). */
export function googleAdsCsv(rows: LeadOutcome[]) {
  const lines = ['Parameters:TimeZone=Europe/Budapest', 'Email,Conversion Name,Conversion Time,Conversion Value,Conversion Currency']
  for (const row of rows) {
    lines.push([googleEmailHash(row.email), conversionNames[row.stage], budapestTime(row.convertedAt), row.value ?? '', row.value != null ? 'HUF' : ''].map(csv).join(','))
  }
  return lines.join('\n') + '\n'
}
