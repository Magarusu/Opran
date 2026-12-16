import React from 'react'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import type { SpecialtyItem } from '@/data/specialties'
import { ArrowRight, Film, Sparkles } from 'lucide-react'

interface SpecialtyCardProps {
  specialty: SpecialtyItem
  locale: Locale
  priorityBadge: string
  videoBadge: string
  exploreLabel: string
  standardBadge: string
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({
  specialty,
  locale,
  priorityBadge,
  videoBadge,
  exploreLabel,
  standardBadge,
}) => {
  const { cardImage } = specialty

  return (
    <Link
      href={localizedPath(locale, `/tratamente/${specialty.slug}`)}
      className="group border border-stone-200/80 hover:border-[#3D7A66]/60 rounded-2xl overflow-hidden bg-white shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[3/2] bg-[#F3F5F2] overflow-hidden">
          <img
            src={cardImage.src}
            alt={cardImage.alt[locale]}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
          />
        </div>

        <div className="p-6 pb-3 space-y-3">
          {/* Reserved badge row so all card titles align cleanly across rows */}
          <div className="min-h-[26px] flex flex-wrap items-center gap-1.5">
            {specialty.priority ? (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#1B4D3E] text-white">
                <Sparkles className="w-3 h-3 text-[#C8B08E]" />
                <span>{priorityBadge}</span>
              </span>
            ) : (
              <span className="inline-flex items-center text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#F3F5F2] text-[#3D7A66]">
                {standardBadge}
              </span>
            )}
            {specialty.videoId && (
              <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-[#DCECE4]/60 text-[#133A2E]">
                <Film className="w-3 h-3 text-[#1B4D3E]" />
                <span>{videoBadge}</span>
              </span>
            )}
          </div>

          <h2 className="font-display text-xl font-semibold text-[#182320] group-hover:text-[#1B4D3E] leading-snug">
            {specialty.title[locale]}
          </h2>
          <p className="text-sm text-stone-600 leading-relaxed">{specialty.shortSubtitle[locale]}</p>
        </div>
      </div>

      <div className="px-6 pb-6 pt-3">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] uppercase tracking-wider">
          <span>{exploreLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  )
}
