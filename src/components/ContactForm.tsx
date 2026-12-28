'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { localizedPath, type Locale } from '@/lib/i18n'
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    title: string
    subtitle: string
    nameLabel: string
    namePlaceholder: string
    emailLabel: string
    emailPlaceholder: string
    phoneLabel: string
    phonePlaceholder: string
    subjectLabel: string
    subjectPlaceholder: string
    messageLabel: string
    messagePlaceholder: string
    gdprPrefix: string
    gdprLinkText: string
    gdprSuffix: string
    submitBtn: string
    submittingBtn: string
    errorMsg: string
    successTitle: string
    successBody: string
    resetBtn: string
  }
> = {
  ro: {
    title: 'Trimiteți-ne un mesaj',
    subtitle: 'Completați formularul pentru întrebări generale, informații despre servicii sau detalii administrative.',
    nameLabel: 'Nume și prenume *',
    namePlaceholder: 'Ex.: Andrei Popescu',
    emailLabel: 'Adresă e-mail *',
    emailPlaceholder: 'ex.: nume@domeniu.ro',
    phoneLabel: 'Telefon / WhatsApp (opțional)',
    phonePlaceholder: '+40 7xx xxx xxx',
    subjectLabel: 'Subiect *',
    subjectPlaceholder: 'Ex.: Întrebare despre consultație sau acte necesare',
    messageLabel: 'Mesaj *',
    messagePlaceholder: 'Scrieți mesajul dvs. (evitați trimiterea de date medicale sensibile în acest formular).',
    gdprPrefix: 'Sunt de acord cu prelucrarea datelor personale conform ',
    gdprLinkText: 'Politicii de confidențialitate',
    gdprSuffix: ' (stocare UE/SEE, exclusiv pentru răspunsul la mesajul transmis).',
    submitBtn: 'Trimite mesajul',
    submittingBtn: 'Se transmite...',
    errorMsg: 'Vă rugăm să completați câmpurile obligatorii, o adresă de e-mail validă și să bifați acordul GDPR.',
    successTitle: 'Mesaj înregistrat',
    successBody:
      'Vă mulțumim! Echipa Clinicii Stomatologice Opran (+40 721 842 904, L–V 09:00–20:00) a primit mesajul dvs. și vă va răspunde în cel mai scurt timp.',
    resetBtn: 'Trimite un alt mesaj',
  },
  en: {
    title: 'Send Us a Message',
    subtitle: 'Use this form for general questions, information about our clinic, or administrative inquiries.',
    nameLabel: 'Full Name *',
    namePlaceholder: 'e.g., Jane Smith',
    emailLabel: 'Email Address *',
    emailPlaceholder: 'e.g., name@domain.com',
    phoneLabel: 'Phone / WhatsApp (optional)',
    phonePlaceholder: '+44 / +40 ...',
    subjectLabel: 'Subject *',
    subjectPlaceholder: 'e.g., General inquiry or travel logistics',
    messageLabel: 'Message *',
    messagePlaceholder: 'Write your message (please avoid sharing sensitive medical records in this form).',
    gdprPrefix: 'I agree to the processing of my personal data in accordance with the ',
    gdprLinkText: 'Privacy Policy',
    gdprSuffix: ' (EU/EEA storage, solely to respond to this inquiry).',
    submitBtn: 'Send Message',
    submittingBtn: 'Sending...',
    errorMsg: 'Please fill in all required fields, provide a valid email address, and tick the GDPR consent box.',
    successTitle: 'Message Received',
    successBody:
      'Thank you! The Opran Dental Clinic team (+40 721 842 904, Mon–Fri 09:00–20:00) has received your message and will reply shortly.',
    resetBtn: 'Send another message',
  },
  fr: {
    title: 'Nous envoyer un message',
    subtitle: 'Utilisez ce formulaire pour toute question générale, demande d’information ou question administrative.',
    nameLabel: 'Nom et prénom *',
    namePlaceholder: 'ex. : Claire Martin',
    emailLabel: 'Adresse e-mail *',
    emailPlaceholder: 'ex. : nom@domaine.fr',
    phoneLabel: 'Téléphone / WhatsApp (facultatif)',
    phonePlaceholder: '+33 / +40 ...',
    subjectLabel: 'Objet *',
    subjectPlaceholder: 'ex. : Question générale ou organisation de séjour',
    messageLabel: 'Message *',
    messagePlaceholder: 'Écrivez votre message (évitez d’inclure des données médicales sensibles dans ce formulaire).',
    gdprPrefix: 'J’accepte le traitement de mes données personnelles conformément à la ',
    gdprLinkText: 'Politique de confidentialité',
    gdprSuffix: ' (stockage UE/EEE, uniquement pour répondre à ma demande).',
    submitBtn: 'Envoyer le message',
    submittingBtn: 'Envoi en cours...',
    errorMsg: 'Veuillez remplir tous les champs obligatoires, saisir un e-mail valide et cocher la case de consentement RGPD.',
    successTitle: 'Message enregistré',
    successBody:
      'Merci ! L’équipe de la Clinique Dentaire Opran (+40 721 842 904, Lun–Ven 09h00–20h00) a bien reçu votre message et vous répondra rapidement.',
    resetBtn: 'Envoyer un autre message',
  },
}

export const ContactForm: React.FC<{ locale: Locale }> = ({ locale }) => {
  const c = COPY[locale]
  const [senderName, setSenderName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [gdprConsent, setGdprConsent] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [errorMsg, setErrorMsg] = useState('')
  const [referenceCode, setReferenceCode] = useState('')

  const handleReset = () => {
    setSenderName('')
    setEmail('')
    setPhone('')
    setSubject('')
    setMessage('')
    setGdprConsent(false)
    setErrorMsg('')
    setReferenceCode('')
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
    if (!senderName.trim() || !emailValid || !subject.trim() || !message.trim() || !gdprConsent) {
      setErrorMsg(c.errorMsg)
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/contact-messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          senderName: senderName.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
          locale,
          gdprConsent,
        }),
      })
      const data = (await res.json()) as { ok?: boolean; referenceCode?: string; error?: string }
      if (!res.ok || !data.ok) {
        setErrorMsg(data.error || c.errorMsg)
      } else {
        setReferenceCode(data.referenceCode || 'OPR-MSG')
      }
    } catch {
      setErrorMsg(c.errorMsg)
    } finally {
      setSubmitting(false)
    }
  }

  if (referenceCode) {
    return (
      <div className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 shadow-sm text-center space-y-4">
        <CheckCircle2 className="w-11 h-11 text-emerald-600 mx-auto" />
        <div className="space-y-1">
          <h2 className="text-xl font-semibold text-[#2E6B5A]">{c.successTitle}</h2>
          <p className="text-xs font-mono font-semibold text-[#4F8F77]">Ref: {referenceCode}</p>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{c.successBody}</p>
        <button
          type="button"
          onClick={handleReset}
          className="inline-flex items-center justify-center px-5 py-2.5 text-xs font-semibold border border-[#2E6B5A] text-[#2E6B5A] hover:bg-[#F4F7F4] rounded-sm transition-colors"
        >
          {c.resetBtn}
        </button>
      </div>
    )
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-slate-200 rounded-md p-6 sm:p-8 shadow-sm space-y-4"
      noValidate
    >
      <div className="space-y-1 border-b border-slate-200 pb-4">
        <h2 className="text-lg font-semibold text-[#2E6B5A] flex items-center gap-2">
          <Mail className="w-4 h-4 text-[#4F8F77]" />
          <span>{c.title}</span>
        </h2>
        <p className="text-xs text-slate-600 leading-relaxed">{c.subtitle}</p>
      </div>

      <div className="space-y-3">
        <div>
          <label className="block text-xs font-semibold text-[#2E6B5A] mb-1" htmlFor="contact-name">
            {c.nameLabel}
          </label>
          <input
            id="contact-name"
            type="text"
            required
            placeholder={c.namePlaceholder}
            value={senderName}
            onChange={(e) => setSenderName(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4F8F77]/40 focus:border-[#2E6B5A]"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-semibold text-[#2E6B5A] mb-1" htmlFor="contact-email">
              {c.emailLabel}
            </label>
            <input
              id="contact-email"
              type="email"
              required
              placeholder={c.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4F8F77]/40 focus:border-[#2E6B5A]"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-[#2E6B5A] mb-1" htmlFor="contact-phone">
              {c.phoneLabel}
            </label>
            <input
              id="contact-phone"
              type="tel"
              placeholder={c.phonePlaceholder}
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4F8F77]/40 focus:border-[#2E6B5A]"
            />
          </div>
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#2E6B5A] mb-1" htmlFor="contact-subject">
            {c.subjectLabel}
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            placeholder={c.subjectPlaceholder}
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4F8F77]/40 focus:border-[#2E6B5A]"
          />
        </div>

        <div>
          <label className="block text-xs font-semibold text-[#2E6B5A] mb-1" htmlFor="contact-message">
            {c.messageLabel}
          </label>
          <textarea
            id="contact-message"
            rows={4}
            required
            placeholder={c.messagePlaceholder}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full border border-slate-300 rounded px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-[#4F8F77]/40 focus:border-[#2E6B5A]"
          />
        </div>

        <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
          <input
            type="checkbox"
            required
            checked={gdprConsent}
            onChange={(e) => setGdprConsent(e.target.checked)}
            className="mt-0.5 shrink-0"
          />
          <span className="leading-relaxed">
            <ShieldCheck className="w-3.5 h-3.5 text-[#4F8F77] inline-block mr-1 -mt-0.5" />
            {c.gdprPrefix}
            <Link
              href={localizedPath(locale, '/politica-de-confidentialitate')}
              className="text-[#2E6B5A] font-semibold underline underline-offset-2"
            >
              {c.gdprLinkText}
            </Link>
            {c.gdprSuffix}
          </span>
        </label>

        {errorMsg && <p className="text-xs text-red-700 font-medium">{errorMsg}</p>}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="w-full sm:w-auto px-6 py-2.5 bg-[#2E6B5A] hover:bg-[#235446] disabled:opacity-50 text-white text-sm font-semibold rounded-sm transition-colors"
      >
        {submitting ? c.submittingBtn : c.submitBtn}
      </button>
    </form>
  )
}
