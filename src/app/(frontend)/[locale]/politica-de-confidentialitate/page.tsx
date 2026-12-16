import React from 'react'
import { notFound } from 'next/navigation'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { PRIVACY_POLICY } from '@/data/legal'

export default async function PrivacyPolicyPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const doc = PRIVACY_POLICY[locale as Locale]

  return (
    <div className="bg-[#FAF9F6] py-14 sm:py-20">
      <div className="container max-w-4xl space-y-8">
        <div className="space-y-2 border-b border-stone-200/80 pb-6">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
            {doc.eyebrow}
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#182320]">
            {doc.title}
          </h1>
          <p className="text-xs text-stone-500">{doc.updatedAt}</p>
        </div>

        <p className="text-stone-700 leading-relaxed">{doc.intro}</p>

        <div className="space-y-6 bg-white rounded-3xl border border-stone-200/80 p-7 sm:p-10 shadow-2xs">
          {doc.sections.map((sec) => (
            <section key={sec.heading} className="space-y-3">
              <h2 className="font-display text-xl font-semibold text-[#182320]">{sec.heading}</h2>
              {sec.paragraphs.map((p) => (
                <p key={p} className="text-sm sm:text-base text-stone-700 leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <ul className="list-disc pl-6 space-y-2 text-sm sm:text-base text-stone-700">
                  {sec.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>
      </div>
    </div>
  )
}
