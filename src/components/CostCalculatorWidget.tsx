'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import { TARIFF_CATALOG, CLINIC_CONTACT } from '@/data/clinic-content'
import {
  Calculator,
  Check,
  RotateCcw,
  ArrowRight,
  Info,
  Phone,
  Sparkles,
  CheckCircle2,
  ShieldCheck,
} from 'lucide-react'

interface NeedScenario {
  id: string
  title: Record<Locale, string>
  description: Record<Locale, string>
  presetQuantities: Record<string, number>
}

const NEED_SCENARIOS: NeedScenario[] = [
  {
    id: 'missing-tooth',
    title: {
      ro: 'Îmi lipsește un dinte',
      en: 'I am missing a tooth',
      fr: 'Il me manque une dent',
    },
    description: {
      ro: 'Consultație + implant dentar + coroană din zirconiu pe implant (orientativ).',
      en: 'Consultation + dental implant + zirconia crown on implant (indicative).',
      fr: 'Consultation + implant dentaire + couronne zircone sur implant (indicatif).',
    },
    presetQuantities: {
      consultatie: 1,
      'implant-anyridge': 1,
      'coroana-zirconiu-implant': 1,
    },
  },
  {
    id: 'smile-aesthetics',
    title: {
      ro: 'Vreau să îmi îmbunătățesc aspectul zâmbetului',
      en: 'I want to enhance my smile aesthetics',
      fr: 'Je souhaite embellir mon sourire',
    },
    description: {
      ro: 'Igienizare profesională + albire profesională în cabinet + 4 fațete ceramice.',
      en: 'Professional hygiene + in-office whitening + 4 ceramic veneers.',
      fr: 'Prophylaxie + éclaircissement professionnel + 4 facettes céramiques.',
    },
    presetQuantities: {
      profilaxie: 1,
      'albire-zoom': 1,
      'fateta-emax': 4,
    },
  },
  {
    id: 'full-rehab',
    title: {
      ro: 'Doresc o reabilitare dentară completă (All-on-4 / All-on-6)',
      en: 'I need a full-arch restoration (All-on-4 / All-on-6)',
      fr: 'Je souhaite une réhabilitation complète (All-on-4 / All-on-6)',
    },
    description: {
      ro: 'Consultație + lucrare protetică fixă pe 4 sau 6 implanturi (infrastructură Titan & zirconiu).',
      en: 'Consultation + full-arch fixed bridge on 4 or 6 implants (Titanium bar & zirconia).',
      fr: 'Consultation + bridge fixe complet sur 4 ou 6 implants (armature Titane & zircone).',
    },
    presetQuantities: {
      consultatie: 1,
      'allon4-titan-zirconiu': 1,
    },
  },
  {
    id: 'straighten-teeth',
    title: {
      ro: 'Vreau să îmi îndrept dinții (alignere)',
      en: 'I want to straighten my teeth (aligners)',
      fr: 'Je souhaite aligner mes dents (aligneurs)',
    },
    description: {
      ro: 'Consultație + tratament ortodontic discret cu alignere transparente.',
      en: 'Consultation + discreet clear aligner orthodontic treatment.',
      fr: 'Consultation + traitement orthodontique par aligneurs transparents.',
    },
    presetQuantities: {
      consultatie: 1,
      'orto-spark': 1,
    },
  },
  {
    id: 'root-canal',
    title: {
      ro: 'Am nevoie de tratament de canal / protejarea unui dinte',
      en: 'I need root canal care / crown protection',
      fr: 'J’ai besoin d’un traitement canalaire / couronne',
    },
    description: {
      ro: 'Tratament endodontic 2–3 canale + coroană full zirconiu de protecție.',
      en: '2–3 canal endodontic treatment + protective full zirconia crown.',
      fr: 'Traitement endodontique 2–3 canaux + couronne tout-zircone protectrice.',
    },
    presetQuantities: {
      'endo-23': 1,
      'coroana-zirconiu': 1,
    },
  },
  {
    id: 'hygiene-checkup',
    title: {
      ro: 'Control periodic și igienizare profesională',
      en: 'Routine checkup & professional hygiene',
      fr: 'Bilan périodique et détartrage complet',
    },
    description: {
      ro: 'Consultație stomatologică + pachet complet de profilaxie.',
      en: 'Dental consultation + comprehensive prophylaxis cleaning.',
      fr: 'Consultation dentaire + séance complète de prophylaxie.',
    },
    presetQuantities: {
      consultatie: 1,
      profilaxie: 1,
    },
  },
]

const COPY: Record<
  Locale,
  {
    badge: string
    title: string
    subtitle: string
    tabByNeed: string
    tabByProcedure: string
    needHint: string
    selectHint: string
    estimatedTotal: string
    reset: string
    requestPlan: string
    bookInstead: string
    callWhatsapp: string
    disclaimer: string
    selectedCount: string
    formTitle: string
    nameLabel: string
    emailLabel: string
    phoneLabel: string
    notesLabel: string
    gdprLabel: string
    submitBtn: string
    submittingBtn: string
    successTitle: string
    successBody: string
    errorMsg: string
  }
> = {
  ro: {
    badge: 'CALCULATOR ORIENTATIV • TARIFE 2026 CLINICA STOMATOLOGICĂ OPRAN',
    title: 'Calculator orientativ de costuri',
    subtitle:
      'Alegeți pornind de la nevoia dvs. sau selectați procedurile individuale pentru o estimare orientativă în lei și euro. Estimarea nu înlocuiește consultația medicală.',
    tabByNeed: 'Pornind de la nevoia mea',
    tabByProcedure: 'Selectare pe proceduri',
    needHint: 'Selectați situația care descrie cel mai bine nevoia dvs., apoi ajustați cantitățile dacă doriți:',
    selectHint: 'Selectați procedurile și cantitățile:',
    estimatedTotal: 'Estimare orientativă totală',
    reset: 'Resetează',
    requestPlan: 'Solicită evaluare personalizată',
    bookInstead: 'Mergi la programare',
    callWhatsapp: 'Sună / WhatsApp',
    disclaimer:
      'Notă medicală și financiară: Estimarea este strict orientativă (valori „de la” în cazul lucrărilor complexe), nu înlocuiește consultația clinică și nu constituie o ofertă medicală sau financiară angajantă.',
    selectedCount: 'proceduri selectate',
    formTitle: 'Primește o evaluare personalizată de la recepție',
    nameLabel: 'Nume și prenume',
    emailLabel: 'Adresă e-mail',
    phoneLabel: 'Telefon / WhatsApp',
    notesLabel: 'Detalii opționale (ex. preferință limbă / interval)',
    gdprLabel: 'Sunt de acord cu prelucrarea datelor exclusiv pentru transmiterea estimării (GDPR).',
    submitBtn: 'Trimite solicitarea de evaluare',
    submittingBtn: 'Se transmite...',
    successTitle: 'Solicitare înregistrată',
    successBody:
      'Recepția Clinicii Stomatologice Opran a preluat estimarea dvs. orientativă și vă va contacta pentru programarea consultației sau evaluarea preliminară.',
    errorMsg: 'Vă rugăm să selectați cel puțin o procedură și să completați câmpurile obligatorii.',
  },
  en: {
    badge: 'INDICATIVE ESTIMATOR • 2026 OPRAN FEES',
    title: 'Interactive Treatment Cost Estimator',
    subtitle:
      'Start from your dental goal or pick individual procedures for a transparent RON/EUR estimate. Estimates are strictly indicative and never replace a consultation.',
    tabByNeed: 'Start from my dental need',
    tabByProcedure: 'Pick by procedure',
    needHint: 'Choose the scenario closest to your goal, then adjust procedures or quantities below:',
    selectHint: 'Select procedures and quantities:',
    estimatedTotal: 'Indicative Estimated Total',
    reset: 'Reset',
    requestPlan: 'Request Personalized Evaluation',
    bookInstead: 'Go to Booking',
    callWhatsapp: 'Call / WhatsApp',
    disclaimer:
      'Medical & Financial Notice: Estimates are strictly indicative ("starting from" for complex rehabilitations), do not replace a clinical examination, and are non-binding.',
    selectedCount: 'procedures selected',
    formTitle: 'Send this estimate for a personalized review',
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    phoneLabel: 'Phone / WhatsApp',
    notesLabel: 'Optional notes (e.g., travel window)',
    gdprLabel: 'I consent to GDPR processing solely to receive my personalized treatment estimate.',
    submitBtn: 'Send Estimate Request',
    submittingBtn: 'Sending...',
    successTitle: 'Estimate Request Recorded',
    successBody:
      'Opran Dental Clinic reception has received your indicative estimate and will follow up to schedule an examination or preliminary video call.',
    errorMsg: 'Please select at least one procedure and complete all required fields.',
  },
  fr: {
    badge: 'SIMULATEUR INDICATIF • TARIFS 2026 CLINIQUE DENTAIRE OPRAN',
    title: 'Simulateur indicatif de coût',
    subtitle:
      'Partez de votre besoin dentaire ou sélectionnez des actes précis pour obtenir une estimation en RON et EUR. Cette estimation reste indicative et ne remplace pas la consultation.',
    tabByNeed: 'Partir de mon besoin',
    tabByProcedure: 'Choisir par acte',
    needHint: 'Sélectionnez le cas correspondant le mieux à votre besoin, puis ajustez les quantités si souhaité :',
    selectHint: 'Sélectionnez les actes et quantités :',
    estimatedTotal: 'Estimation indicative totale',
    reset: 'Réinitialiser',
    requestPlan: 'Demander une évaluation personnalisée',
    bookInstead: 'Prendre rendez-vous',
    callWhatsapp: 'Appeler / WhatsApp',
    disclaimer:
      'Mention médicale et financière : Cette estimation est strictement indicative (« à partir de » pour les réhabilitations complexes), ne remplace pas l’examen clinique et ne constitue pas un devis contractuel.',
    selectedCount: 'actes sélectionnés',
    formTitle: 'Transmettre cette simulation pour avis personnalisé',
    nameLabel: 'Nom complet',
    emailLabel: 'Adresse e-mail',
    phoneLabel: 'Téléphone / WhatsApp',
    notesLabel: 'Précisions facultatives (ex. dates souhaitées)',
    gdprLabel: 'J’accepte le traitement conforme au RGPD uniquement pour recevoir cette évaluation.',
    submitBtn: 'Envoyer la demande d’évaluation',
    submittingBtn: 'Envoi en cours...',
    successTitle: 'Demande enregistrée',
    successBody:
      'La réception de la Clinique Dentaire Opran a bien enregistré votre simulation et vous contactera pour organiser votre consultation.',
    errorMsg: 'Veuillez sélectionner au moins un acte et remplir les champs obligatoires.',
  },
}

export const CostCalculatorWidget: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = COPY[locale]
  const items = TARIFF_CATALOG.filter((t) => t.calculatorEnabled)
  const [mode, setMode] = useState<'by_need' | 'by_procedure'>('by_need')
  const [selectedNeedId, setSelectedNeedId] = useState<string>('')
  const [quantities, setQuantities] = useState<Record<string, number>>({})
  const [currency, setCurrency] = useState<'EUR' | 'RON'>(locale === 'ro' ? 'RON' : 'EUR')

  const [showRequestForm, setShowRequestForm] = useState(false)
  const [patientName, setPatientName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [gdprConsent, setGdprConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [referenceCode, setReferenceCode] = useState('')

  const selectScenario = (scenario: NeedScenario) => {
    setSelectedNeedId(scenario.id)
    setQuantities({ ...scenario.presetQuantities })
    setReferenceCode('')
    setErrorMsg('')
  }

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

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    const chosen = items
      .filter((it) => (quantities[it.id] || 0) > 0)
      .map((it) => ({
        id: it.id,
        name: it.name[locale],
        qty: quantities[it.id],
        unitRon: it.unitPriceRon,
      }))

    if (chosen.length === 0 || !patientName.trim() || !email.trim() || !phone.trim() || !gdprConsent) {
      setErrorMsg(c.errorMsg)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/quote-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode,
          selectedNeed: selectedNeedId,
          items: chosen,
          estimatedTotalRon: totalRon,
          estimatedTotalEur: totalEur,
          patientName,
          email,
          phone,
          locale,
          notes,
          gdprConsent,
        }),
      })
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || c.errorMsg)
      } else {
        setReferenceCode(data.referenceCode || 'EST')
        setShowRequestForm(false)
      }
    } catch {
      setErrorMsg(c.errorMsg)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden">
      <div className="bg-[#2E6B5A] text-white p-6 sm:p-8 flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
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

          <div className="flex items-center gap-2 shrink-0 bg-[#235446] p-1 rounded self-start sm:self-center">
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

        {/* Mode Tabs: By Patient Need vs By Procedure */}
        <div className="flex flex-wrap gap-2 pt-2 border-t border-white/15">
          <button
            type="button"
            onClick={() => setMode('by_need')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-colors ${
              mode === 'by_need'
                ? 'bg-white text-[#2E6B5A] border-white'
                : 'bg-transparent text-slate-200 border-white/30 hover:border-white'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>{c.tabByNeed}</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('by_procedure')}
            className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-colors ${
              mode === 'by_procedure'
                ? 'bg-white text-[#2E6B5A] border-white'
                : 'bg-transparent text-slate-200 border-white/30 hover:border-white'
            }`}
          >
            <Calculator className="w-4 h-4" />
            <span>{c.tabByProcedure}</span>
          </button>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {mode === 'by_need' && (
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {c.needHint}
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {NEED_SCENARIOS.map((sc) => {
                  const isActive = selectedNeedId === sc.id
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => selectScenario(sc)}
                      className={`p-4 rounded-md border text-left transition-all ${
                        isActive
                          ? 'border-[#2E6B5A] bg-[#F4F7F4] ring-1 ring-[#2E6B5A]'
                          : 'border-slate-200 hover:border-[#4F8F77] bg-white'
                      }`}
                    >
                      <p className="text-sm font-semibold text-[#2E6B5A]">{sc.title[locale]}</p>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        {sc.description[locale]}
                      </p>
                    </button>
                  )
                })}
              </div>
            </div>
          )}

          <div className="space-y-2.5">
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
        </div>

        {/* Summary Box + Request Form */}
        <div className="bg-[#F4F7F4] rounded-md p-6 flex flex-col justify-between gap-5 h-fit border border-slate-200 lg:sticky lg:top-24">
          <div className="space-y-3">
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

          {referenceCode ? (
            <div className="p-4 rounded bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 space-y-1.5">
              <p className="font-semibold flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                <span>
                  {c.successTitle} ({referenceCode})
                </span>
              </p>
              <p>{c.successBody}</p>
            </div>
          ) : showRequestForm ? (
            <form onSubmit={handleQuoteSubmit} className="space-y-2.5 border-t border-slate-300 pt-4">
              <p className="text-xs font-semibold text-[#2E6B5A]">{c.formTitle}</p>
              <input
                type="text"
                required
                placeholder={c.nameLabel}
                value={patientName}
                onChange={(e) => setPatientName(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs bg-white"
              />
              <input
                type="email"
                required
                placeholder={c.emailLabel}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs bg-white"
              />
              <input
                type="tel"
                required
                placeholder={c.phoneLabel}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs bg-white"
              />
              <textarea
                rows={2}
                placeholder={c.notesLabel}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                className="w-full border border-slate-300 rounded px-3 py-2 text-xs bg-white"
              />
              <label className="flex items-start gap-2 text-[11px] text-slate-600 cursor-pointer">
                <input
                  type="checkbox"
                  required
                  checked={gdprConsent}
                  onChange={(e) => setGdprConsent(e.target.checked)}
                  className="mt-0.5"
                />
                <span className="flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#4F8F77] shrink-0" />
                  {c.gdprLabel}
                </span>
              </label>
              {errorMsg && <p className="text-[11px] text-red-700 font-medium">{errorMsg}</p>}
              <button
                type="submit"
                disabled={submitting || count === 0}
                className="w-full bg-[#2E6B5A] hover:bg-[#235446] disabled:opacity-50 text-white text-xs font-semibold px-4 py-2.5 rounded-sm transition-colors"
              >
                {submitting ? c.submittingBtn : c.submitBtn}
              </button>
            </form>
          ) : null}

          <div className="space-y-2.5">
            {!showRequestForm && !referenceCode && (
              <button
                type="button"
                onClick={() => {
                  if (count === 0) {
                    setErrorMsg(c.errorMsg)
                  } else {
                    setErrorMsg('')
                    setShowRequestForm(true)
                  }
                }}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-4 py-3 rounded-sm transition-colors"
              >
                <span>{c.requestPlan}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
            {!showRequestForm && errorMsg && (
              <p className="text-[11px] text-red-700 font-medium">{errorMsg}</p>
            )}

            <Link
              href={localizedPath(locale, '/programari')}
              className="w-full inline-flex items-center justify-center gap-2 border border-[#2E6B5A] text-[#2E6B5A] hover:bg-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
            >
              <span>{c.bookInstead}</span>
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
              onClick={() => {
                setQuantities({})
                setSelectedNeedId('')
                setReferenceCode('')
                setErrorMsg('')
                setShowRequestForm(false)
                setGdprConsent(false)
              }}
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
