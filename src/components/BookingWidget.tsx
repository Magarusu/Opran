'use client'

import React, { useState } from 'react'
import { type Locale } from '@/lib/i18n'
import {
  TEAM_MEMBERS,
  ALL_SPECIALTIES,
  CLINIC_CONTACT,
  type SpecialtyId,
} from '@/data/clinic-content'
import { Calendar, Video, Building2, CheckCircle2, ShieldCheck, Phone, MessageCircle } from 'lucide-react'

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
    noCvLabel: string
    noDoctorNotice: string
    nameLabel: string
    emailLabel: string
    phoneLabel: string
    gdprLabel: string
    submitBtn: string
    successTitle: string
    successBody: string
    videoLinkNote: string
    resetBtn: string
  }
> = {
  ro: {
    badge: 'DEMO INTERACTIV ETAPA II • PROGRAMĂRI & CONSULTAȚII VIDEO GDPR',
    title: 'Programare Online & Consultație Video',
    subtitle:
      'Selectați tipul consultației, specialitatea, medicul și intervalul dorit. Pentru pacienții din străinătate, sistemul generează automat o cameră video securizată.',
    modeClinic: 'Vizită în clinică (București)',
    modeVideo: 'Consultație Video Online (GDPR)',
    stepService: '1. Serviciu / Specialitate',
    stepDoctor: '2. Medic',
    stepSlot: '3. Data și intervalul orar',
    stepContact: '4. Date de contact',
    notOfferedLabel: 'Nu oferă acest serviciu',
    noCvLabel: 'CV / detalii în așteptare',
    noDoctorNotice:
      'Pentru această specialitate, medicii sunt în curs de actualizare a profilului. Vă rugăm să apelați sau să scrieți pe WhatsApp la +40 721 842 904.',
    nameLabel: 'Nume și prenume',
    emailLabel: 'Adresă e-mail',
    phoneLabel: 'Telefon / WhatsApp',
    gdprLabel:
      'Sunt de acord cu prelucrarea datelor în scopul programării (stocare UE/SEE conform GDPR).',
    submitBtn: 'Confirmă solicitarea demo',
    successTitle: 'Solicitare înregistrată (Mod Demo)',
    successBody:
      'În versiunea de producție, pacientul primește confirmare automată prin e-mail în limba selectată, iar recepția gestionează programarea din panoul CMS.',
    videoLinkNote: 'Link securizat generat automat pentru consultația video:',
    resetBtn: 'Creează o altă programare demo',
  },
  en: {
    badge: 'STAGE II INTERACTIVE DEMO • ONLINE BOOKING & GDPR VIDEO CONSULTATION',
    title: 'Online Booking & Virtual Consultation',
    subtitle:
      'Choose an in-clinic visit in Bucharest or a secure encrypted video evaluation for international patients.',
    modeClinic: 'In-Clinic Visit (Bucharest)',
    modeVideo: 'Virtual Video Consultation',
    stepService: '1. Procedure / Specialty',
    stepDoctor: '2. Doctor',
    stepSlot: '3. Date & Time Slot',
    stepContact: '4. Contact Information',
    notOfferedLabel: 'Service not offered',
    noCvLabel: 'CV / profile pending',
    noDoctorNotice:
      'Doctor profiles for this specialty are currently being updated. Please call or WhatsApp reception at +40 721 842 904.',
    nameLabel: 'Full Name',
    emailLabel: 'Email Address',
    phoneLabel: 'Phone / WhatsApp',
    gdprLabel:
      'I consent to GDPR-compliant data processing within the EU/EEA solely for scheduling my consultation.',
    submitBtn: 'Confirm Demo Request',
    successTitle: 'Request Recorded (Demo Mode)',
    successBody:
      'In production, automated multilingual email confirmation is sent and clinic staff manage slots directly in Payload CMS.',
    videoLinkNote: 'Auto-generated encrypted video room link:',
    resetBtn: 'Create another demo booking',
  },
  fr: {
    badge: 'DÉMO INTERACTIVE ÉTAPE II • PRISE DE RDV & TÉLÉCONSULTATION RGPD',
    title: 'Rendez-vous en ligne & Téléconsultation',
    subtitle:
      'Choisissez une visite à Bucarest ou une téléconsultation vidéo sécurisée pour préparer votre séjour dentaire depuis la France ou l’étranger.',
    modeClinic: 'Visite à la clinique (Bucarest)',
    modeVideo: 'Téléconsultation Vidéo Sécurisée',
    stepService: '1. Soin / Spécialité',
    stepDoctor: '2. Praticien',
    stepSlot: '3. Date et créneau horaire',
    stepContact: '4. Coordonnées',
    notOfferedLabel: 'Acte non proposé',
    noCvLabel: 'Profil / CV en attente',
    noDoctorNotice:
      'Les profils médicaux pour cette spécialité sont en cours de mise à jour. Veuillez contacter la réception au +40 721 842 904.',
    nameLabel: 'Nom complet',
    emailLabel: 'Adresse e-mail',
    phoneLabel: 'Téléphone / WhatsApp',
    gdprLabel:
      'J’accepte le traitement conforme au RGPD (hébergement UE/EEE) pour l’organisation de mon rendez-vous.',
    submitBtn: 'Confirmer la demande démo',
    successTitle: 'Demande enregistrée (Mode Démo)',
    successBody:
      'En production, une confirmation automatique multilingue est envoyée et la réception gère les créneaux depuis Payload CMS.',
    videoLinkNote: 'Lien vidéo chiffré généré automatiquement :',
    resetBtn: 'Effectuer une autre simulation',
  },
}

const SLOTS = ['09:30', '11:00', '13:30', '15:00', '17:30']

const isDoctorAvailable = (m: (typeof TEAM_MEMBERS)[number], sid: SpecialtyId) =>
  m.hasCv && m.serviceIds.includes(sid)

export const BookingWidget: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = COPY[locale]
  const specialties = ALL_SPECIALTIES[locale]
  const [mode, setMode] = useState<'clinic' | 'video'>('video')
  const [serviceId, setServiceId] = useState<SpecialtyId>(specialties[0].id)
  const [doctor, setDoctor] = useState(() => {
    const first = TEAM_MEMBERS.find((m) => isDoctorAvailable(m, specialties[0].id))
    return first ? first.name : ''
  })
  const [date, setDate] = useState('2026-12-03')
  const [slot, setSlot] = useState(SLOTS[1])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [gdpr, setGdpr] = useState(true)
  const [submitted, setSubmitted] = useState(false)

  const selectedService = specialties.find((s) => s.id === serviceId) ?? specialties[0]

  const handleServiceChange = (nextId: SpecialtyId) => {
    setServiceId(nextId)
    const currentMember = TEAM_MEMBERS.find((m) => m.name === doctor)
    if (!currentMember || !isDoctorAvailable(currentMember, nextId)) {
      const firstAvailable = TEAM_MEMBERS.find((m) => isDoctorAvailable(m, nextId))
      setDoctor(firstAvailable ? firstAvailable.name : '')
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!doctor) return
    setSubmitted(true)
  }

  if (submitted) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-8 shadow-sm text-center max-w-2xl mx-auto space-y-5">
        <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
        <h3 className="text-2xl font-semibold text-[#2E6B5A]">{c.successTitle}</h3>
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
            <p className="text-[#CBE5DA] font-semibold">{c.videoLinkNote}</p>
            <p className="font-mono break-all">
              https://meet.opran.ro/room/demo-{date.replaceAll('-', '')}-{slot.replace(':', '')}
            </p>
          </div>
        )}
        <p className="text-sm text-slate-600">{c.successBody}</p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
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

        {/* Mode Toggle + Direct Reception Callout (Detalii .docx) */}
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
              const available = isDoctorAvailable(m, serviceId)
              const selected = available && doctor === m.name
              const reason = !m.hasCv ? c.noCvLabel : c.notOfferedLabel
              return (
                <button
                  key={m.name}
                  type="button"
                  disabled={!available}
                  onClick={() => available && setDoctor(m.name)}
                  className={`flex items-start gap-3 p-3 rounded border text-left transition-all ${
                    !available
                      ? 'opacity-45 bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed grayscale'
                      : selected
                        ? 'bg-[#F4F7F4] border-[#2E6B5A] ring-1 ring-[#2E6B5A] text-slate-900'
                        : 'bg-white border-slate-200 hover:border-[#4F8F77] text-slate-800 cursor-pointer'
                  }`}
                >
                  {m.photo ? (
                    <img
                      src={m.photo}
                      alt={m.name}
                      className="w-10 h-10 rounded-full object-cover object-top shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-slate-200 text-slate-500 flex items-center justify-center text-xs font-semibold shrink-0">
                      {m.name
                        .replace('Dr. ', '')
                        .split(' ')
                        .map((p) => p[0])
                        .slice(0, 2)
                        .join('')}
                    </div>
                  )}
                  <div className="min-w-0 flex-1">
                    <div className="text-xs font-semibold truncate">{m.name}</div>
                    <div className="text-[11px] opacity-80 truncate">{m.role[locale]}</div>
                    <div className="text-[10px] opacity-70 mt-0.5">{m.languages[locale]}</div>
                    {!available && (
                      <div className="mt-1 inline-block text-[10px] font-medium px-1.5 py-0.5 rounded bg-slate-200 text-slate-500">
                        {reason}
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
        </div>

        <div className="md:col-span-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-slate-200">
          <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer max-w-xl">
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
          <button
            type="submit"
            disabled={!doctor}
            className="px-6 py-3 bg-[#2E6B5A] hover:bg-[#235446] disabled:opacity-45 disabled:cursor-not-allowed text-white text-sm font-semibold rounded-sm transition-colors shrink-0"
          >
            {c.submitBtn}
          </button>
        </div>
      </div>
    </form>
  )
}
