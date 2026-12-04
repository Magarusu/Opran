import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { CLINIC_CONTACT, FOOTER_LABELS } from '@/data/clinic-content'
import { MapPin, Phone, Mail, Train, Bus, MessageCircle, Clock } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    addressTitle: string
    transportTitle: string
    metro: string
    bus: string
  }
> = {
  ro: {
    eyebrow: 'CONTACT & PROGRAMĂRI TELEFONICE / WHATSAPP',
    title: 'Contactați Clinica Stomatologică Opran',
    subtitle: 'Recepția răspunde solicitărilor în română și engleză de luni până joi, între 10:00 și 19:00.',
    addressTitle: 'Sediu & Date de Contact',
    transportTitle: 'Mijloace de transport',
    metro: 'Metrou: Stația Eroilor (M1, M3) sau Izvor',
    bus: 'Autobuze: Stația Cișmigiu (122, 126, 137, 138, 168, 178, 226, 268, 368)',
  },
  en: {
    eyebrow: 'CONTACT & PHONE / WHATSAPP APPOINTMENTS',
    title: 'Contact Opran Dental Clinic',
    subtitle: 'Reception answers inquiries in Romanian and English, Monday to Thursday, 10:00 – 19:00.',
    addressTitle: 'Clinic Address & Direct Booking',
    transportTitle: 'Public Transit',
    metro: 'Metro: Eroilor Station (M1, M3) or Izvor',
    bus: 'Bus: Cișmigiu Stop (122, 126, 137, 138, 168, 178, 226, 268, 368)',
  },
  fr: {
    eyebrow: 'CONTACT & RENDEZ-VOUS TÉLÉPHONE / WHATSAPP',
    title: 'Contacter la Clinique Dentaire Opran',
    subtitle: 'La réception répond en roumain et en anglais du lundi au jeudi, de 10h00 à 19h00.',
    addressTitle: 'Adresse & Contact Direct',
    transportTitle: 'Transports en commun',
    metro: 'Métro : Station Eroilor (M1, M3) ou Izvor',
    bus: 'Bus : Arrêt Cișmigiu (122, 126, 137, 138, 168, 178, 226, 268, 368)',
  },
}

export default async function ContactPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]
  const ft = FOOTER_LABELS[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-5xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="space-y-6 bg-[#F4F7F4] p-6 sm:p-8 rounded-md border border-slate-200">
            <h2 className="text-lg font-semibold text-[#2E6B5A]">{c.addressTitle}</h2>
            <ul className="space-y-3 text-sm text-slate-700">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#4F8F77] shrink-0 mt-0.5" />
                <span>{CLINIC_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#4F8F77] shrink-0" />
                <a href={CLINIC_CONTACT.phoneHref} className="font-semibold text-[#2E6B5A]">
                  {CLINIC_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-600 shrink-0" />
                <a
                  href={CLINIC_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-700 hover:underline"
                >
                  WhatsApp: {CLINIC_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#4F8F77] shrink-0" />
                <a href={CLINIC_CONTACT.emailHref} className="text-[#2E6B5A]">
                  {CLINIC_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-2">
                <Clock className="w-4 h-4 text-[#4F8F77] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1 text-slate-600">
                  <p>{ft.weekdays}</p>
                  <p>{ft.reception}</p>
                </div>
              </li>
            </ul>

            <div className="pt-4 border-t border-slate-300 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#2E6B5A]">{c.transportTitle}</h3>
              <p className="text-xs text-slate-600 flex items-center gap-2">
                <Train className="w-4 h-4 text-[#4F8F77]" />
                <span>{c.metro}</span>
              </p>
              <p className="text-xs text-slate-600 flex items-center gap-2">
                <Bus className="w-4 h-4 text-[#4F8F77]" />
                <span>{c.bus}</span>
              </p>
            </div>
          </div>

          <div className="space-y-2">
            <div className="rounded-md overflow-hidden border border-slate-200 h-80 lg:h-[360px]">
              <iframe
                title={
                  loc === 'ro'
                    ? 'Harta Clinicii Stomatologice Opran — Str. Știrbei Vodă 94, București'
                    : loc === 'en'
                      ? 'Opran Dental Clinic Map — 94 Știrbei Vodă St., Bucharest'
                      : 'Carte de la Clinique Dentaire Opran — 94 rue Știrbei Vodă, Bucarest'
                }
                src="https://www.google.com/maps?q=Strada+Stirbei+Voda+94+Bucuresti&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <a
              href="https://maps.google.com/?q=Strada+Stirbei+Voda+94+Bucuresti"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] hover:underline"
            >
              <MapPin className="w-3.5 h-3.5" />
              <span>
                {loc === 'ro'
                  ? 'Deschide locația în Google Maps →'
                  : loc === 'en'
                    ? 'Open location in Google Maps →'
                    : 'Ouvrir l’itinéraire dans Google Maps →'}
              </span>
            </a>
          </div>
        </div>
      </div>
    </div>
  )
}
