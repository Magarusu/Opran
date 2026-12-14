import { NextResponse } from 'next/server'
import { getPayload, type CollectionSlug } from 'payload'
import configPromise from '@payload-config'
import { sendClinicNotification } from '@/utilities/sendClinicNotification'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>

    const mode = body.mode === 'by_need' ? 'by_need' : 'by_procedure'
    const selectedNeed = typeof body.selectedNeed === 'string' ? body.selectedNeed.trim() : ''
    const items = Array.isArray(body.items) ? body.items : []
    const estimatedTotalRon = Number(body.estimatedTotalRon || 0)
    const estimatedTotalEur = Number(body.estimatedTotalEur || 0)
    const patientName = String(body.patientName || '').trim()
    const email = String(body.email || '').trim()
    const phone = String(body.phone || '').trim()
    const locale = body.locale === 'en' || body.locale === 'fr' ? body.locale : 'ro'
    const notes = typeof body.notes === 'string' ? body.notes.trim() : ''
    const gdprConsent = Boolean(body.gdprConsent)

    if (!patientName || !email || !phone || !gdprConsent || items.length === 0) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields, procedures, or GDPR consent.' },
        { status: 400 },
      )
    }

    const referenceCode = `EST-${Date.now().toString(36).toUpperCase()}`
    let persisted = false

    if (process.env.DATABASE_URL) {
      try {
        const payload = await getPayload({ config: configPromise })
        await payload.create({
          collection: 'quote-requests' as CollectionSlug,
          overrideAccess: true,
          data: {
            referenceCode,
            mode,
            selectedNeed,
            itemsJson: JSON.stringify(items),
            estimatedTotalRon,
            estimatedTotalEur,
            patientName,
            email,
            phone,
            locale,
            notes,
            gdprConsent,
            status: 'new',
          } as never,
        })
        persisted = true
      } catch (dbErr) {
        console.warn('[quote-requests] Payload persistence skipped/failed:', dbErr)
      }
    }

    await sendClinicNotification({
      type: 'quote_request',
      referenceCode,
      subject: `[Clinica Stomatologică Opran] Solicitare estimare costuri ${referenceCode} — ${patientName}`,
      summaryLines: [
        `Cod referință: ${referenceCode}`,
        `Mod calculator: ${mode}${selectedNeed ? ` (${selectedNeed})` : ''}`,
        `Total orientativ: ${estimatedTotalRon} RON (~${estimatedTotalEur} EUR)`,
        `Pacient: ${patientName}`,
        `E-mail: ${email}`,
        `Telefon / WhatsApp: ${phone}`,
        `Limba: ${locale.toUpperCase()}`,
        `Proceduri: ${JSON.stringify(items)}`,
        notes ? `Observații: ${notes}` : '',
      ].filter(Boolean),
    })

    return NextResponse.json({ ok: true, referenceCode, persisted })
  } catch (err) {
    console.error('[quote-requests] Unexpected error:', err)
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }
}
