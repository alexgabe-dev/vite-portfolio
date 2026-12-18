import type { Endpoint } from 'payload'
import { timingSafeEqual } from 'crypto'
import { buildExport } from '../lib/export'
import { googleAdsCsv } from '../lib/lead-feedback'

const sameSecret = (a: string, b: string) => a.length === b.length && timingSafeEqual(Buffer.from(a), Buffer.from(b))

/** GET /api/blog-export — published-only snapshot for the static site build. */
export const blogExport: Endpoint = {
  path: '/blog-export',
  method: 'get',
  handler: async req => {
    const token = process.env.BLOG_EXPORT_TOKEN
    const given = req.headers.get('authorization')?.replace(/^Bearer\s+/i, '') || ''
    if (token && !sameSecret(given, token)) return Response.json({ error: 'Unauthorized' }, { status: 401 })
    const data = await buildExport(req.payload)
    return Response.json(data, { headers: { 'cache-control': 'no-store' } })
  },
}

/** GET /api/health — liveness + database check for Docker and uptime monitors. */
export const health: Endpoint = {
  path: '/health',
  method: 'get',
  handler: async req => {
    try {
      await req.payload.count({ collection: 'users', overrideAccess: true })
      return Response.json({ ok: true, time: new Date().toISOString() }, { headers: { 'cache-control': 'no-store' } })
    } catch (error) {
      return Response.json({ ok: false, error: error instanceof Error ? error.message : 'db' }, { status: 503 })
    }
  },
}

/** GET /api/lead-outcomes/google-ads.csv — logged-in users only; rows with Google Ads consent. */
export const googleAdsLeadExport: Endpoint = {
  path: '/lead-outcomes/google-ads.csv',
  method: 'get',
  handler: async req => {
    if (!req.user) return Response.json({ error: 'Unauthorized' }, { status: 401 })
    const since = new Date(Date.now() - 90 * 24 * 60 * 60 * 1000).toISOString()
    const { docs } = await req.payload.find({
      collection: 'lead-outcomes', req, limit: 1000, pagination: false, sort: 'convertedAt',
      where: { and: [{ googleAdsConsent: { equals: true } }, { convertedAt: { greater_than_equal: since } }] },
    })
    return new Response(googleAdsCsv(docs as never), {
      headers: { 'content-type': 'text/csv; charset=utf-8', 'content-disposition': 'attachment; filename="google-ads-leadek.csv"', 'cache-control': 'no-store' },
    })
  },
}
