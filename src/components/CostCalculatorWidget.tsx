'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import { TARIFF_CATALOG, CLINIC_CONTACT } from '@/data/clinic-content'
import { Calculator, Check, RotateCcw, ArrowRight, Info, Phone } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    badge: string
    title: string
    subtitle: string
    selectHint: string
    estimatedTotal: string
    reset: string
    requestPlan: string
    callWhatsapp: string
    disclaimer: string
    selectedCount: string
  }
> = {
  ro: {
    badge: 'CALCULATOR ORIENTATIV • TARIFE 2026 CLINICA OPRAN',
    title: 'Calculator orientativ de costuri',
    subtitle:
      'Selectați procedurile de interes pentru a obține o estimare orientativă transparentă. Nicio selecție nu este transmisă către platforme publicitare.',
    selectHint: 'Selectați procedurile și cantitățile:',
    estimatedTotal: 'Estimare orientativă totală',
    reset: 'Resetează',
    requestPlan: 'Solicită evaluare personalizată',
    callWhatsapp: 'Sună / WhatsApp',
    disclaimer:
      'Notă medicală și financiară: Valorile afișate sunt pur orientative (începând de la, în cazul lucrărilor complexe), nu constituie o ofertă medicală sau financiară angajantă și pot varia în urma consultației clinice.',
    selectedCount: 'proceduri selectate',
  },
  en: {
    badge: 'INDICATIVE ESTIMATOR • 2026 OPRAN FEES',
    title: 'Interactive Treatment Cost Estimator',
    subtitle:
      'Select procedures to view a transparent indicative estimate. Your selections stay strictly in your browser and are never shared with ad platforms.',
    selectHint: 'Select procedures and quantities:',
    estimatedTotal: 'Indicative Estimated Total',
    reset: 'Reset',
    requestPlan: 'Request Personalized Plan',
    callWhatsapp: 'Call / WhatsApp',
    disclaimer:
      'Medical & Financial Notice: Displayed figures are indicative estimates only ("starting from" for complex restorations), do not constitute a binding offer, and are finalized following clinical examination.',
    selectedCount: 'procedures selected',
  },
  fr: {
    badge: 'SIMULATEUR INDICATIF • TARIFS 2026 CLINIQUE OPRAN',
    title: 'Simulateur indicatif de coût',
    subtitle:
      'Sélectionnez les soins souhaités pour obtenir une estimation transparente. Aucune donnée de santé n’est transmise aux régies publicitaires.',
    selectHint: 'Sélectionnez les actes et quantités :',
    estimatedTotal: 'Estimation indicative totale',
    reset: 'Réinitialiser',
    requestPlan: 'Demander un devis personnalisé',
    callWhatsapp: 'Appeler / WhatsApp',
    disclaimer:
      'Mention médicale et financière : Les montants affichés sont purement indicatifs (« à partir de » pour les réhabilitations complexes) et ne constituent pas un devis contractuel avant examen clinique.',
    selectedCount: 'actes sélectionnés',
  },
}

export const CostCalculatorWidget: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = COPY[locale]
  const items = TARIFF_CATALOG.filter((t) => t.calculatorEnabled)
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [currency, setCurrency] = useState<'EUR' | 'RON'>(locale === 'ro' ? 'RON' : 'EUR')

  const toggleItem = (id: string) => {
    setQuantities((prev) => {
      const next = { ...prev }
      if (next[id]) delete next[id]
      else next[id] = 1
      return next
    })
  }

  const updateQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] || 0
      const updated = Math.max(0, Math.min(28, current + delta))
      const next = { ...prev }
      if (updated === 0) delete next[id]
      else next[id] = updated
      return next
    })
  }

  const totalRon = items.reduce((sum, item) => sum + item.unitPriceRon * (quantities[item.id] || 0), 0)
  const totalEur = items.reduce((sum, item) => sum + item.unitPriceEur * (quantities[item.id] || 0), 0)
  const count = Object.values(quantities).reduce((a, b) => a + b, 0)

  return (
    <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
      <div className="bg-[#2E6B5A] text-white p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1.5">
          <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] bg-[#4F8F77]/40 text-[#CBE5DA] px-2.5 py-1 rounded">
            {c.badge}
          </span>
          <h2 className="text-2xl font-semibold flex items-center gap-2.5">
            <Calculator className="w-6 h-6 text-[#CBE5DA]" />
            <span>{c.title}</span>
          </h2>
          <p className="text-sm text-slate-200 max-w-2xl">{c.subtitle}</p>
        </div>

        <div className="flex items-center gap-2 shrink-0 bg-[#235446] p-1 rounded">
          <button
            type="button"
            onClick={() => setCurrency('RON')}
            className={`px-3 py-1 text-xs font-semibold rounded transition-colors ${
              currency === 'RON' ? 'bg-[#4F8F77] text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            RON
          </button>
          <button
            type="button"
            onClick={() => setCurrency('EUR')}
            className={`px-3 py-1 text-xs font-semibold rounded transition-colors ${
              currency === 'EUR' ? 'bg-[#4F8F77] text-white' : 'text-slate-300 hover:text-white'
            }`}
          >
            EUR
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 mb-3">
            {c.selectHint}
          </p>
          {items.map((item) => {
            const qty = quantities[item.id] || 0
            const active = qty > 0
            return (
              <div
                key={item.id}
                className={`flex items-center justify-between gap-4 p-3.5 rounded border transition-colors ${
                  active
                    ? 'border-[#2E6B5A] bg-[#F4F7F4]/60'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleItem(item.id)}
                  className="flex items-center gap-3 text-left flex-1"
                >
                  <span
                    className={`w-5 h-5 rounded flex items-center justify-center border shrink-0 ${
                      active
                        ? 'bg-[#2E6B5A] border-[#2E6B5A] text-white'
                        : 'border-slate-300 bg-white'
                    }`}
                  >
                    {active && <Check className="w-3.5 h-3.5" />}
                  </span>
                  <div>
                    <span className="block text-[11px] uppercase tracking-wider text-[#4F8F77] font-semibold">
                      {item.category[locale]}
                    </span>
                    <span className="block text-sm font-medium text-slate-900">
                      {item.name[locale]}
                    </span>
                  </div>
                </button>

                <div className="flex items-center gap-4 shrink-0">
                  <span className="text-sm font-semibold text-[#2E6B5A]">
                    {currency === 'RON'
                      ? item.priceLabel
                      : `${item.isRange ? 'from ' : '~'}€${item.unitPriceEur.toLocaleString()}`}
                  </span>
                  {active && (
                    <div className="flex items-center border border-slate-300 rounded bg-white">
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, -1)}
                        className="px-2.5 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        −
                      </button>
                      <span className="px-2.5 text-xs font-semibold">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.id, 1)}
                        className="px-2.5 py-1 text-sm font-semibold text-slate-700 hover:bg-slate-100"
                      >
                        +
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary Box */}
        <div className="bg-[#F4F7F4] rounded-md p-6 flex flex-col justify-between gap-6 h-fit border border-slate-200 lg:sticky lg:top-24">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#2E6B5A]">
              {c.estimatedTotal}
            </p>
            <div className="text-4xl font-bold text-[#2E6B5A]">
              {currency === 'RON' ? `${totalRon.toLocaleString()} lei` : `~€${totalEur.toLocaleString()}`}
            </div>
            <p className="text-xs text-slate-600">
              {currency === 'RON'
                ? `(echivalent ~€${totalEur.toLocaleString()})`
                : `(${totalRon.toLocaleString()} lei)`}{' '}
              • {count} {c.selectedCount}
            </p>
          </div>

          <div className="space-y-2.5">
            <Link
              href={localizedPath(locale, '/programari')}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-4 py-3 rounded-sm transition-colors"
            >
              <span>{c.requestPlan}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={CLINIC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
            >
              <Phone className="w-4 h-4" />
              <span>
                {c.callWhatsapp}: {CLINIC_CONTACT.phoneDisplay}
              </span>
            </a>
            <button
              type="button"
              onClick={() => setQuantities({})}
              className="w-full inline-flex items-center justify-center gap-1.5 text-xs text-slate-600 hover:text-slate-900 py-1.5"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>{c.reset}</span>
            </button>
          </div>

          <div className="flex items-start gap-2 text-[11px] text-slate-600 border-t border-slate-300 pt-4 leading-relaxed">
            <Info className="w-4 h-4 text-[#4F8F77] shrink-0 mt-0.5" />
            <p>{c.disclaimer}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
