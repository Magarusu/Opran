import React from 'react'
import { type Locale } from '@/lib/i18n'
import { CLINIC_CONTACT } from '@/data/clinic-content'
import { MapPin, ArrowUpRight } from 'lucide-react'

const MAP_COPY: Record<Locale, { openMaps: string; neighborhood: string }> = {
  ro: {
    openMaps: 'Deschide în Google Maps',
    neighborhood: 'Lângă Parcul Cișmigiu • Sector 1',
  },
  en: {
    openMaps: 'Open in Google Maps',
    neighborhood: 'Near Cișmigiu Park • Sector 1',
  },
  fr: {
    openMaps: 'Ouvrir dans Google Maps',
    neighborhood: 'Près du Parc Cișmigiu • Secteur 1',
  },
}

export const ClinicMapCard: React.FC<{
  locale: Locale
  title: string
  heightClass?: string
}> = ({ locale, title, heightClass = 'h-72 sm:h-80 lg:h-[380px]' }) => {
  const c = MAP_COPY[locale]

  return (
    <div
      className={`rounded-2xl overflow-hidden border border-stone-200/80 bg-[#EEF2EF] shadow-sm relative ${heightClass}`}
    >
      {/* Subtle light architectural fallback behind the iframe */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#F3F5F2] via-[#E8EFEA] to-[#DCECE4]/50"
        aria-hidden="true"
      >
        <div className="w-12 h-12 rounded-full bg-white shadow-xs flex items-center justify-center text-[#1B4D3E] mb-3 border border-stone-200/70">
          <MapPin className="w-5 h-5" />
        </div>
        <p className="font-display text-base font-semibold text-[#182320]">
          Clinica Stomatologică Opran
        </p>
        <p className="text-xs text-stone-600 mt-1 max-w-xs">{CLINIC_CONTACT.address}</p>
      </div>

      <iframe
        title={title}
        src="https://www.openstreetmap.org/export/embed.html?bbox=26.0795%2C44.4370%2C26.0915%2C44.4432&layer=mapnik&marker=44.4401%2C26.0855"
        className="relative z-10 w-full h-full border-0"
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      />

      {/* Floating Frosted Glass Pill Link */}
      <a
        href="https://maps.google.com/?q=Strada+Stirbei+Voda+94+Bucuresti"
        target="_blank"
        rel="noopener noreferrer"
        className="absolute bottom-3.5 left-3.5 z-20 inline-flex items-center gap-2 bg-white/95 backdrop-blur-md hover:bg-white text-[#182320] border border-stone-200/80 shadow-md rounded-full px-4 py-2 text-xs font-semibold transition-all hover:shadow-lg group"
      >
        <MapPin className="w-3.5 h-3.5 text-[#1B4D3E]" />
        <span className="hidden sm:inline text-stone-500 font-medium">{c.neighborhood} ·</span>
        <span className="text-[#1B4D3E]">{c.openMaps}</span>
        <ArrowUpRight className="w-3.5 h-3.5 text-[#3D7A66] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>
    </div>
  )
}
