'use client'

import React, { useEffect, useState } from 'react'
import { type Locale } from '@/lib/i18n'
import {
  TEAM_MEMBERS,
  ALL_SPECIALTIES,
  CLINIC_CONTACT,
  type SpecialtyId,
} from '@/data/clinic-content'
import {
  Calendar,
  Video,
  Building2,
  CheckCircle2,
  ShieldCheck,
  Phone,
  MessageCircle,
  ChevronDown,
} from 'lucide-react'

const COPY: Record<
  Locale,
  {
    badge: string
    title: string
    subtitle: string
    modeClinic: string
    modeVideo: string
    stepService: string
    stepDoctor: string
    stepSlot: string
    stepContact: string
    showOtherDoctors: (count: number) => string
    hideOtherDoctors: string
    notOfferedLabel: string
    noDoctorNotice: string
    customDateLabel: string
    nameLabel: string
    emailLabel: string
    phoneLabel: string
    notesLabel: string
    gdprLabel: string
    submitBtn: string
    submittingBtn: string
    successTitle: string
    successBody: string
    videoLinkNote: string
    resetBtn: string
    errorMsg: string
  }
> = {
  ro: {
    badge: 'PROGRAMĂRI & EVALUARE PRELIMINARĂ • CLINICA STOMATOLOGICĂ OPRAN',
    title: 'Solicită o programare sau o evaluare inițială',
    subtitle:
      'Alegeți consultația în clinică la București sau o evaluare preliminară la distanță. Recepția vă contactează pentru confirmarea intervalului.',
    modeClinic: 'Vizită în clinică (București)',
    modeVideo: 'Evaluare preliminară la distanță',
    stepService: '1. Serviciu / Specialitate',
    stepDoctor: '2. Medic dedicat',
    stepSlot: '3. Data și intervalul orar dorite',
    stepContact: '4. Date de contact',
    showOtherDoctors: (count) => `Vezi și ceilalți medici ai clinicii (+${count})`,
    hideOtherDoctors: 'Ascunde medicii din alte specialități',
    notOfferedLabel: 'Altă specialitate',
    noDoctorNotice:
      'Pentru această specialitate sau pentru confirmare imediată, ne puteți contacta și telefonic / WhatsApp la +40 721 842 904.',
    customDateLabel: 'Sau alege o altă dată:',
    nameLabel: 'Nume și prenume',
    emailLabel: 'Adresă e-mail',
    phoneLabel: 'Telefon / WhatsApp',
    notesLabel: 'Mențiuni opționale (ex. disponibilitate călătorie, întrebări)',
    gdprLabel:
      'Sunt de acord cu prelucrarea datelor în scopul programării (stocare UE/SEE conform GDPR).',
    submitBtn: 'Trimite solicitarea',
    submittingBtn: 'Se transmite...',
    successTitle: 'Solicitare înregistrată',
    successBody:
      'Echipa Clinicii Stomatologice Opran (+40 721 842 904, L–V 09:00–20:00) a primit solicitarea dvs. și vă va contacta pentru confirmarea finală a intervalului.',
    videoLinkNote:
      'Pentru evaluările preliminare la distanță, un membru al echipei vă contactează telefonic sau pe e-mail pentru coordonarea documentelor și a etapelor următoare.',
    resetBtn: 'Trimite o altă solicitare',
    errorMsg: 'Vă rugăm să completați toate câmpurile obligatorii și acordul GDPR.',
  },
  en: {
    badge: 'APPOINTMENTS & INITIAL EVALUATION • OPRAN DENTAL CLINIC',
    title: 'Request an Appointment or Initial Evaluation',
    subtitle:
      'Choose an in-clinic visit in Bucharest or a remote preliminary evaluation. Our reception team confirms every slot promptly.',
    modeClinic: 'In-Clinic Visit (Bucharest)',
    modeVideo: 'Remote Preliminary Evaluation',
    stepService: '1. Procedure / Specialty',
    stepDoctor: '2. Assigned Specialist',
    stepSlot: '3. Preferred Date & Time Slot',
    stepContact: '4. Contact Information',
    showOtherDoctors: (count) => `View other clinic doctors (+${count})`,
    hideOtherDoctors: 'Hide doctors from other specialties',
    notOfferedLabel: 'Other specialty',
    noDoctorNotice:
      'For immediate scheduling in this specialty, please call or WhatsApp reception at +40 721 842 904.',
    customDateLabel: 'Or pick another date:',
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    phoneLabel: 'Phone / WhatsApp',
    notesLabel: 'Optional notes (e.g., travel dates, questions)',
    gdprLabel:
      'I consent to GDPR-compliant data processing within the EU/EEA solely for scheduling my consultation.',
    submitBtn: 'Submit Request',
    submittingBtn: 'Sending...',
    successTitle: 'Request Recorded',
    successBody:
      'Opran Dental Clinic (+40 721 842 904, Mon–Fri 09:00–20:00) has received your request and will confirm the next steps shortly.',
    videoLinkNote:
      'For remote preliminary evaluations, our clinical coordination team will reach out by email or phone to review your information and guide the next steps.',
    resetBtn: 'Submit another request',
    errorMsg: 'Please complete all required contact fields and accept the GDPR consent.',
  },
  fr: {
    badge: 'RENDEZ-VOUS & ÉVALUATION INITIALE • CLINIQUE DENTAIRE OPRAN',
    title: 'Demander un rendez-vous ou une évaluation initiale',
    subtitle:
      'Choisissez une consultation à Bucarest ou une évaluation préliminaire à distance pour préparer votre séjour. Notre réception vous recontacte rapidement.',
    modeClinic: 'Visite à la clinique (Bucarest)',
    modeVideo: 'Évaluation préliminaire à distance',
    stepService: '1. Soin / Spécialité',
    stepDoctor: '2. Praticien référent',
    stepSlot: '3. Date et créneau souhaités',
    stepContact: '4. Coordonnées',
    showOtherDoctors: (count) => `Voir les autres praticiens de la clinique (+${count})`,
    hideOtherDoctors: 'Masquer les autres spécialités',
    notOfferedLabel: 'Autre spécialité',
    noDoctorNotice:
      'Pour une planification immédiate dans cette spécialité, contactez la réception au +40 721 842 904.',
    customDateLabel: 'Ou choisir une autre date :',
    nameLabel: 'Nom complet',
    emailLabel: 'Adresse e-mail',
    phoneLabel: 'Téléphone / WhatsApp',
    notesLabel: 'Remarques facultatives (ex. dates de séjour à Bucarest)',
    gdprLabel:
      'J’accepte le traitement conforme au RGPD (hébergement UE/EEE) pour l’organisation de mon rendez-vous.',
    submitBtn: 'Envoyer la demande',
    submittingBtn: 'Envoi en cours...',
    successTitle: 'Demande enregistrée',
    successBody:
      'La Clinique Dentaire Opran (+40 721 842 904, Lun–Ven 09h00–20h00) a bien reçu votre demande et vous recontactera pour confirmer les suites.',
    videoLinkNote:
      'Pour les évaluations préliminaires à distance, notre équipe vous contacte par e-mail ou téléphone afin de coordonner l’étude de votre dossier.',
    resetBtn: 'Envoyer une autre demande',
    errorMsg: 'Veuillez remplir tous les champs obligatoires et accepter le consentement RGPD.',
  },
}

const SLOTS = ['09:30', '11:00', '13:30', '15:00', '17:30']

const isDoctorForSpecialty = (m: (typeof TEAM_MEMBERS)[number], sid: SpecialtyId) =>
  m.serviceIds.includes(sid)

interface DateChip {
  iso: string
  label: string
}

export const BookingWidget: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = COPY[locale]
  const specialties = ALL_SPECIALTIES[locale]
  const [mode, setMode] = useState<'clinic' | 'video'>('clinic')
  const [serviceId, setServiceId] = useState<SpecialtyId>(specialties[0].id)
  const [doctor, setDoctor] = useState(() => {
    const first = TEAM_MEMBERS.find((m) => isDoctorForSpecialty(m, specialties[0].id))
    return first ? first.name : TEAM_MEMBERS[0].name
  })
  const [showAllDoctors, setShowAllDoctors] = useState(false)
  const [dateChips, setDateChips] = useState<DateChip[]>([])
  const [date, setDate] = useState('')
  const [slot, setSlot] = useState(SLOTS[1])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [gdpr, setGdpr] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [referenceCode, setReferenceCode] = useState('')

  // Generate next 7 weekdays client-side to guarantee SSR/client hydration match
  useEffect(() => {
    const chips: DateChip[] = []
    const fmt = new Intl.DateTimeFormat(locale === 'ro' ? 'ro-RO' : locale === 'fr' ? 'fr-FR' : 'en-GB', {
      weekday: 'short',
      day: 'numeric',
      month: 'short',
    })
    const cursor = new Date()
    cursor.setDate(cursor.getDate() + 1)
    while (chips.length < 7) {
      const day = cursor.getDay()
      if (day !== 0 && day !== 6) {
        chips.push({
          iso: cursor.toISOString().slice(0, 10),
          label: fmt.format(cursor),
        })
      }
      cursor.setDate(cursor.getDate() + 1)
    }
    setDateChips(chips)
    setDate((prev) => prev || chips[1]?.iso || chips[0].iso)
  }, [locale])

  // Read optional ?specialitate= query param client-side without affecting static prerendering
  useEffect(() => {
    try {
      const sp = new URLSearchParams(window.location.search).get('specialitate') as SpecialtyId | null
      if (sp && specialties.some((item) => item.id === sp)) {
        setServiceId(sp)
        const matchingDoctor = TEAM_MEMBERS.find((m) => isDoctorForSpecialty(m, sp))
        if (matchingDoctor) setDoctor(matchingDoctor.name)
      }
    } catch {
      // ignore in restricted environments
    }
  }, [specialties])

  const selectedService = specialties.find((s) => s.id === serviceId) ?? specialties[0]
  const matchingDoctors = TEAM_MEMBERS.filter((m) => isDoctorForSpecialty(m, serviceId))
  const otherDoctors = TEAM_MEMBERS.filter((m) => !isDoctorForSpecialty(m, serviceId))
  const visibleDoctors = showAllDoctors ? [...matchingDoctors, ...otherDoctors] : matchingDoctors

  const handleServiceChange = (nextId: SpecialtyId) => {
    setServiceId(nextId)
    const currentMember = TEAM_MEMBERS.find((m) => m.name === doctor)
    if (!currentMember || !isDoctorForSpecialty(currentMember, nextId)) {
      const firstAvailable = TEAM_MEMBERS.find((m) => isDoctorForSpecialty(m, nextId))
      setDoctor(firstAvailable ? firstAvailable.name : TEAM_MEMBERS[0].name)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    if (!doctor || !date || !name.trim() || !email.trim() || !phone.trim() || !gdpr) {
      setErrorMsg(c.errorMsg)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/booking-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          consultationType: mode,
          specialty: selectedService.title,
          doctor,
          preferredDate: date,
          preferredSlot: slot,
          patientName: name,
          email,
          phone,
          locale,
          notes,
          gdprConsent: gdpr,
        }),
      })
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || c.errorMsg)
      } else {
        setReferenceCode(data.referenceCode || 'OPR')
      }
    } catch {
      setErrorMsg(c.errorMsg)
    } finally {
      setSubmitting(false)
    }
  }

  if (referenceCode) {
    return (
      <div className="bg-white border border-stone-200/80 rounded-3xl p-8 sm:p-10 shadow-md text-center max-w-2xl mx-auto space-y-5">
        <CheckCircle2 className="w-12 h-12 text-[#1B4D3E] mx-auto" />
        <div className="space-y-1">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#182320]">
            {c.successTitle}
          </h2>
          <p className="text-xs font-mono font-semibold text-[#3D7A66]">Ref: {referenceCode}</p>
        </div>
        <div className="bg-[#F3F5F2] rounded-2xl p-5 text-sm text-stone-700 space-y-1 text-left">
          <p>
            <strong>{mode === 'video' ? c.modeVideo : c.modeClinic}</strong> — {selectedService.title}
          </p>
          <p>
            {doctor} • {date} • {slot} (EET)
          </p>
          {name && <p>{name}</p>}
        </div>
        {mode === 'video' && (
          <div className="bg-[#1B4D3E] text-white rounded-2xl p-4 text-xs space-y-1">
            <p className="text-[#DCECE4] font-medium leading-relaxed">{c.videoLinkNote}</p>
          </div>
        )}
        <p className="text-sm text-stone-600">{c.successBody}</p>
        <button
          type="button"
          onClick={() => {
            setReferenceCode('')
            setErrorMsg('')
          }}
          className="px-6 py-3 bg-[#1B4D3E] text-white text-sm font-semibold rounded-full hover:bg-[#133A2E] transition-colors"
        >
          {c.resetBtn}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-stone-200/80 rounded-3xl shadow-md overflow-hidden"
    >
      {/* Emerald Header */}
      <div className="bg-gradient-to-br from-[#1B4D3E] to-[#133A2E] text-white p-6 sm:p-8 space-y-3">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] bg-white/15 text-[#DCECE4] px-3 py-1 rounded-full">
          {c.badge}
        </span>
        <h2 className="font-display text-2xl sm:text-3xl font-semibold flex items-center gap-2.5">
          <Calendar className="w-6 h-6 text-[#C8B08E] shrink-0" />
          <span>{c.title}</span>
        </h2>
        <p className="text-sm text-stone-200 max-w-2xl leading-relaxed">{c.subtitle}</p>

        {/* Mode Toggle + Direct Reception Callout */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              onClick={() => setMode('clinic')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                mode === 'clinic'
                  ? 'bg-white text-[#133A2E] border-white shadow-xs'
                  : 'bg-transparent text-stone-200 border-white/30 hover:border-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{c.modeClinic}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-semibold border transition-colors cursor-pointer ${
                mode === 'video'
                  ? 'bg-white text-[#133A2E] border-white shadow-xs'
                  : 'bg-transparent text-stone-200 border-white/30 hover:border-white'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>{c.modeVideo}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <a
              href={CLINIC_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 bg-white/10 px-3.5 py-2 rounded-full text-white hover:bg-white/20 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#DCECE4]" />
              <span>{CLINIC_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CLINIC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-600 px-3.5 py-2 rounded-full text-white hover:bg-emerald-700 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 space-y-8">
        {/* Step 1: Specialty Pill Grid */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#1B4D3E]">
            {c.stepService}
          </label>
          <div className="flex flex-wrap gap-2">
            {specialties.map((s) => {
              const active = s.id === serviceId
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => handleServiceChange(s.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#1B4D3E] text-white border-[#1B4D3E] shadow-2xs'
                      : 'bg-[#FAF9F6] text-stone-700 border-stone-200 hover:border-[#3D7A66] hover:text-[#1B4D3E]'
                  }`}
                >
                  {s.title}
                </button>
              )
            })}
          </div>
        </div>

        {/* Step 2: Filtered Doctor Cards + Expandable Other Specialists */}
        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#1B4D3E]">
            {c.stepDoctor}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {visibleDoctors.map((m) => {
              const available = isDoctorForSpecialty(m, serviceId)
              const selected = doctor === m.name
              return (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setDoctor(m.name)}
                  className={`flex items-start gap-3 p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#F3F5F2] border-[#1B4D3E] ring-1 ring-[#1B4D3E] text-[#182320] shadow-2xs'
                      : available
                        ? 'bg-white border-stone-200 hover:border-[#3D7A66] text-[#182320]'
                        : 'bg-stone-50 border-stone-200 text-stone-500 hover:border-stone-300'
                  }`}
                >
                  {m.photo ? (
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="w-11 h-11 rounded-full object-cover object-[50%_15%] shrink-0 border border-stone-200"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#DCECE4] to-[#E8EFEA] text-[#1B4D3E] flex items-center justify-center text-xs font-display font-semibold shrink-0 border border-[#3D7A66]/20">
                      {m.initials}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate">{m.name}</div>
                    <div className="text-[11px] text-[#3D7A66] truncate">{m.role[locale]}</div>
                    {m.languages && (
                      <div className="text-[10px] text-stone-500 mt-0.5">{m.languages[locale]}</div>
                    )}
                    {!available && (
                      <div className="mt-1 inline-block text-[10px] font-medium px-2 py-0.5 rounded-full bg-stone-200/80 text-stone-600">
                        {c.notOfferedLabel}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>

          {otherDoctors.length > 0 && (
            <button
              type="button"
              onClick={() => setShowAllDoctors((v) => !v)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3D7A66] hover:text-[#1B4D3E] pt-1 cursor-pointer"
            >
              <span>
                {showAllDoctors ? c.hideOtherDoctors : c.showOtherDoctors(otherDoctors.length)}
              </span>
              <ChevronDown
                className={`w-3.5 h-3.5 transition-transform ${showAllDoctors ? 'rotate-180' : ''}`}
              />
            </button>
          )}

          {!doctor && (
            <div className="mt-2 p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              {c.noDoctorNotice}
            </div>
          )}
        </div>

        {/* Step 3 & 4: Date/Slot Chips + Contact Info */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-4">
            <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#1B4D3E]">
              {c.stepSlot}
            </label>

            {/* Quick Weekday Chips */}
            {dateChips.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {dateChips.map((chip) => {
                  const active = date === chip.iso
                  return (
                    <button
                      key={chip.iso}
                      type="button"
                      onClick={() => setDate(chip.iso)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                          : 'bg-[#FAF9F6] text-stone-700 border-stone-200 hover:border-[#3D7A66]'
                      }`}
                    >
                      {chip.label}
                    </button>
                  )
                })}
              </div>
            )}

            <div className="flex flex-wrap items-center gap-3">
              <span className="text-xs text-stone-500">{c.customDateLabel}</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="border border-stone-300 rounded-xl px-3 py-2 text-xs sm:text-sm bg-[#FAF9F6] focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
              />
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`px-3.5 py-2 rounded-full text-xs font-semibold border transition-colors cursor-pointer ${
                    slot === s
                      ? 'bg-[#1B4D3E] text-white border-[#1B4D3E]'
                      : 'bg-white text-stone-700 border-stone-200 hover:border-[#1B4D3E]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <label className="block text-xs font-semibold uppercase tracking-[0.16em] text-[#1B4D3E]">
              {c.stepContact}
            </label>
            <input
              type="text"
              required
              placeholder={c.nameLabel}
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-[#FAF9F6] focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
            />
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <input
                type="email"
                required
                placeholder={c.emailLabel}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-[#FAF9F6] focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
              />
              <input
                type="tel"
                required
                placeholder={c.phoneLabel}
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-[#FAF9F6] focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
              />
            </div>
            <textarea
              rows={2}
              placeholder={c.notesLabel}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full border border-stone-300 rounded-xl px-4 py-2.5 text-sm bg-[#FAF9F6] focus:bg-white focus:outline-none focus:border-[#1B4D3E]"
            />
          </div>
        </div>

        {/* GDPR & Submit */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-5 border-t border-stone-200/80">
          <div className="space-y-2 max-w-xl">
            <label className="flex items-start gap-2.5 text-xs text-stone-600 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={gdpr}
                onChange={(e) => setGdpr(e.target.checked)}
                className="mt-0.5 accent-[#1B4D3E] rounded"
              />
              <span className="flex items-start gap-1.5 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#3D7A66] shrink-0 mt-0.5" />
                <span>{c.gdprLabel}</span>
              </span>
            </label>
            {errorMsg && <p className="text-xs text-red-700 font-medium">{errorMsg}</p>}
          </div>
          <button
            type="submit"
            disabled={!doctor || submitting}
            className="px-7 py-3.5 bg-[#1B4D3E] hover:bg-[#133A2E] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-full transition-colors shrink-0 shadow-sm cursor-pointer"
          >
            {submitting ? c.submittingBtn : c.submitBtn}
          </button>
        </div>
      </div>
    </form>
  )
}
