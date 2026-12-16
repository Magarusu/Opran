import React from 'react'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { BookingWidget } from '@/components/BookingWidget'

const PAGE_COPY: Record<Locale, { eyebrow: string; title: string; subtitle: string }> = {
  ro: {
    eyebrow: 'PROGRAMĂRI ONLINE • CLINICA STOMATOLOGICĂ OPRAN',
    title: 'Programare Consultație & Evaluare Inițială',
    subtitle:
      'Completați formularul de mai jos pentru o vizită în clinică la București sau o evaluare preliminară la distanță.',
  },
  en: {
    eyebrow: 'ONLINE SCHEDULING • OPRAN DENTAL CLINIC',
    title: 'Book a Consultation & Initial Evaluation',
    subtitle:
      'Complete the request below for an in-clinic appointment in Bucharest or a remote preliminary evaluation.',
  },
  fr: {
    eyebrow: 'PRISE DE RENDEZ-VOUS • CLINIQUE DENTAIRE OPRAN',
    title: 'Demande de Rendez-vous & Évaluation Initiale',
    subtitle:
      'Complétez le formulaire ci-dessous pour une consultation à Bucarest ou une évaluation préliminaire à distance.',
  },
}

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = PAGE_COPY[loc]

  return (
    <div className="bg-[#FAF9F6] py-12 sm:py-16">
      <div className="container max-w-5xl space-y-8">
        <div className="space-y-2.5 text-center max-w-2xl mx-auto">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {c.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#182320]">
            {c.title}
          </h1>
          <p className="text-sm sm:text-base text-stone-600">{c.subtitle}</p>
        </div>

        <BookingWidget locale={loc} />
      </div>
    </div>
  )
}
