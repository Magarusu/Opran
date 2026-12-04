'use client'

import Link from 'next/link'
import React from 'react'
import type { Locale } from '@/lib/i18n'

/**
 * Mandatory MIV PR BI 2021-2027 4-logo compliance band.
 * Rules (Fișa de cerințe privind identitatea vizuală, 16.11.2026):
 * - All 4 color logos on a single horizontal row, exact order:
 *   1. Uniunea Europeană ("Cofinanțat de Uniunea Europeană")
 *   2. Guvernul României (crowned eagle)
 *   3. Regio București-Ilfov 2021-2027
 *   4. ADR București-Ilfov
 * - Identical across RO / EN / FR.
 * - Immediately visible above the fold without scroll or click on desktop, tablet, and portrait mobile.
 * - Clean white background with safe-zone padding; never hidden in burger menus or carousels.
 */
const MIV_ALT: Record<
  Locale,
  {
    regionAria: string
    linkTitle: string
    eu: string
    gov: string
    regio: string
    adrbi: string
  }
> = {
  ro: {
    regionAria: 'Programul Regional București-Ilfov 2021-2027',
    linkTitle: 'Proiect MySMIS 339392 — Modernizare tehnologică Clinica Stomatologică Opran',
    eu: 'Cofinanțat de Uniunea Europeană',
    gov: 'Guvernul României',
    regio: 'Regio București-Ilfov 2021-2027',
    adrbi: 'ADR București-Ilfov',
  },
  en: {
    regionAria: 'Bucharest-Ilfov Regional Programme 2021-2027',
    linkTitle: 'EU Project MySMIS 339392 — Technological Modernization of Opran Dental Clinic',
    eu: 'Co-funded by the European Union',
    gov: 'Government of Romania',
    regio: 'Regio Bucharest-Ilfov 2021-2027',
    adrbi: 'Bucharest-Ilfov RDA (ADRBI)',
  },
  fr: {
    regionAria: 'Programme Régional Bucarest-Ilfov 2021-2027',
    linkTitle: 'Projet UE MySMIS 339392 — Modernisation technologique de la Clinique Dentaire Opran',
    eu: 'Cofinancé par l’Union Européenne',
    gov: 'Gouvernement de la Roumanie',
    regio: 'Regio Bucarest-Ilfov 2021-2027',
    adrbi: 'ADR Bucarest-Ilfov',
  },
}

export const MivHeaderBand: React.FC<{ locale: Locale }> = ({ locale }) => {
  const alt = MIV_ALT[locale]
  return (
    <div
      className="w-full bg-white border-b border-slate-200/90"
      aria-label={alt.regionAria}
    >
      <div className="container py-1.5 sm:py-2 flex items-center justify-between gap-2 sm:gap-4">
        <div className="flex items-center justify-between sm:justify-start gap-2 sm:gap-5 md:gap-7 w-full sm:w-auto">
          <Link
            href={`/${locale}/proiect-ue`}
            className="flex items-center gap-2 sm:gap-5 md:gap-7 w-full sm:w-auto justify-between sm:justify-start group"
            title={alt.linkTitle}
          >
            {/* 1. Uniunea Europeană — Cofinanțat de Uniunea Europeană (cel puțin la fel de mare ca oricare altă siglă) */}
            <img
              src="/brand/miv/ue-cofinantat-horizontal.png"
              alt={alt.eu}
              className="h-7 sm:h-9 md:h-10 w-auto object-contain shrink-0"
            />
            {/* 2. Guvernul României (nu poate fi mai înaltă decât sigla UE) */}
            <img
              src="/brand/miv/guvern-ro.png"
              alt={alt.gov}
              className="h-6 sm:h-8 md:h-9 w-auto object-contain shrink-0"
            />
            {/* 3. Regio București-Ilfov 2021-2027 */}
            <img
              src="/brand/miv/regio-bi.png"
              alt={alt.regio}
              className="h-5 sm:h-7 md:h-8 w-auto object-contain shrink-0"
            />
            {/* 4. ADR București-Ilfov */}
            <img
              src="/brand/miv/adrbi.png"
              alt={alt.adrbi}
              className="h-6 sm:h-8 md:h-9 w-auto object-contain shrink-0"
            />
          </Link>
        </div>

        <Link
          href={`/${locale}/proiect-ue`}
          className="hidden lg:inline-flex items-center gap-1.5 text-[11px] font-medium text-[#2E6B5A] hover:text-[#4F8F77] transition-colors whitespace-nowrap border border-[#2E6B5A]/20 rounded-full px-3 py-1 bg-[#F4F7F4]/60"
        >
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#003399]" />
          <span>MySMIS 339392</span>
        </Link>
      </div>
    </div>
  )
}
