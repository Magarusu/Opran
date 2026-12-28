import React from 'react'
import type { Metadata } from 'next'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { CostCalculatorWidget } from '@/components/CostCalculatorWidget'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'

const META_COPY: Record<Locale, { title: string; description: string }> = {
  ro: {
    title: 'Calculator orientativ costuri',
    description:
      'Estimează orientativ costul tratamentelor stomatologice și trimite o solicitare către Clinica Stomatologică Opran.',
  },
  en: {
    title: 'Interactive Cost Estimator',
    description:
      'Get a non-binding indicative estimate for dental treatments and request a personalized plan from Opran Dental Clinic.',
  },
  fr: {
    title: 'Simulateur de coût',
    description:
      'Obtenez une estimation indicative non contraignante de vos soins dentaires auprès de la Clinique Dentaire Opran.',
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
    path: '/calculator-costuri',
    title: META_COPY[loc].title,
    description: META_COPY[loc].description,
  })
}

export default async function CostCalculatorPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()

  return (
    <div className="bg-[#F4F7F4] py-12 sm:py-16">
      <div className="container max-w-5xl">
        <CostCalculatorWidget locale={locale as Locale} />
      </div>
    </div>
  )
}
