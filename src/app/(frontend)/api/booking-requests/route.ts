import { NextResponse } from 'next/server'
import { getPayload, type CollectionSlug } from 'payload'
import configPromise from '@payload-config'
import { sendClinicNotification } from '@/utilities/sendClinicNotification'

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Record<string, unknown>

    const consultationType = body.consultationType === 'clinic' ? 'clinic' : 'video'
    const specialty = String(body.specialty || '').trim()
    const doctor = String(body.doctor || '').trim()
    const preferredDate = String(body.preferredDate || '').trim()
    const preferredSlot = String(body.preferredSlot || '').trim()
    const patientName = String(body.patientName || '').trim()
    const email = String(body.email || '').trim()
    const phone = String(body.phone || '').trim()
    const locale = body.locale === 'en' || body.locale === 'fr' ? body.locale : 'ro'
    const notes = typeof body.notes === 'string' ? body.notes.trim() : ''
    const gdprConsent = Boolean(body.gdprConsent)

    if (
      !specialty ||
      !doctor ||
      !preferredDate ||
      !preferredSlot ||
      !patientName ||
      !email ||
      !phone ||
      !gdprConsent
    ) {
      return NextResponse.json(
        { ok: false, error: 'Missing required fields or GDPR consent.' },
        { status: 400 },
      )
    }

    const referenceCode = `OPR-${Date.now().toString(36).toUpperCase()}`
    let persisted = false

    if (process.env.DATABASE_URL) {
      try {
        const payload = await getPayload({ config: configPromise })
        await payload.create({
          collection: 'booking-requests' as CollectionSlug,
          overrideAccess: true,
          data: {
            referenceCode,
            consultationType,
            specialty,
            doctor,
            preferredDate,
            preferredSlot,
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
        console.warn('[booking-requests] Payload persistence skipped/failed:', dbErr)
      }
    }

    await sendClinicNotification({
      type: 'booking_request',
      referenceCode,
      subject: `[Clinica Stomatologică Opran] Solicitare programare ${referenceCode} — ${patientName}`,
      summaryLines: [
        `Cod referință: ${referenceCode}`,
        `Tip: ${consultationType === 'video' ? 'Consultație video online' : 'Vizită în clinică'}`,
        `Specialitate: ${specialty}`,
        `Medic: ${doctor}`,
        `Data & ora dorite: ${preferredDate} ${preferredSlot}`,
        `Pacient: ${patientName}`,
        `E-mail: ${email}`,
        `Telefon / WhatsApp: ${phone}`,
        `Limba: ${locale.toUpperCase()}`,
        notes ? `Observații: ${notes}` : '',
      ].filter(Boolean),
    })

    return NextResponse.json({ ok: true, referenceCode, persisted })
  } catch (err) {
    console.error('[booking-requests] Unexpected error:', err)
    return NextResponse.json({ ok: false, error: 'Invalid request payload.' }, { status: 400 })
  }
}
