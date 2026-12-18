import type { CollectionConfig } from 'payload'
import { authenticated } from '../lib/access'
import { sendCrmEvent } from '../lib/lead-feedback'

export const stageOptions = [
  { label: 'Minőségi lead (valódi érdeklődő)', value: 'qualified' },
  { label: 'Megnyert ügyfél', value: 'won' },
]

const metaStatusOptions = [
  { label: 'Nincs elküldve', value: 'pending' },
  { label: 'Elküldve a Metának', value: 'sent' },
  { label: 'Nincs Meta-hozzájárulás, nem küldhető', value: 'skipped' },
  { label: 'Hiba', value: 'failed' },
]

/**
 * Lead quality feedback for the ad platforms. Only leads whose consent covered the platform
 * (see "Hirdetésmérési hozzájárulás" in the inquiry e-mail) may be reported.
 */
export const LeadOutcomes: CollectionConfig = {
  slug: 'lead-outcomes',
  labels: { singular: 'Ügyfél', plural: 'Ügyfelek' },
  admin: {
    group: 'Értékesítés',
    useAsTitle: 'email',
    defaultColumns: ['email', 'stage', 'value', 'convertedAt', 'metaStatus'],
    description: 'Ha egy ajánlatkérőből valódi érdeklődő vagy ügyfél lett, vedd fel itt, legkésőbb 7 napon belül. A Meta mentéskor automatikusan megkapja (csak Meta-hozzájárulással). Google Ads-feltöltés: /api/lead-outcomes/google-ads.csv (Google Ads → Célok → Feltöltések).',
  },
  access: { read: authenticated, create: authenticated, update: authenticated, delete: authenticated },
  fields: [
    { name: 'email', label: 'E-mail-cím (amivel ajánlatot kért)', type: 'email', required: true },
    { name: 'stage', label: 'Állapot', type: 'select', options: stageOptions, required: true, defaultValue: 'qualified' },
    { name: 'value', label: 'Érték (Ft, nettó)', type: 'number', min: 0, admin: { description: 'Megnyert ügyfélnél a megbízás értéke. Minőségi leadnél üresen hagyható.' } },
    { name: 'convertedAt', label: 'Dátum', type: 'date', required: true, defaultValue: () => new Date().toISOString(), admin: { date: { pickerAppearance: 'dayAndTime' } } },
    {
      type: 'row', fields: [
        { name: 'metaConsent', label: 'Meta-hozzájárulás a megkereséskor', type: 'checkbox', defaultValue: false },
        { name: 'googleAdsConsent', label: 'Google Ads-hozzájárulás a megkereséskor', type: 'checkbox', defaultValue: false },
      ],
    },
    { name: 'note', label: 'Megjegyzés (csak belső)', type: 'textarea' },
    { name: 'metaStatus', label: 'Meta-visszajelzés', type: 'select', options: metaStatusOptions, defaultValue: 'pending', admin: { readOnly: true, position: 'sidebar' } },
    { name: 'metaSentAt', label: 'Elküldve', type: 'date', admin: { readOnly: true, position: 'sidebar', date: { pickerAppearance: 'dayAndTime' } } },
    { name: 'metaError', label: 'Hibaüzenet', type: 'text', admin: { readOnly: true, position: 'sidebar' } },
  ],
  hooks: {
    beforeChange: [({ data }) => ({ ...data, email: typeof data.email === 'string' ? data.email.trim().toLowerCase() : data.email })],
    afterChange: [async ({ doc, previousDoc, operation, req, context }) => {
      if (context.leadFeedbackInternal) return doc
      const stageChanged = operation === 'create' || previousDoc?.stage !== doc.stage || previousDoc?.metaConsent !== doc.metaConsent
      if (!stageChanged) return doc
      type MetaUpdate = { metaStatus: 'sent' | 'skipped' | 'failed'; metaSentAt?: string; metaError: string }
      const update: MetaUpdate = !doc.metaConsent
        ? { metaStatus: 'skipped', metaError: '' }
        : await sendCrmEvent(doc).then(
          (): MetaUpdate => ({ metaStatus: 'sent', metaSentAt: new Date().toISOString(), metaError: '' }),
          (error: unknown): MetaUpdate => ({ metaStatus: 'failed', metaError: error instanceof Error ? error.message.slice(0, 200) : 'Ismeretlen hiba' }),
        )
      await req.payload.update({ collection: 'lead-outcomes', id: doc.id, data: update, req, context: { leadFeedbackInternal: true } })
      return { ...doc, ...update }
    }],
  },
}
