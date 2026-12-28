import React from 'react'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { COOKIE_POLICY } from '@/data/legal'
import { CookieSettingsButton } from '@/components/CookieSettingsButton'
import { FOOTER_LABELS } from '@/data/clinic-content'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const doc = COOKIE_POLICY[loc]
  return buildLocalePageMetadata({
    locale: loc,
    path: '/politica-de-cookies',
    title: doc.title,
    description: doc.intro,
  })
}

export default async function CookiePolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const doc = COOKIE_POLICY[loc]
  const ft = FOOTER_LABELS[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-4xl space-y-8">
        <div className="space-y-2 border-b border-slate-200 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {doc.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{doc.title}</h1>
          <p className="text-xs text-slate-500">{doc.updatedAt}</p>
        </div>

        <p className="text-slate-700 leading-relaxed">{doc.intro}</p>

        <div className="space-y-8">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="text-xl font-semibold text-[#2E6B5A]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-slate-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-slate-700">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200">
          <div className="inline-flex items-center px-4 py-2.5 rounded-sm bg-[#2E6B5A] text-white text-sm font-semibold">
            <CookieSettingsButton label={ft.cookieSettingsBtn} />
          </div>
        </div>
      </div>
    </div>
  )
}
