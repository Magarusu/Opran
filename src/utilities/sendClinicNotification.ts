export interface ClinicNotificationPayload {
  type: 'booking_request' | 'quote_request' | 'contact_message'
  referenceCode: string
  subject: string
  summaryLines: string[]
}

/**
 * Dispatches reception notifications to CLINIC_NOTIFICATION_EMAIL (default: florina@opran.ro).
 * Supports Resend HTTP API or webhook relay via env vars, and logs safely without breaking
 * request persistence when external email credentials are not configured in staging/local dev.
 */
export async function sendClinicNotification(
  payload: ClinicNotificationPayload,
): Promise<{ delivered: boolean; channel: string }> {
  const recipient = process.env.CLINIC_NOTIFICATION_EMAIL || 'florina@opran.ro'
  const resendKey = process.env.RESEND_API_KEY
  const webhookUrl = process.env.CLINIC_NOTIFICATION_WEBHOOK_URL

  if (resendKey) {
    try {
      const fromAddress = process.env.CLINIC_FROM_EMAIL || 'noreply@opran.ro'
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: `Clinica Stomatologică Opran Website <${fromAddress}>`,
          to: [recipient],
          subject: payload.subject,
          text: payload.summaryLines.join('\n'),
        }),
      })
      if (res.ok) {
        return { delivered: true, channel: 'resend' }
      }
      console.warn('[ClinicNotification] Resend returned status', res.status)
    } catch (err) {
      console.warn('[ClinicNotification] Resend delivery failed:', err)
    }
  }

  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ recipient, ...payload }),
      })
      if (res.ok) {
        return { delivered: true, channel: 'webhook' }
      }
    } catch (err) {
      console.warn('[ClinicNotification] Webhook delivery failed:', err)
    }
  }

  console.info(
    `[ClinicNotification:queued-in-cms] to=${recipient} ref=${payload.referenceCode} type=${payload.type}`,
  )
  return { delivered: false, channel: 'cms_only' }
}
