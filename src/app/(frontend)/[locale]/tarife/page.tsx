import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { TARIFF_CATALOG } from '@/data/clinic-content'
import { TariffsExplorer } from '@/components/TariffsExplorer'
import { Info } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    noticeLines: string[]
  }
> = {
  ro: {
    eyebrow: 'LISTĂ DE PREȚURI 2026 • CLINICA STOMATOLOGICĂ OPRAN',
    title: 'Tarife Servicii Stomatologice 2026',
    subtitle:
      'Tarifele oficiale ale clinicii pentru consultații, profilaxie, albire, implantologie, protetică, parodontologie, ortodonție, odontoterapie, endodonție, chirurgie și pedodonție.',
    noticeLines: [
      'Tarifele afișate reprezintă prețurile practicate de clinică pentru serviciile stomatologice individuale. Costul total al tratamentului poate varia în funcție de complexitatea cazului, investigațiile necesare, materialele utilizate și particularitățile clinice ale fiecărui pacient.',
      'Planul individualizat de tratament și costurile aferente vor fi stabilite în urma consultației și comunicate pacientului înainte de începerea tratamentului.',
    ],
  },
  en: {
    eyebrow: '2026 FEE SCHEDULE • OPRAN DENTAL CLINIC',
    title: '2026 Dental Treatment Fees',
    subtitle:
      'Official clinic price list across all dental specialties. International patients receive a personalized written treatment plan following evaluation.',
    noticeLines: [
      'The displayed fees represent the clinic’s prices for individual dental procedures. The total cost of treatment may vary depending on case complexity, required diagnostic investigations, materials used, and each patient’s clinical specifics.',
      'Your individualized treatment plan and associated costs will be established following the consultation and communicated clearly before treatment begins.',
    ],
  },
  fr: {
    eyebrow: 'GRILLE TARIFAIRE 2026 • CLINIQUE DENTAIRE OPRAN',
    title: 'Tarifs des Soins Dentaires 2026',
    subtitle:
      'Grille officielle de la clinique couvrant toutes nos spécialités. Un devis détaillé est remis après examen clinique.',
    noticeLines: [
      'Les tarifs affichés correspondent aux prix pratiqués par la clinique pour les actes dentaires individuels. Le coût total du traitement peut varier selon la complexité du cas, les examens nécessaires, les matériaux utilisés et les particularités cliniques de chaque patient.',
      'Le plan de traitement individualisé et les coûts associés sont établis à l’issue de la consultation et communiqués au patient avant le début des soins.',
    ],
  },
}

export default async function TariffsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="container max-w-4xl space-y-10">
        <div className="space-y-3 border-b border-stone-200/80 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#182320]">
            {c.title}
          </h1>
          <p className="text-stone-600 leading-relaxed">{c.subtitle}</p>
        </div>

        <div className="bg-[#F3F5F2] border-l-4 border-[#1B4D3E] rounded-r-2xl p-5 sm:p-6 flex items-start gap-3.5">
          <Info className="w-5 h-5 text-[#1B4D3E] shrink-0 mt-0.5" />
          <div className="space-y-2 text-sm text-stone-700 leading-relaxed">
            {c.noticeLines.map((line) => (
              <p key={line}>{line}</p>
            ))}
          </div>
        </div>

        <TariffsExplorer items={TARIFF_CATALOG} locale={loc} />
      </div>
    </div>
  )
}
