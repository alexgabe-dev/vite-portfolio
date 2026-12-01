import type { Payload } from 'payload'

const intervalMs = 15_000
let lastCheck = 0

export async function publishScheduledPosts(payload: Payload) {
  const now = Date.now()
  if (now - lastCheck < intervalMs) return
  lastCheck = now

  const { docs } = await payload.find({
    collection: 'posts', draft: true, depth: 0, overrideAccess: true,
    where: { and: [{ _status: { equals: 'draft' } }, { scheduledFor: { less_than_equal: new Date(now).toISOString() } }] },
    sort: 'scheduledFor', limit: 20,
  })

  for (const candidate of docs) {
    try {
      // Re-read the latest draft in case it was edited or unscheduled after the scan.
      const current = await payload.findByID({
        collection: 'posts', id: candidate.id, draft: true, depth: 0, overrideAccess: true,
        disableErrors: true,
      })
      if (current?._status !== 'draft' || !current.scheduledFor || Date.parse(current.scheduledFor) > Date.now()) continue
      await payload.update({
        collection: 'posts', id: current.id, depth: 0, overrideAccess: true, draft: false,
        data: { _status: 'published', slug: current.slug, publishedAt: new Date().toISOString(), scheduledFor: null },
      })
      payload.logger.info({ msg: '[publish] Scheduled article published', id: current.id })
    } catch (error) {
      payload.logger.error({ msg: '[publish] Scheduled article failed', id: candidate.id, err: error instanceof Error ? error.message : String(error) })
    }
  }
}
