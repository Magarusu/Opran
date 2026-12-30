'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import { COOKIE_LABELS, FOOTER_LABELS } from '@/data/clinic-content'
import { ShieldCheck } from 'lucide-react'
import { loadGtm, pushDataLayer } from '@/lib/gtm'

function updateGtagConsent(analyticsGranted: boolean, marketingGranted: boolean) {
  if (typeof window !== 'undefined' && typeof window.gtag === 'function') {
    window.gtag('consent', 'update', {
      analytics_storage: analyticsGranted ? 'granted' : 'denied',
      ad_storage: marketingGranted ? 'granted' : 'denied',
      ad_user_data: marketingGranted ? 'granted' : 'denied',
      ad_personalization: marketingGranted ? 'granted' : 'denied',
    })
  }
  pushDataLayer({
    event: 'consent_update',
    consent_analytics: analyticsGranted ? 'granted' : 'denied',
    consent_marketing: marketingGranted ? 'granted' : 'denied',
  })
  if (analyticsGranted || marketingGranted) {
    loadGtm()
  }
}

/**
 * GDPR Consent Banner.
 * MIV Rule: Docked strictly at the BOTTOM of the viewport so it NEVER covers
 * the 4 mandatory EU/Gov/Regio/ADRBI logos at the top of the page.
 * Enforces Zero-PHI analytics hygiene (no medical/health data sent to ad platforms).
 */
export const CookieConsentBanner: React.FC<{ locale: Locale }> = ({ locale }) => {
  const [visible, setVisible] = useState(false)
  const t = COOKIE_LABELS[locale]
  const ft = FOOTER_LABELS[locale]

  useEffect(() => {
    try {
      const saved = localStorage.getItem('opran_gdpr_consent_v2')
      if (!saved) {
        setVisible(true)
      } else {
        const parsed = JSON.parse(saved)
        updateGtagConsent(Boolean(parsed?.analytics), Boolean(parsed?.marketing))
      }
    } catch {
      setVisible(true)
    }

    const onOpenSettings = () => setVisible(true)
    window.addEventListener('opran:open-cookie-settings', onOpenSettings)
    return () => window.removeEventListener('opran:open-cookie-settings', onOpenSettings)
  }, [])

  const handleChoice = (granted: boolean) => {
    try {
      localStorage.setItem(
        'opran_gdpr_consent_v2',
        JSON.stringify({
          necessary: true,
          analytics: granted,
          marketing: granted,
          timestamp: new Date().toISOString(),
        }),
      )
    } catch {
      // ignore storage errors in private browsing
    }
    updateGtagConsent(granted, granted)
    setVisible(false)
  }

  if (!visible) return null

  return (
    <div
      role="dialog"
      aria-label={ft.cookiesLink}
      className="fixed bottom-0 left-0 right-0 z-50 bg-[#235446]/95 backdrop-blur-md text-white border-t border-[#4F8F77]/40 shadow-2xl"
    >
      <div className="container py-3.5 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-start gap-3 max-w-3xl">
          <ShieldCheck className="w-5 h-5 text-[#CBE5DA] shrink-0 mt-0.5" />
          <div className="space-y-1">
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">{t.message}</p>
            <div className="flex flex-wrap items-center gap-3 text-[11px] text-[#CBE5DA]">
              <Link
                href={localizedPath(locale, '/politica-de-confidentialitate')}
                className="underline underline-offset-2 hover:text-white"
              >
                {ft.privacyLink}
              </Link>
              <span>•</span>
              <Link
                href={localizedPath(locale, '/politica-de-cookies')}
                className="underline underline-offset-2 hover:text-white"
              >
                {ft.cookiesLink}
              </Link>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2.5 shrink-0 w-full md:w-auto justify-end">
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="px-3.5 py-1.5 text-xs font-medium rounded border border-white/25 text-slate-200 hover:bg-white/10 transition-colors"
          >
            {t.essentialOnly}
          </button>
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="px-4 py-1.5 text-xs font-semibold rounded bg-[#4F8F77] hover:bg-[#3E7762] text-white transition-colors"
          >
            {t.acceptAll}
          </button>
        </div>
      </div>
    </div>
  )
}
