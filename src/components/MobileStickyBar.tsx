'use client'

import React from 'react'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import { CLINIC_CONTACT } from '@/data/clinic-content'
import { Phone, MessageCircle, Calendar } from 'lucide-react'

const BAR_COPY: Record<Locale, { call: string; whatsapp: string; book: string }> = {
  ro: { call: 'Sună', whatsapp: 'WhatsApp', book: 'Programare' },
  en: { call: 'Call', whatsapp: 'WhatsApp', book: 'Book Visit' },
  fr: { call: 'Appeler', whatsapp: 'WhatsApp', book: 'Rendez-vous' },
}

export const MobileStickyBar: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = BAR_COPY[locale]

  return (
    <div
      className="sm:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-lg border-t border-stone-200/80 shadow-[0_-6px_24px_rgba(19,58,46,0.08)] px-3 py-2.5"
      role="region"
      aria-label="Quick actions"
    >
      <div className="flex items-center gap-2 max-w-md mx-auto">
        <a
          href={CLINIC_CONTACT.phoneHref}
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-stone-200 bg-[#FAF9F6] text-[#182320] text-xs font-semibold hover:bg-[#F3F5F2] transition-colors"
        >
          <Phone className="w-3.5 h-3.5 text-[#1B4D3E]" />
          <span>{c.call}</span>
        </a>
        <a
          href={CLINIC_CONTACT.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-full border border-emerald-200 bg-emerald-50/70 text-[#133A2E] text-xs font-semibold hover:bg-emerald-100/70 transition-colors"
        >
          <MessageCircle className="w-3.5 h-3.5 text-emerald-700" />
          <span>{c.whatsapp}</span>
        </a>
        <Link
          href={localizedPath(locale, '/programari')}
          className="flex-[1.35] inline-flex items-center justify-center gap-1.5 py-2.5 px-4 rounded-full bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-xs font-semibold shadow-sm transition-colors"
        >
          <Calendar className="w-3.5 h-3.5" />
          <span>{c.book}</span>
        </Link>
      </div>
    </div>
  )
}
