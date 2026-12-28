'use client'

import React, { useEffect, useState } from 'react'
import { type Locale } from '@/lib/i18n'
import {
  TEAM_MEMBERS,
  ALL_SPECIALTIES,
  CLINIC_CONTACT,
  type SpecialtyId,
} from '@/data/clinic-content'
import { Calendar, Video, Building2, CheckCircle2, ShieldCheck, Phone, MessageCircle } from 'lucide-react'
import { isGtmLoaded, pushDataLayer } from '@/lib/gtm'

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
    notOfferedLabel: string
    noDoctorNotice: string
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
    stepDoctor: '2. Medic',
    stepSlot: '3. Data și intervalul orar dorite',
    stepContact: '4. Date de contact',
    notOfferedLabel: 'Altă specialitate',
    noDoctorNotice:
      'Pentru această specialitate sau pentru confirmare imediată, ne puteți contacta și telefonic / WhatsApp la +40 721 842 904.',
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
    stepDoctor: '2. Doctor',
    stepSlot: '3. Preferred Date & Time Slot',
    stepContact: '4. Contact Information',
    notOfferedLabel: 'Other specialty',
    noDoctorNotice:
      'For immediate scheduling in this specialty, please call or WhatsApp reception at +40 721 842 904.',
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
    stepDoctor: '2. Praticien',
    stepSlot: '3. Date et créneau souhaités',
    stepContact: '4. Coordonnées',
    notOfferedLabel: 'Autre spécialité',
    noDoctorNotice:
      'Pour une planification immédiate dans cette spécialité, contactez la réception au +40 721 842 904.',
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

export const BookingWidget: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = COPY[locale]
  const specialties = ALL_SPECIALTIES[locale]
  const [mode, setMode] = useState<'clinic' | 'video'>('clinic')
  const [serviceId, setServiceId] = useState<SpecialtyId>(specialties[0].id)
  const [doctor, setDoctor] = useState(() => {
    const first = TEAM_MEMBERS.find((m) => isDoctorForSpecialty(m, specialties[0].id))
    return first ? first.name : TEAM_MEMBERS[0].name
  })
  const [date, setDate] = useState(() => {
    const d = new Date()
    d.setDate(d.getDate() + 3)
    return d.toISOString().slice(0, 10)
  })
  const [slot, setSlot] = useState(SLOTS[1])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [gdpr, setGdpr] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [referenceCode, setReferenceCode] = useState('')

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
    if (!doctor || !name.trim() || !email.trim() || !phone.trim() || !gdpr) {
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
        if (isGtmLoaded()) {
          pushDataLayer({
            event: 'programare_trimisa',
            form_name: mode === 'video' ? 'evaluare_initiala' : 'programare',
            page_language: locale,
          })
        }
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
      <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm text-center max-w-2xl mx-auto space-y-5">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <div className="space-y-1">
          <h3 className="text-2xl font-semibold text-[#2E6B5A]">{c.successTitle}</h3>
          <p className="text-xs font-mono font-semibold text-[#4F8F77]">Ref: {referenceCode}</p>
        </div>
        <div className="bg-[#F4F7F4] rounded p-4 text-sm text-slate-700 space-y-1 text-left">
          <p>
            <strong>{mode === 'video' ? c.modeVideo : c.modeClinic}</strong> — {selectedService.title}
          </p>
          <p>
            {doctor} • {date} • {slot} (EET)
          </p>
          {name && <p>{name}</p>}
        </div>
        {mode === 'video' && (
          <div className="bg-[#2E6B5A] text-white rounded p-4 text-xs space-y-1">
            <p className="text-[#CBE5DA] font-medium leading-relaxed">{c.videoLinkNote}</p>
          </div>
        )}
        <p className="text-sm text-slate-600">{c.successBody}</p>
        <button
          type="button"
          onClick={() => {
            setReferenceCode('')
            setErrorMsg('')
            setGdpr(false)
          }}
          className="px-5 py-2.5 bg-[#2E6B5A] text-white text-sm font-semibold rounded-sm hover:bg-[#235446]"
        >
          {c.resetBtn}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-md shadow-sm overflow-hidden"
    >
      <div className="bg-[#2E6B5A] text-white p-6 sm:p-8 space-y-2">
        <span className="inline-block text-[10px] font-semibold uppercase tracking-[0.18em] bg-[#4F8F77]/40 text-[#CBE5DA] px-2.5 py-1 rounded">
          {c.badge}
        </span>
        <h2 className="text-2xl font-semibold flex items-center gap-2.5">
          <Calendar className="w-6 h-6 text-[#CBE5DA]" />
          <span>{c.title}</span>
        </h2>
        <p className="text-sm text-slate-200 max-w-2xl">{c.subtitle}</p>

        {/* Mode Toggle + Direct Reception Callout */}
        <div className="pt-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => setMode('video')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-colors ${
                mode === 'video'
                  ? 'bg-white text-[#2E6B5A] border-white'
                  : 'bg-transparent text-slate-200 border-white/30 hover:border-white'
              }`}
            >
              <Video className="w-4 h-4" />
              <span>{c.modeVideo}</span>
            </button>
            <button
              type="button"
              onClick={() => setMode('clinic')}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-sm text-xs sm:text-sm font-semibold border transition-colors ${
                mode === 'clinic'
                  ? 'bg-white text-[#2E6B5A] border-white'
                  : 'bg-transparent text-slate-200 border-white/30 hover:border-white'
              }`}
            >
              <Building2 className="w-4 h-4" />
              <span>{c.modeClinic}</span>
            </button>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <a
              href={CLINIC_CONTACT.phoneHref}
              className="inline-flex items-center gap-1.5 bg-[#235446] px-3 py-2 rounded-sm text-white hover:bg-black/40"
            >
              <Phone className="w-3.5 h-3.5 text-[#CBE5DA]" />
              <span>{CLINIC_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CLINIC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 bg-emerald-700 px-3 py-2 rounded-sm text-white hover:bg-emerald-800"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      <div className="p-6 sm:p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="md:col-span-2 space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2E6B5A]">
            {c.stepService}
          </label>
          <select
            value={serviceId}
            onChange={(e) => handleServiceChange(e.target.value as SpecialtyId)}
            className="w-full border border-slate-300 rounded px-3 py-2.5 text-sm bg-white"
          >
            {specialties.map((s) => (
              <option key={s.id} value={s.id}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2E6B5A]">
            {c.stepDoctor}
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {TEAM_MEMBERS.map((m) => {
              const available = isDoctorForSpecialty(m, serviceId)
              const selected = doctor === m.name
              return (
                <button
                  key={m.name}
                  type="button"
                  onClick={() => setDoctor(m.name)}
                  className={`flex items-start gap-3 p-3 rounded border text-left transition-all cursor-pointer ${
                    selected
                      ? 'bg-[#F4F7F4] border-[#2E6B5A] ring-1 ring-[#2E6B5A] text-slate-900'
                      : available
                        ? 'bg-white border-slate-200 hover:border-[#4F8F77] text-slate-800'
                        : 'bg-slate-50/70 border-slate-200 text-slate-500 hover:border-slate-300'
                  }`}
                >
                  {m.photo ? (
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="w-10 h-10 rounded-full object-cover object-top shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center text-xs font-semibold shrink-0">
                      {m.initials}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate">{m.name}</div>
                    <div className="text-[11px] opacity-80 truncate">{m.role[locale]}</div>
                    {m.languages && (
                      <div className="text-[10px] opacity-70 mt-0.5">{m.languages[locale]}</div>
                    )}
                    {!available && (
                      <div className="mt-1 inline-block text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-200 text-slate-600">
                        {c.notOfferedLabel}
                      </div>
                    )}
                  </div>
                </button>
              )
            })}
          </div>
          {!doctor && (
            <div className="mt-2 p-3 rounded bg-amber-50 border border-amber-200 text-amber-900 text-xs">
              {c.noDoctorNotice}
            </div>
          )}
        </div>

        <div className="space-y-2">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2E6B5A]">
            {c.stepSlot}
          </label>
          <div className="flex flex-col sm:flex-row gap-3">
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="border border-slate-300 rounded px-3 py-2 text-sm bg-white"
            />
            <div className="flex flex-wrap gap-1.5">
              {SLOTS.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSlot(s)}
                  className={`px-3 py-2 rounded text-xs font-semibold border ${
                    slot === s
                      ? 'bg-[#2E6B5A] text-white border-[#2E6B5A]'
                      : 'bg-white text-slate-700 border-slate-300 hover:border-[#2E6B5A]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <label className="block text-xs font-semibold uppercase tracking-wider text-[#2E6B5A]">
            {c.stepContact}
          </label>
          <input
            type="text"
            required
            placeholder={c.nameLabel}
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="email"
              required
              placeholder={c.emailLabel}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
            />
            <input
              type="tel"
              required
              placeholder={c.phoneLabel}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
            />
          </div>
          <textarea
            rows={2}
            placeholder={c.notesLabel}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm"
          />
        </div>

        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <div className="space-y-2 max-w-xl">
            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer">
              <input
                type="checkbox"
                required
                checked={gdpr}
                onChange={(e) => setGdpr(e.target.checked)}
                className="mt-0.5"
              />
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-[#4F8F77] shrink-0" />
                {c.gdprLabel}
              </span>
            </label>
            {errorMsg && <p className="text-xs text-red-700 font-medium">{errorMsg}</p>}
          </div>
          <button
            type="submit"
            disabled={!doctor || submitting}
            className="px-6 py-3 bg-[#2E6B5A] hover:bg-[#235446] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-sm transition-colors shrink-0"
          >
            {submitting ? c.submittingBtn : c.submitBtn}
          </button>
        </div>
      </div>
    </form>
  )
}
