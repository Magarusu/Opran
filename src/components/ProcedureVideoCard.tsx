import React from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import { type ProcedureVideo } from '@/data/videos'
import { Film, FileText, ArrowRight } from 'lucide-react'

const UI_COPY: Record<
  Locale,
  {
    transcriptToggle: string
    specialtyLink: string
    stepHeading: string
  }
> = {
  ro: {
    transcriptToggle: 'Transcriere text și etape',
    specialtyLink: 'Vezi pagina specialității',
    stepHeading: 'Etape ilustrate',
  },
  en: {
    transcriptToggle: 'Text transcript & stages',
    specialtyLink: 'View specialty page',
    stepHeading: 'Illustrated stages',
  },
  fr: {
    transcriptToggle: 'Transcription texte et étapes',
    specialtyLink: 'Voir la page de la spécialité',
    stepHeading: 'Étapes illustrées',
  },
}

export const ProcedureVideoCard: React.FC<{
  video: ProcedureVideo
  locale: Locale
  showSpecialtyLink?: boolean
}> = ({ video, locale, showSpecialtyLink = true }) => {
  const ui = UI_COPY[locale]

  return (
    <article className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm flex flex-col">
      <div className="relative bg-slate-950 aspect-video">
        <video
          controls
          preload="metadata"
          poster={video.posterSrc}
          className="w-full h-full object-cover"
          aria-label={video.title[locale]}
        >
          <source src={video.videoSrc} type="video/mp4" />
        </video>
        <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-[#235446]/90 text-[#CBE5DA] text-[11px] font-semibold backdrop-blur-xs">
          <Film className="w-3 h-3" />
          <span>{video.illustrativeLabel[locale]}</span>
        </span>
      </div>

      <div className="p-5 sm:p-6 space-y-4 flex-1 flex flex-col justify-between">
        <div className="space-y-2">
          <h3 className="text-lg font-semibold text-[#2E6B5A]">{video.title[locale]}</h3>
          <p className="text-sm text-slate-600 leading-relaxed">{video.subtitle[locale]}</p>
        </div>

        <div className="space-y-3">
          <details className="group border border-slate-200 rounded-sm bg-[#F4F7F4]/60">
            <summary className="cursor-pointer px-4 py-2.5 text-xs font-semibold text-[#2E6B5A] flex items-center justify-between list-none">
              <span className="inline-flex items-center gap-2">
                <FileText className="w-3.5 h-3.5 text-[#4F8F77]" />
                <span>{ui.transcriptToggle}</span>
              </span>
              <span className="text-[#4F8F77] group-open:rotate-90 transition-transform">▸</span>
            </summary>
            <div className="px-4 pb-4 pt-2 border-t border-slate-200/80 space-y-3 text-xs text-slate-700 leading-relaxed">
              <div className="space-y-2">
                <p className="font-semibold text-[#2E6B5A] uppercase tracking-wider text-[11px]">
                  {ui.stepHeading}
                </p>
                <ul className="space-y-1.5">
                  {video.steps[locale].map((s) => (
                    <li key={s.stage}>
                      <span className="font-semibold text-slate-900">{s.stage}:</span> {s.text}
                    </li>
                  ))}
                </ul>
              </div>
              <p className="pt-2 border-t border-slate-200/80 text-slate-600">
                {video.transcript[locale]}
              </p>
            </div>
          </details>

          {showSpecialtyLink && (
            <Link
              href={localizedPath(locale, `/tratamente/${video.specialtySlug}`)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] hover:text-[#4F8F77] uppercase tracking-wider"
            >
              <span>{ui.specialtyLink}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  )
}
