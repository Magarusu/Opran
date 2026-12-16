import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { CLINIC_CONTACT, FOOTER_LABELS } from '@/data/clinic-content'
import { ClinicMapCard } from '@/components/ClinicMapCard'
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
    subtitle: 'Echipa vă răspunde în română și engleză de luni până vineri, între 09:00 și 20:00.',
    addressTitle: 'Sediu & Date de Contact',
    transportTitle: 'Mijloace de transport',
    metro: 'Metrou: Stația Eroilor (M1, M3) sau Izvor',
    bus: 'Autobuze: Stația Cișmigiu (122, 126, 137, 138, 168, 178, 226, 268, 368)',
  },
  en: {
    eyebrow: 'CONTACT & PHONE / WHATSAPP APPOINTMENTS',
    title: 'Contact Opran Dental Clinic',
    subtitle: 'Our team answers inquiries in Romanian and English, Monday to Friday, 09:00 – 20:00.',
    addressTitle: 'Clinic Address & Direct Booking',
    transportTitle: 'Public Transit',
    metro: 'Metro: Eroilor Station (M1, M3) or Izvor',
    bus: 'Bus: Cișmigiu Stop (122, 126, 137, 138, 168, 178, 226, 268, 368)',
  },
  fr: {
    eyebrow: 'CONTACT & RENDEZ-VOUS TÉLÉPHONE / WHATSAPP',
    title: 'Contacter la Clinique Dentaire Opran',
    subtitle: 'L’équipe répond en roumain et en anglais du lundi au vendredi, de 09h00 à 20h00.',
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
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="container max-w-5xl space-y-10">
        <div className="space-y-3 border-b border-stone-200/80 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#182320]">
            {c.title}
          </h1>
          <p className="text-stone-600 leading-relaxed">{c.subtitle}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
          <div className="space-y-6 bg-white p-7 sm:p-8 rounded-3xl border border-stone-200/80 shadow-2xs">
            <h2 className="font-display text-xl font-semibold text-[#182320]">{c.addressTitle}</h2>
            <ul className="space-y-3.5 text-sm text-stone-700">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                <span>{CLINIC_CONTACT.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                <a href={CLINIC_CONTACT.phoneHref} className="font-semibold text-[#1B4D3E] hover:underline">
                  {CLINIC_CONTACT.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MessageCircle className="w-4 h-4 text-emerald-700 shrink-0" />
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
                <Mail className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                <a href={CLINIC_CONTACT.emailHref} className="text-[#1B4D3E] hover:underline">
                  {CLINIC_CONTACT.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 pt-2">
                <Clock className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                <div className="text-xs space-y-1 text-stone-600">
                  <p>{ft.weekdays}</p>
                  <p>{ft.weekend}</p>
                </div>
              </li>
            </ul>

            <div className="pt-5 border-t border-stone-200/80 space-y-2.5">
              <h3 className="text-sm font-semibold text-[#182320]">{c.transportTitle}</h3>
              <p className="text-xs text-stone-600 flex items-center gap-2">
                <Train className="w-4 h-4 text-[#3D7A66]" />
                <span>{c.metro}</span>
              </p>
              <p className="text-xs text-stone-600 flex items-center gap-2">
                <Bus className="w-4 h-4 text-[#3D7A66]" />
                <span>{c.bus}</span>
              </p>
            </div>
          </div>

          <ClinicMapCard
            locale={loc}
            title={
              loc === 'ro'
                ? 'Harta Clinicii Stomatologice Opran — Str. Știrbei Vodă 94, București'
                : loc === 'en'
                  ? 'Opran Dental Clinic Map — 94 Știrbei Vodă St., Bucharest'
                  : 'Carte de la Clinique Dentaire Opran — 94 rue Știrbei Vodă, Bucarest'
            }
            heightClass="h-80 lg:h-full lg:min-h-[360px]"
          />
        </div>
      </div>
    </div>
  )
}
