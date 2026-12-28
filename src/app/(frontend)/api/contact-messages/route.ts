import { NextResponse } from 'next/server'
import { getPayload, type CollectionSlug } from 'payload'
import configPromise from '@payload-config'
import { sendClinicNotification } from '@/utilities/sendClinicNotification'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>

    const senderName = String(body.senderName || '').trim()
    const email = String(body.email || '').trim()
    const phone = typeof body.phone === 'string' ? body.phone.trim() : ''
    const subject = String(body.subject || '').trim()
    const message = String(body.message || '').trim()
    const locale = body.locale === 'en' || body.locale === 'fr' ? body.locale : 'ro'
    const gdprConsent = body.gdprConsent === true

    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!senderName || !emailValid || !subject || !message || !gdprConsent) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields, valid email, or GDPR consent.' },
        { status: 400 },
      )
    }

    const referenceCode = `OPR-MSG-${Date.now().toString(36).toUpperCase()}`
    let persisted = false

    if (process.env.DATABASE_URL) {
      try {
        const payload = await getPayload({ config: configPromise })
        await payload.create({
          collection: 'contact-messages' as CollectionSlug,
          overrideAccess: true,
          data: {
            referenceCode,
            senderName,
            email,
            phone,
            subject,
            message,
            locale,
            gdprConsent,
            status: 'new',
          } as never,
        })
        persisted = true
      } catch (dbErr) {
        console.warn('[contact-messages] Payload persistence skipped/failed:', dbErr)
      }
    }

    await sendClinicNotification({
      type: 'contact_message',
      referenceCode,
      subject: `[Clinica Stomatologică Opran] Mesaj contact ${referenceCode} — ${senderName}`,
      summaryLines: [
        `Cod referință: ${referenceCode}`,
        `Expeditor: ${senderName}`,
        `E-mail: ${email}`,
        phone ? `Telefon / WhatsApp: ${phone}` : '',
        `Subiect: ${subject}`,
        `Limba: ${locale.toUpperCase()}`,
        `Mesaj: ${message}`,
      ].filter(Boolean),
    })

    return NextResponse.json({ ok: true, referenceCode, persisted })
  } catch (err) {
    console.error('[contact-messages] Unexpected error:', err)
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }
}
