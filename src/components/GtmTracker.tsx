'use client'

import { useEffect } from 'react'
import type { Locale } from '@/lib/i18n'
import { isGtmLoaded, pushDataLayer } from '@/lib/gtm'

/**
 * Keeps <html lang> aligned with the active route locale (RO/EN/FR)
 * and tracks tel: / WhatsApp link clicks once globally via dataLayer.
 */
export const GtmTracker: React.FC<{ locale: Locale }> = ({ locale }) => {
  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const target = e.target as Element | null
      const a = target?.closest?.('a')
      if (!a || !a.href) return

      let ev: 'click_telefon' | 'click_whatsapp' | null = null
      if (a.href.indexOf('tel:') === 0) {
        ev = 'click_telefon'
      } else if (a.href.indexOf('wa.me') > -1 || a.href.indexOf('whatsapp') > -1) {
        ev = 'click_whatsapp'
      }

      if (ev && isGtmLoaded()) {
        pushDataLayer({
          event: ev,
          page_language: document.documentElement.lang || 'ro',
        })
      }
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return null
}
