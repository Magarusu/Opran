import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { PROCEDURE_VIDEOS } from '@/data/videos'
import { ProcedureVideoCard } from '@/components/ProcedureVideoCard'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
import { Film } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    backLink: string
    eyebrow: string
    title: string
    subtitle: string
    notice: string
  }
> = {
  ro: {
    backLink: '← Înapoi la Tehnologie',
    eyebrow: 'BIBLIOTECĂ VIDEO EXPLICATIVĂ • MATERIALE ILUSTRATIVE',
    title: 'Animații și Materiale Vizuale pentru Pacienți',
    subtitle:
      'Ghiduri video pas cu pas pentru principalele tratamente stomatologice — realizate cu rol ilustrativ și însoțite de transcriere text completă.',
    notice:
      'Toate materialele video au caracter exclusiv informativ și ilustrativ. Planul de tratament este stabilit individual de medicul curant în urma consultației clinice și a investigațiilor imagistice.',
  },
  en: {
    backLink: '← Back to Technology Overview',
    eyebrow: 'PATIENT VIDEO LIBRARY • ILLUSTRATIVE MATERIALS',
    title: 'Procedure Animations & Visual Patient Guides',
    subtitle:
      'Step-by-step illustrative animations explaining key dental treatments, each accompanied by a complete text transcript.',
    notice:
      'All videos are strictly educational and illustrative. Your actual treatment plan is determined individually by your dentist after clinical examination and diagnostic imaging.',
  },
  fr: {
    backLink: '← Retour à la section Technologie',
    eyebrow: 'VIDÉOTHÈQUE PÉDAGOGIQUE • SUPPORTS ILLUSTRATIFS',
    title: 'Animations et Guides Visuels des Traitements',
    subtitle:
      'Supports vidéo illustratifs présentant étape par étape nos principaux soins dentaires, accompagnés d’une transcription écrite détaillée.',
    notice:
      'Toutes les vidéos ont un caractère strictement illustratif et pédagogique. Seule la consultation clinique et radiologique permet d’établir un plan de traitement personnalisé.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const c = COPY[loc]
  return buildLocalePageMetadata({
    locale: loc,
    path: '/tehnologie/biblioteca-video',
    title: c.title,
    description: c.subtitle,
  })
}

export default async function VideoLibraryPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-6xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <Link
            href={localizedPath(loc, '/tehnologie')}
            className="inline-flex items-center text-xs font-semibold text-[#4F8F77] hover:text-[#2E6B5A] mb-2"
          >
            {c.backLink}
          </Link>
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77] flex items-center gap-2">
            <Film className="w-3.5 h-3.5" />
            <span>{c.eyebrow}</span>
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {PROCEDURE_VIDEOS.map((video) => (
            <ProcedureVideoCard key={video.id} video={video} locale={loc} />
          ))}
        </div>

        <p className="text-xs text-slate-500 border-t border-slate-200 pt-6">{c.notice}</p>
      </div>
    </div>
  )
}
