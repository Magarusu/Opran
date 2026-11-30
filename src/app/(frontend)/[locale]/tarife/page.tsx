import React from 'react'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { TARIFF_CATALOG } from '@/data/clinic-content'
import { Calculator } from 'lucide-react'

const COPY: Record<
  Locale,
  { eyebrow: string; title: string; subtitle: string; colProc: string; colRon: string; colEur: string; cta: string }
> = {
  ro: {
    eyebrow: 'LISTĂ DE PREȚURI 2026 • CLINICA STOMATOLOGICĂ OPRAN',
    title: 'Tarife Servicii Stomatologice 2026',
    subtitle:
      'Tarifele oficiale ale clinicii pentru consultații, profilaxie, albire, implantologie, protetică, parodontologie, ortodonție, odontoterapie, endodonție, chirurgie și pedodonție.',
    colProc: 'Procedură / Tratament',
    colRon: 'Tarif',
    colEur: 'Echivalent (~EUR)',
    cta: 'Deschide calculatorul interactiv de costuri',
  },
  en: {
    eyebrow: '2026 FEE SCHEDULE • OPRAN DENTAL CLINIC',
    title: '2026 Dental Treatment Fees',
    subtitle:
      'Official clinic price list across all 10 dental specialties. International patients receive a personalized written treatment plan following evaluation.',
    colProc: 'Procedure / Treatment',
    colRon: 'Fee',
    colEur: 'Approx. (EUR)',
    cta: 'Open Interactive Cost Estimator',
  },
  fr: {
    eyebrow: 'GRILLE TARIFAIRE 2026 • CLINIQUE DENTAIRE OPRAN',
    title: 'Tarifs des Soins Dentaires 2026',
    subtitle:
      'Grille officielle de la clinique couvrant nos 10 spécialités. Un devis détaillé est remis après examen clinique.',
    colProc: 'Acte / Soin dentaire',
    colRon: 'Tarif',
    colEur: 'Équivalent (~EUR)',
    cta: 'Ouvrir le simulateur de coût',
  },
}

export default async function TariffsPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  const categories = Array.from(new Set(TARIFF_CATALOG.map((item) => item.category[loc])))

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-4xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600">{c.subtitle}</p>
        </div>

        <div className="space-y-8">
          {categories.map((cat) => {
            const rows = TARIFF_CATALOG.filter((item) => item.category[loc] === cat)
            return (
              <div key={cat} className="overflow-x-auto border border-slate-200 rounded-md">
                <div className="bg-[#2E6B5A] text-white px-4 py-3 text-sm font-semibold uppercase tracking-wider">
                  {cat}
                </div>
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F4F7F4] text-[#2E6B5A] text-xs uppercase tracking-wider">
                      <th className="p-3.5 font-semibold">{c.colProc}</th>
                      <th className="p-3.5 font-semibold text-right w-40">{c.colRon}</th>
                      <th className="p-3.5 font-semibold text-right w-36">{c.colEur}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((r) => (
                      <tr key={r.id} className="border-t border-slate-200 hover:bg-[#F4F7F4]/40">
                        <td className="p-3.5 font-medium text-slate-900">{r.name[loc]}</td>
                        <td className="p-3.5 text-right font-semibold text-[#2E6B5A] whitespace-nowrap">
                          {r.priceLabel}
                        </td>
                        <td className="p-3.5 text-right text-slate-600 whitespace-nowrap">
                          {r.priceLabel.includes('EUR') ? r.priceLabel : `~€${r.unitPriceEur}`}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          })}
        </div>

        <div>
          <Link
            href={localizedPath(loc, '/calculator-costuri')}
            className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
          >
            <Calculator className="w-4 h-4" />
            <span>{c.cta}</span>
          </Link>
        </div>
      </div>
    </div>
  )
}
