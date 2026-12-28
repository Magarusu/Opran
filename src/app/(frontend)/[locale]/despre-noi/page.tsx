import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
import { Award, ShieldCheck, Clock, ArrowRight } from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    p1: string
    p2: string
    p3: string
    points: string[]
    cta: string
  }
> = {
  ro: {
    eyebrow: 'DESPRE CLINICA STOMATOLOGICĂ OPRAN • DIN ANUL 2000',
    title: 'Misiune, Tradiție și Excelență Stomatologică',
    p1: 'Clinica Stomatologică Opran a fost înființată în anul 2000 și este coordonată de Dr. Radu-Eremia Opran împreună cu Dr. Adriana-Ioana Sterie (medic specialist, asociat și manager al clinicii, parte a echipei din 2001), alături de o echipă multidisciplinară de 8 medici.',
    p2: 'Țelul nostru este de a oferi tratamente la un înalt standard calitativ, într-un timp optim petrecut de pacient în cele 3 cabinete funcționale, prin integrarea cabinetelor clinice, a radiologiei și a laboratorului de tehnică dentară.',
    p3: 'Fiecare pacient este un partener: dezvoltăm relația terapeutică pe comunicare clară, explicarea completă a etapelor și acordul informat al pacientului.',
    points: [
      'Tratamente stomatologice personalizate și documentate clar;',
      'Timpul pacientului contează: flux integrat clinică + radiologie + laborator;',
      'Protocoale clinice moderne și standardizare ISO 9001 în curs de implementare;',
      'Ambiantă reconfortantă în centrul Bucureștiului (Str. Știrbei Vodă 94).',
    ],
    cta: 'Programează o consultație',
  },
  en: {
    eyebrow: 'ABOUT OPRAN DENTAL CLINIC • EST. 2000',
    title: 'Heritage, Precision & Patient-Centered Dentistry',
    p1: 'Opran Dental Clinic was established in 2000 and is led by Dr. Radu-Eremia Opran together with Dr. Adriana-Ioana Sterie (Specialist Dentist, Associate & Clinic Manager, part of the team since 2001), alongside a multidisciplinary team of 8 doctors.',
    p2: 'Our goal is to deliver high-precision treatments across our 3 modern treatment suites while minimizing chair time through integrated clinical care, radiology, and dental lab coordination.',
    p3: 'Every patient is treated as an informed partner through clear communication, transparent treatment plans, and unhurried clinical care.',
    points: [
      'Personalized treatment plans with clear timelines;',
      'Respect for your schedule: 3-in-1 clinic, imaging & dental lab;',
      'Modern European clinical protocols & ISO 9001 quality management;',
      'Calm central Bucharest setting near Cișmigiu Park.',
    ],
    cta: 'Schedule a Consultation',
  },
  fr: {
    eyebrow: 'À PROPOS DE LA CLINIQUE DENTAIRE OPRAN • DEPUIS 2000',
    title: 'Tradition Médicale et Dentisterie de Précision',
    p1: 'La Clinique Dentaire Opran a été fondée en 2000 et est dirigée par le Dr Radu-Eremia Opran avec le Dr Adriana-Ioana Sterie (spécialiste, associée et gérante de la clinique, membre de l’équipe depuis 2001), entourés d’une équipe pluridisciplinaire de 8 médecins.',
    p2: 'Notre objectif est d’offrir des soins de haut niveau au sein de nos 3 salles de soins fonctionnelles tout en optimisant le temps passé au fauteuil.',
    p3: 'Chaque patient est un partenaire : nous privilégions une communication transparente, l’explication détaillée des actes et le consentement éclairé.',
    points: [
      'Plans de traitement personnalisés et devis transparents ;',
      'Gain de temps grâce au laboratoire dentaire intégré sur place ;',
      'Protocoles cliniques européens et démarche qualité ISO 9001 ;',
      'Accueil chaleureux au centre de Bucarest (parc Cișmigiu).',
    ],
    cta: 'Prendre rendez-vous',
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
    path: '/despre-noi',
    title: c.title,
    description: c.p1,
  })
}

export default async function AboutPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-4xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
        </div>

        <div className="space-y-5 text-slate-700 leading-relaxed text-base sm:text-lg">
          <p>{c.p1}</p>
          <p>{c.p2}</p>
          <p>{c.p3}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-[#F4F7F4] p-6 sm:p-8 rounded-md border border-slate-200">
          {c.points.map((pt, i) => (
            <div key={pt} className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#2E6B5A] text-white flex items-center justify-center shrink-0 mt-0.5">
                {i % 3 === 0 && <Award className="w-3.5 h-3.5" />}
                {i % 3 === 1 && <Clock className="w-3.5 h-3.5" />}
                {i % 3 === 2 && <ShieldCheck className="w-3.5 h-3.5" />}
              </div>
              <p className="text-sm text-slate-800 leading-relaxed">{pt}</p>
            </div>
          ))}
        </div>

        <div>
          <Link
            href={localizedPath(loc, '/programari')}
            className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
          >
            <span>{c.cta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  )
}
