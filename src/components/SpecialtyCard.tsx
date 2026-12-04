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
  illustrativeLabel: string
}

export const SpecialtyCard: React.FC<SpecialtyCardProps> = ({
  specialty,
  locale,
  priorityBadge,
  videoBadge,
  exploreLabel,
  illustrativeLabel,
}) => {
  const { cardImage } = specialty

  return (
    <Link
      href={localizedPath(locale, `/tratamente/${specialty.slug}`)}
      className="group border border-slate-200 hover:border-[#2E6B5A] rounded-md overflow-hidden bg-white hover:bg-[#F4F7F4]/40 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
    >
      <div>
        <div className="relative aspect-[3/2] bg-slate-100 overflow-hidden">
          <img
            src={cardImage.src}
            alt={cardImage.alt[locale]}
            loading="lazy"
            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
          {cardImage.illustrative && (
            <span className="absolute bottom-2 right-2 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] font-medium px-2 py-0.5 rounded-sm">
              {illustrativeLabel}
            </span>
          )}
        </div>

        <div className="p-5 pb-3 space-y-3">
          {(specialty.priority || specialty.videoId) && (
            <div className="flex flex-wrap items-center gap-1.5">
              {specialty.priority && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#2E6B5A] text-white">
                  <Sparkles className="w-3 h-3" />
                  <span>{priorityBadge}</span>
                </span>
              )}
              {specialty.videoId && (
                <span className="inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider px-2 py-0.5 rounded-sm bg-[#F4F7F4] text-[#2E6B5A] border border-[#CBE5DA]">
                  <Film className="w-3 h-3" />
                  <span>{videoBadge}</span>
                </span>
              )}
            </div>
          )}

          <h2 className="text-lg sm:text-xl font-semibold text-[#2E6B5A] leading-snug">
            {specialty.title[locale]}
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">{specialty.shortSubtitle[locale]}</p>
        </div>
      </div>

      <div className="px-5 pb-5 pt-2">
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] group-hover:text-[#4F8F77] uppercase tracking-wider">
          <span>{exploreLabel}</span>
          <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
        </span>
      </div>
    </Link>
  )
}
