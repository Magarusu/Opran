import React from 'react'
import type { Metadata } from 'next'
import { isValidLocale, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { PROJECT_EU_DATA } from '@/data/clinic-content'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
import { ExternalLink, FileText, CheckCircle2 } from 'lucide-react'

interface ProjectCopy {
  metaTitle: string
  metaDescription: string
  eyebrowProgram: string
  title: string
  subtitle: string
  tableTitle: string
  labels: {
    name: string
    beneficiary: string
    code: string
    program: string
    location: string
    period: string
    objectives: string
    generalObjective: string
    specificObjectives: string
    expectedResults: string
    totalValue: string
    euContribution: string
    otherSources: string
  }
  linksParagraph: {
    before1: string
    between12: string
    between23: string
    after3: string
  }
  pressReleaseLabel: string
  updatesTitle: string
  updateItemTitle: string
  updateItemBody: string
}

const COPY: Record<Locale, ProjectCopy> = {
  ro: {
    metaTitle: 'Proiect cofinanțat UE — MySMIS 339392',
    metaDescription:
      'Informații oficiale privind proiectul „Modernizare tehnologică Clinica Stomatologică Opran” (MySMIS 339392), cofinanțat prin PR București-Ilfov 2021–2027.',
    eyebrowProgram: 'PR București-Ilfov 2021–2027',
    title: 'Proiect cofinanțat de Uniunea Europeană — MySMIS 339392',
    subtitle:
      'Informații oficiale privind implementarea proiectului „Modernizare tehnologică Clinica Stomatologică Opran”.',
    tableTitle: 'Date oficiale ale proiectului',
    labels: {
      name: 'Numele proiectului',
      beneficiary: 'Beneficiar',
      code: 'Codul proiectului',
      program: 'Program de finanțare',
      location: 'Locul de implementare',
      period: 'Data începerii și finalizării',
      objectives: 'Obiectivele proiectului',
      generalObjective: 'Obiectivul general:',
      specificObjectives: 'Obiective specifice:',
      expectedResults: 'Rezultatele preconizate',
      totalValue: 'Valoarea totală a proiectului',
      euContribution: 'Cofinanțarea Uniunii Europene',
      otherSources: 'Celelalte surse de finanțare',
    },
    linksParagraph: {
      before1:
        'Pentru informații detaliate despre Programul Regional București-Ilfov 2021-2027, vă invităm să vizitați ',
      between12:
        ', iar despre celelalte programe cofinanțate de Uniunea Europeană, puteți accesa ',
      between23: ' și ',
      after3: '.',
    },
    pressReleaseLabel: 'Comunicat de presă privind începerea implementării proiectului (10.10.2026)',
    updatesTitle: 'Anunțuri și stadiul implementării',
    updateItemTitle: '07.10.2026 — Semnarea Contractului de Finanțare & Lansarea Proiectului',
    updateItemBody:
      'A fost publicat anunțul de începere a implementării proiectului MySMIS 339392 și au fost demarate procedurile de modernizare tehnologică și internaționalizare.',
  },
  en: {
    metaTitle: 'EU Co-Funded Project — MySMIS 339392',
    metaDescription:
      'Official public details for the EU co-funded project “Technological Modernization of Opran Dental Clinic” (MySMIS 339392) under the Bucharest-Ilfov Regional Programme 2021–2027.',
    eyebrowProgram: 'Bucharest-Ilfov Regional Programme 2021–2027',
    title: 'European Union Co-Funded Project — MySMIS 339392',
    subtitle:
      'Official public information for “Technological Modernization of Opran Dental Clinic” (Modernizare tehnologică Clinica Stomatologică Opran).',
    tableTitle: 'Official Project Summary',
    labels: {
      name: 'Project title',
      beneficiary: 'Beneficiary',
      code: 'Project code',
      program: 'Funding programme',
      location: 'Implementation location',
      period: 'Start and end dates',
      objectives: 'Project objectives',
      generalObjective: 'General objective:',
      specificObjectives: 'Specific objectives:',
      expectedResults: 'Expected results',
      totalValue: 'Total project value',
      euContribution: 'European Union co-financing',
      otherSources: 'Other funding sources',
    },
    linksParagraph: {
      before1:
        'For detailed information about the Bucharest-Ilfov Regional Programme 2021–2027, please visit ',
      between12:
        ', and for other programmes co-funded by the European Union, you may access ',
      between23: ' and ',
      after3: '.',
    },
    pressReleaseLabel: 'Press release on the start of project implementation (10.10.2026 — in Romanian)',
    updatesTitle: 'Implementation Status & Announcements',
    updateItemTitle: '07.10.2026 — Grant Agreement Signature & Project Launch',
    updateItemBody:
      'The start-of-implementation announcement for project MySMIS 339392 has been published, and technological modernization and internationalization procedures have been initiated.',
  },
  fr: {
    metaTitle: 'Projet cofinancé par l’UE — MySMIS 339392',
    metaDescription:
      'Informations officielles sur le projet cofinancé par l’UE « Modernisation technologique de la Clinique Dentaire Opran » (MySMIS 339392), Programme Régional Bucarest-Ilfov 2021–2027.',
    eyebrowProgram: 'Programme Régional Bucarest-Ilfov 2021–2027',
    title: 'Projet cofinancé par l’Union Européenne — MySMIS 339392',
    subtitle:
      'Informations officielles relatives au projet « Modernisation technologique de la Clinique Dentaire Opran » (Modernizare tehnologică Clinica Stomatologică Opran).',
    tableTitle: 'Données officielles du projet',
    labels: {
      name: 'Intitulé du projet',
      beneficiary: 'Bénéficiaire',
      code: 'Code du projet',
      program: 'Programme de financement',
      location: 'Lieu de mise en œuvre',
      period: 'Dates de début et de fin',
      objectives: 'Objectifs du projet',
      generalObjective: 'Objectif général :',
      specificObjectives: 'Objectifs spécifiques :',
      expectedResults: 'Résultats attendus',
      totalValue: 'Valeur totale du projet',
      euContribution: 'Cofinancement de l’Union européenne',
      otherSources: 'Autres sources de financement',
    },
    linksParagraph: {
      before1:
        'Pour des informations détaillées sur le Programme Régional Bucarest-Ilfov 2021–2027, nous vous invitons à consulter ',
      between12:
        ', et pour les autres programmes cofinancés par l’Union européenne, vous pouvez accéder à ',
      between23: ' et ',
      after3: '.',
    },
    pressReleaseLabel: 'Communiqué de presse relatif au démarrage du projet (10.10.2026 — en roumain)',
    updatesTitle: 'État d’avancement et communiqués',
    updateItemTitle: '07.10.2026 — Signature du contrat de financement et lancement du projet',
    updateItemBody:
      'L’annonce de démarrage du projet MySMIS 339392 a été publiée et les procédures de modernisation technologique et d’internationalisation ont été engagées.',
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const c = COPY[loc]
  return buildLocalePageMetadata({
    locale: loc,
    path: '/proiect-ue',
    title: c.metaTitle,
    description: c.metaDescription,
  })
}

/**
 * Mandatory Crawlable Dedicated EU Project Page (MIV PR BI 2021-2027, pp. 33-34).
 * All content is rendered as indexable HTML text (never scanned PDF/image).
 */
export default async function ProjectEuPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="container max-w-4xl space-y-10">
        {/* Header Block */}
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#003399]">
            {c.eyebrowProgram} • {PROJECT_EU_DATA.mysmis}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600">{c.subtitle}</p>
        </div>

        {/* Mandatory Project Data Table (Fișa de cerințe privind identitatea vizuală, 16.11.2026, p. 3) */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-[#2E6B5A]">{c.tableTitle}</h2>
          <div className="overflow-x-auto border border-slate-200 rounded-md">
            <table className="w-full text-sm text-left border-collapse">
              <tbody>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A] w-1/3">
                    {c.labels.name}
                  </th>
                  <td className="p-4 text-slate-800">{PROJECT_EU_DATA.title[loc]}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.beneficiary}
                  </th>
                  <td className="p-4 text-slate-800 font-medium">{PROJECT_EU_DATA.beneficiary}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.code}
                  </th>
                  <td className="p-4 text-slate-800 font-semibold">{PROJECT_EU_DATA.mysmis}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.program}
                  </th>
                  <td className="p-4 text-slate-800">{PROJECT_EU_DATA.program[loc]}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.location}
                  </th>
                  <td className="p-4 text-slate-800">{PROJECT_EU_DATA.location[loc]}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.period}
                  </th>
                  <td className="p-4 text-slate-800">{PROJECT_EU_DATA.periodNote[loc]}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.objectives}
                  </th>
                  <td className="p-4 text-slate-800 space-y-2">
                    <p>
                      <strong>{c.labels.generalObjective}</strong>{' '}
                      {PROJECT_EU_DATA.generalObjective[loc]}
                    </p>
                    <p>
                      <strong>{c.labels.specificObjectives}</strong>
                    </p>
                    <ul className="list-disc pl-5 space-y-1">
                      {PROJECT_EU_DATA.specificObjectives[loc].map((obj) => (
                        <li key={obj}>{obj}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.expectedResults}
                  </th>
                  <td className="p-4 text-slate-800">{PROJECT_EU_DATA.expectedResults[loc]}</td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.totalValue}
                  </th>
                  <td className="p-4 text-slate-800 font-semibold">
                    {PROJECT_EU_DATA.totalValue[loc]}
                  </td>
                </tr>
                <tr className="border-b border-slate-200">
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.euContribution}
                  </th>
                  <td className="p-4 text-slate-800">{PROJECT_EU_DATA.euContribution[loc]}</td>
                </tr>
                <tr>
                  <th className="bg-[#F4F7F4] p-4 font-semibold text-[#2E6B5A]">
                    {c.labels.otherSources}
                  </th>
                  <td className="p-4 text-slate-800 space-y-1">
                    <p>{PROJECT_EU_DATA.nationalContribution[loc]}</p>
                    <p>{PROJECT_EU_DATA.ownContribution[loc]}</p>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* Mandatory Exact Institutional Links Paragraph (MIV p. 33 & Fisa pct. 6 lit. b) */}
        <section className="bg-[#F4F7F4] border-l-4 border-[#003399] p-6 rounded-r-md space-y-4">
          <p className="text-sm sm:text-base text-slate-800 leading-relaxed">
            {c.linksParagraph.before1}
            <a
              href="https://regiobucuresti-ilfov.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#003399] font-semibold underline"
            >
              https://regiobucuresti-ilfov.ro/
            </a>
            {c.linksParagraph.between12}
            <a
              href="https://mfe.gov.ro/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#003399] font-semibold underline"
            >
              https://mfe.gov.ro/
            </a>
            {c.linksParagraph.between23}
            <a
              href="https://oportunitati-ue.gov.ro"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#003399] font-semibold underline"
            >
              https://oportunitati-ue.gov.ro
            </a>
            {c.linksParagraph.after3}
          </p>

          <div className="pt-2">
            <a
              href={PROJECT_EU_DATA.pressReleaseUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#2E6B5A] hover:text-[#4F8F77] underline underline-offset-4"
            >
              <FileText className="w-4 h-4" />
              <span>{c.pressReleaseLabel}</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>

        {/* Implementation Progress Feed */}
        <section className="space-y-4">
          <h2 className="text-xl font-semibold text-[#2E6B5A]">{c.updatesTitle}</h2>
          <div className="border border-slate-200 rounded-md p-5 flex items-start gap-3">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
            <div className="space-y-1 text-sm">
              <p className="font-semibold text-[#2E6B5A]">{c.updateItemTitle}</p>
              <p className="text-slate-600">{c.updateItemBody}</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}
