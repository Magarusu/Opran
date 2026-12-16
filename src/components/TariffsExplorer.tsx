'use client'

import React, { useMemo, useState } from 'react'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import { type TariffItem, SHOW_TARIFF_EUR, SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { Search, X, Calendar, Calculator, ArrowRight } from 'lucide-react'

const EXPLORER_COPY: Record<
  Locale,
  {
    allLabel: string
    preventiveGroup: string
    searchPlaceholder: string
    clearSearch: string
    colRon: string
    colEur: string
    emptyState: string
    fromPrefix: string
    ctaTitle: string
    ctaBody: string
    bookBtn: string
    calcBtn: string
  }
> = {
  ro: {
    allLabel: 'Toate categoriile',
    preventiveGroup: 'Consultație & Profilaxie',
    searchPlaceholder: 'Caută o procedură (ex. implant, fațetă, albire, zirconiu)...',
    clearSearch: 'Resetează',
    colRon: 'Tarif (RON)',
    colEur: '~EUR',
    emptyState: 'Nu am găsit proceduri care să corespundă căutării dvs.',
    fromPrefix: 'de la ',
    ctaTitle: 'Aveți nevoie de un plan de tratament personalizat?',
    ctaBody:
      'Echipa noastră întocmește un deviz clar și detaliat în urma consultației inițiale sau a evaluării la distanță.',
    bookBtn: 'Solicită consultație / Plan personalizat',
    calcBtn: 'Deschide calculatorul orientativ de costuri',
  },
  en: {
    allLabel: 'All categories',
    preventiveGroup: 'Consultation & Prophylaxis',
    searchPlaceholder: 'Search procedures (e.g. implant, veneer, whitening, zirconia)...',
    clearSearch: 'Reset',
    colRon: 'Fee (RON)',
    colEur: '~EUR',
    emptyState: 'No dental procedures matched your search query.',
    fromPrefix: 'from ',
    ctaTitle: 'Need a personalized written treatment plan?',
    ctaBody:
      'Our doctors provide an itemized cost plan tailored to your clinical findings following an initial consultation or remote evaluation.',
    bookBtn: 'Request Consultation / Custom Plan',
    calcBtn: 'Open Interactive Cost Estimator',
  },
  fr: {
    allLabel: 'Toutes les catégories',
    preventiveGroup: 'Consultation & Prophylaxie',
    searchPlaceholder: 'Rechercher un acte (ex. implant, facette, blanchiment, zircone)...',
    clearSearch: 'Réinitialiser',
    colRon: 'Tarif (RON)',
    colEur: '~EUR',
    emptyState: 'Aucun acte dentaire ne correspond à votre recherche.',
    fromPrefix: 'dès ',
    ctaTitle: 'Besoin d’un plan de traitement personnalisé ?',
    ctaBody:
      'Nos praticiens établissent un devis détaillé et transparent à l’issue de votre bilan initial ou de votre évaluation à distance.',
    bookBtn: 'Demander une consultation / Devis',
    calcBtn: 'Ouvrir le simulateur de coût',
  },
}

const PREVENTIVE_IDS = new Set(['consultatie', 'profilaxie'])

function formatRonLabel(item: TariffItem, fromPrefix: string): string {
  if (!SHOW_TARIFF_EUR && item.priceLabel.includes('EUR')) {
    return `${item.unitPriceRon.toLocaleString('ro-RO')} lei`
  }
  if (item.priceLabel.startsWith('de la ')) {
    return `${fromPrefix}${item.priceLabel.slice('de la '.length)}`
  }
  return item.priceLabel
}

function formatEurLabel(item: TariffItem, fromPrefix: string): string {
  if (item.eurLabel) return item.eurLabel
  if (item.priceLabel.includes('EUR')) return item.priceLabel
  if (item.isRange && item.priceLabel.startsWith('de la ')) {
    return `${fromPrefix}~€${item.unitPriceEur.toLocaleString('en-US')}`
  }
  return `~€${item.unitPriceEur.toLocaleString('en-US')}`
}

export const TariffsExplorer: React.FC<{
  items: TariffItem[]
  locale: Locale
}> = ({ items, locale }) => {
  const c = EXPLORER_COPY[locale]
  const [query, setQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL')

  const getGroupName = (item: TariffItem) =>
    PREVENTIVE_IDS.has(item.id) ? c.preventiveGroup : item.category[locale]

  const categories = useMemo(() => {
    const seen = new Set<string>()
    const list: string[] = []
    for (const item of items) {
      const grp = getGroupName(item)
      if (!seen.has(grp)) {
        seen.add(grp)
        list.push(grp)
      }
    }
    return list
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [items, locale])

  const normalizedQuery = query.trim().toLowerCase()

  const groupedResults = useMemo(() => {
    return categories
      .filter((cat) => selectedCategory === 'ALL' || cat === selectedCategory)
      .map((cat) => {
        const rows = items.filter((item) => {
          if (getGroupName(item) !== cat) return false
          if (!normalizedQuery) return true
          return (
            item.name[locale].toLowerCase().includes(normalizedQuery) ||
            cat.toLowerCase().includes(normalizedQuery)
          )
        })
        return { category: cat, rows }
      })
      .filter((group) => group.rows.length > 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [categories, items, locale, normalizedQuery, selectedCategory])

  return (
    <div className="space-y-8">
      {/* Sticky Filter & Search Bar */}
      <div className="bg-white rounded-2xl border border-stone-200/80 p-4 sm:p-5 shadow-2xs space-y-4">
        <div className="relative">
          <Search className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={c.searchPlaceholder}
            aria-label={c.searchPlaceholder}
            className="w-full rounded-full border border-stone-200 bg-[#FAF9F6] pl-11 pr-10 py-2.5 text-sm text-[#182320] placeholder:text-stone-400 focus:outline-none focus:border-[#1B4D3E] focus:bg-white transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label={c.clearSearch}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 rounded-full text-stone-400 hover:text-[#182320] hover:bg-stone-100"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Filter Pills */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedCategory('ALL')}
            className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
              selectedCategory === 'ALL'
                ? 'bg-[#1B4D3E] text-white'
                : 'bg-[#F3F5F2] text-stone-700 hover:bg-[#DCECE4]/70 hover:text-[#133A2E]'
            }`}
          >
            {c.allLabel}
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-[#1B4D3E] text-white'
                  : 'bg-[#F3F5F2] text-stone-700 hover:bg-[#DCECE4]/70 hover:text-[#133A2E]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Category Cards */}
      {groupedResults.length === 0 ? (
        <div className="bg-white rounded-2xl border border-stone-200/80 p-10 text-center space-y-3">
          <p className="text-sm text-stone-600">{c.emptyState}</p>
          <button
            type="button"
            onClick={() => {
              setQuery('')
              setSelectedCategory('ALL')
            }}
            className="inline-flex items-center px-4 py-2 rounded-full bg-[#1B4D3E] text-white text-xs font-semibold"
          >
            {c.clearSearch}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {groupedResults.map(({ category, rows }) => (
            <section
              key={category}
              className="overflow-hidden border border-stone-200/80 rounded-2xl bg-white shadow-2xs"
            >
              <div className="bg-[#1B4D3E] text-white px-5 py-3.5 flex items-center justify-between gap-4">
                <h2 className="font-display text-base sm:text-lg font-semibold tracking-tight">
                  {category}
                </h2>
                <div className="hidden sm:flex items-center gap-6 text-[11px] font-semibold uppercase tracking-wider text-[#DCECE4] shrink-0">
                  <span className="w-32 text-right">{c.colRon}</span>
                  {SHOW_TARIFF_EUR && <span className="w-28 text-right">{c.colEur}</span>}
                </div>
              </div>

              <div className="divide-y divide-stone-100">
                {rows.map((r) => (
                  <div
                    key={r.id}
                    className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4 hover:bg-[#FAF9F6] transition-colors"
                  >
                    <p className="text-sm font-medium text-[#182320] leading-snug">
                      {r.name[locale]}
                    </p>
                    <div className="flex items-center justify-between sm:justify-end gap-4 sm:gap-6 shrink-0">
                      <span className="text-sm font-semibold text-[#1B4D3E] sm:w-32 sm:text-right whitespace-nowrap">
                        {formatRonLabel(r, c.fromPrefix)}
                      </span>
                      {SHOW_TARIFF_EUR && (
                        <span className="text-xs sm:text-sm text-stone-500 sm:w-28 sm:text-right whitespace-nowrap">
                          {formatEurLabel(r, c.fromPrefix)}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Bottom Consultation CTA */}
      <section className="bg-gradient-to-br from-[#1B4D3E] to-[#133A2E] text-white rounded-3xl p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
        <div className="space-y-2 max-w-xl">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold">{c.ctaTitle}</h2>
          <p className="text-sm sm:text-base text-stone-200 leading-relaxed">{c.ctaBody}</p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <Link
            href={localizedPath(locale, '/programari')}
            className="inline-flex items-center gap-2 bg-white hover:bg-[#DCECE4] text-[#133A2E] text-sm font-semibold px-6 py-3 rounded-full transition-colors shadow-sm"
          >
            <Calendar className="w-4 h-4" />
            <span>{c.bookBtn}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          {SHOW_COST_CALCULATOR_LINKS && (
            <Link
              href={localizedPath(locale, '/calculator-costuri')}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold px-5 py-3 rounded-full transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>{c.calcBtn}</span>
            </Link>
          )}
        </div>
      </section>
    </div>
  )
}
