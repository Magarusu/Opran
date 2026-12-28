import React from 'react'
import type { Metadata } from 'next'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { BookingWidget } from '@/components/BookingWidget'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'

const META_COPY: Record<Locale, { title: string; description: string }> = {
  ro: {
    title: 'Programări și evaluare inițială',
    description:
      'Solicită o programare în clinică la București sau o evaluare preliminară la distanță la Clinica Stomatologică Opran.',
  },
  en: {
    title: 'Book an Appointment',
    description:
      'Request an in-clinic dental appointment in Bucharest or a remote preliminary evaluation at Opran Dental Clinic.',
  },
  fr: {
    title: 'Prendre rendez-vous',
    description:
      'Demandez un rendez-vous à la clinique à Bucarest ou une évaluation préliminaire à distance à la Clinique Dentaire Opran.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  return buildLocalePageMetadata({
    locale: loc,
    path: '/programari',
    title: META_COPY[loc].title,
    description: META_COPY[loc].description,
  })
}

export default async function BookingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()

  return (
    <div className="bg-[#F4F7F4] py-12 sm:py-16">
      <div className="container max-w-5xl">
        <BookingWidget locale={locale as Locale} />
      </div>
    </div>
  )
}
