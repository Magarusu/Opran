import React from 'react'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import {
  FEATURED_PROCEDURES,
  TEAM_MEMBERS,
  DEMO_TESTIMONIALS,
  GALLERY_ITEMS,
  CLINIC_CONTACT,
} from '@/data/clinic-content'
import { MivProjectBanner } from '@/components/MivProjectBanner'
import {
  ArrowRight,
  Video,
  Calculator,
  Sparkles,
  Clock,
  ShieldCheck,
  Star,
  MapPin,
  Phone,
  MessageCircle,
} from 'lucide-react'

const HOME_COPY: Record<
  Locale,
  {
    heroEyebrow: string
    heroTitle: string
    heroSubtitle: string
    heroCtaPrimary: string
    heroCtaSecondary: string
    introTitle: string
    introBody: string
    pillars: { title: string; text: string }[]
    proceduresTitle: string
    proceduresSub: string
    learnMore: string
    teamTitle: string
    teamSub: string
    teamCta: string
    founderEyebrow: string
    founderTitle: string
    founderBody: string
    galleryTitle: string
    gallerySub: string
    galleryCta: string
    reviewsTitle: string
    contactTitle: string
    contactSub: string
  }
> = {
  ro: {
    heroEyebrow: 'CLINICA STOMATOLOGICĂ OPRAN • BUCUREȘTI • EST. 2000',
    heroTitle: 'Estetică Dentară & Implantologie de Precizie în Centrul Bucureștiului',
    heroSubtitle:
      '3 cabinete funcționale, echipă de 8 medici specialiști, radiologie și laborator de tehnică dentară — pentru pacienți din țară și din străinătate.',
    heroCtaPrimary: 'Programare / Consultație Video',
    heroCtaSecondary: 'Calculator orientativ costuri',
    introTitle: 'Conceptul 3 în 1: Timpul și confortul dvs. sunt prioritare',
    introBody:
      'Înființată în anul 2000 și condusă de Dr. Radu-Eremia Opran, clinica noastră îmbină experiența unei echipe de 8 medici specialiști cu fluxul integrat clinică, radiologie și laborator dentar.',
    pillars: [
      {
        title: '3 Cabinete Funcționale',
        text: 'Echipă completă de 8 medici specialiști cu consultații în română și engleză.',
      },
      {
        title: 'Estetică & Implantologie',
        text: 'Fațete Emax, albire Zoom, implanturi Anyridge/Bredent și reabilitări All-on-4.',
      },
      {
        title: 'Locație centrală',
        text: 'Str. Știrbei Vodă 94, lângă Parcul Cișmigiu — program clinică L–V 09:00–20:00.',
      },
    ],
    proceduresTitle: 'Proceduri Principale',
    proceduresSub: 'Focus clinic pe Estetică Dentară și Implantologie pentru rezultate durabile.',
    learnMore: 'Află mai multe',
    teamTitle: 'Echipa Medicală (8 Medici)',
    teamSub: 'Consultații în română și engleză (plus franceză și spaniolă cu Dr. Radu Opran).',
    teamCta: 'Vezi toți cei 8 medici',
    founderEyebrow: 'TRADIȚIE DIN ANUL 2000 • ROMÂNIA & FRANȚA',
    founderTitle: 'Dr. Radu-Eremia Opran — Practică clinică în România și Franța',
    founderBody:
      'Cu peste 30 de ani de experiență de la absolvire (1994) și practică activă ca chirurg-dentist și în Franța, Dr. Radu Opran coordonează echipa clinicii alături de Dr. Adriana Sterie. Recepția vă stă la dispoziție prin telefon și WhatsApp (0721 842 904), L–J 10:00–19:00.',
    galleryTitle: 'Clinica & Galerie Foto',
    gallerySub: 'Cabinete moderne, radiologie digitală și laborator de tehnică dentară pe Str. Știrbei Vodă 94.',
    galleryCta: 'Explorează galeria',
    reviewsTitle: 'Experiența Pacienților',
    contactTitle: 'Ne găsiți în centrul Bucureștiului',
    contactSub: CLINIC_CONTACT.address,
  },
  en: {
    heroEyebrow: 'OPRAN DENTAL CLINIC • BUCHAREST • EST. 2000',
    heroTitle: 'Aesthetic Dentistry & Implantology in Central Bucharest',
    heroSubtitle:
      'Three modern treatment suites, 8 specialist doctors consulting in Romanian & English, and integrated dental care for local and international patients.',
    heroCtaPrimary: 'Book / Virtual Consultation',
    heroCtaSecondary: 'Interactive Cost Estimator',
    introTitle: '3-in-1 Integrated Care: Respecting Your Time & Comfort',
    introBody:
      'Established in 2000 and led by Dr. Radu-Eremia Opran, our clinic brings together 8 dental specialists, digital radiology, and prosthetic precision under one roof.',
    pillars: [
      {
        title: '3 Treatment Suites',
        text: 'Multidisciplinary team of 8 specialists consulting in English and Romanian.',
      },
      {
        title: 'Aesthetics & Implants',
        text: 'Emax veneers, Zoom whitening, dental implants, and full-arch All-on-4.',
      },
      {
        title: 'Central Location',
        text: 'Str. Știrbei Vodă 94, near Cișmigiu Park — Clinic open Mon–Fri 09:00–20:00.',
      },
    ],
    proceduresTitle: 'Featured Procedures',
    proceduresSub: 'Dedicated focus on Aesthetic Dentistry and Implantology.',
    learnMore: 'Learn More',
    teamTitle: 'Meet Our 8 Specialists',
    teamSub: 'Every doctor provides consultations in both English and Romanian.',
    teamCta: 'View all 8 doctors',
    founderEyebrow: 'ESTABLISHED IN 2000',
    founderTitle: 'The Opran Standard — Clinical Continuity & Personal Care',
    founderBody:
      'Our reception desk answers phone and WhatsApp inquiries (+40 721 842 904) Monday through Thursday, 10:00 – 19:00.',
    galleryTitle: 'Inside Our Clinic',
    gallerySub: 'Modern treatment suites, digital radiology, and our Bucharest facility.',
    galleryCta: 'Visit Photo Gallery',
    reviewsTitle: 'Patient Testimonials',
    contactTitle: 'Visit Our Bucharest Clinic',
    contactSub: CLINIC_CONTACT.address,
  },
  fr: {
    heroEyebrow: 'CLINIQUE DENTAIRE OPRAN • BUCAREST • EST. 2000',
    heroTitle: 'Esthétique Dentaire & Implantologie au Cœur de Bucarest',
    heroSubtitle:
      'Trois salles de soins modernes, 8 praticiens spécialistes (roumain & anglais) et un parcours optimisé pour les patients internationaux.',
    heroCtaPrimary: 'RDV / Téléconsultation',
    heroCtaSecondary: 'Simulateur de Coût',
    introTitle: 'Parcours 3-en-1 : Votre temps et votre sérénité au cœur de nos soins',
    introBody:
      'Fondée en 2000 et dirigée par le Dr Radu-Eremia Opran, la clinique réunit 8 spécialistes, imagerie numérique et prothèse de haute précision.',
    pillars: [
      {
        title: '3 Salles de Soins',
        text: 'Équipe complète de 8 praticiens spécialistes (consultations en roumain et anglais).',
      },
      {
        title: 'Esthétique & Implants',
        text: 'Facettes Emax, blanchiment Zoom, implants dentaires et réhabilitations All-on-4.',
      },
      {
        title: 'Au cœur de Bucarest',
        text: 'Str. Știrbei Vodă 94, près du Parc Cișmigiu — Clinique ouverte Lun–Ven 09h00–20h00.',
      },
    ],
    proceduresTitle: 'Soins & Spécialités',
    proceduresSub: 'Priorité clinique à l’Esthétique Dentaire et à l’Implantologie.',
    learnMore: 'En savoir plus',
    teamTitle: 'Notre Équipe (8 Praticiens)',
    teamSub: 'Consultations en roumain et anglais — et en français avec le Dr Radu Opran.',
    teamCta: 'Voir les 8 praticiens',
    founderEyebrow: 'FONDÉE EN 2000 • ROUMANIE & FRANCE',
    founderTitle: 'Dr Radu-Eremia Opran — Pratique clinique en Roumanie et en France',
    founderBody:
      'Exerçant également en France (SEL Dr Radu Opran, La Crèche), le Dr Radu Opran vous accompagne directement en français pour vos soins d’implantologie et de réhabilitation à Bucarest.',
    galleryTitle: 'La Clinique en Images',
    gallerySub: 'Salles de soins, radiologie numérique et laboratoire intégré.',
    galleryCta: 'Voir la galerie',
    reviewsTitle: 'Témoignages de Patients',
    contactTitle: 'Nous trouver à Bucarest',
    contactSub: CLINIC_CONTACT.address,
  },
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = HOME_COPY[loc]
  const procedures = FEATURED_PROCEDURES[loc]
  const featuredDoctors = TEAM_MEMBERS.slice(0, 4)
  const previewGallery = GALLERY_ITEMS.slice(0, 3)

  return (
    <div>
      {/* 1. Clean 3-Panel Lifestyle Smile Triptych Banner (stacked vertically on mobile, 3-col 777px on desktop) */}
      <section className="w-full bg-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 md:h-[777px]">
          <img
            src="/images/clinic/hero/smile-1.png"
            alt="Natural radiant smile"
            className="w-full h-[380px] sm:h-[460px] md:h-full object-cover object-center"
          />
          <img
            src="/images/clinic/hero/smile-2.png"
            alt="Confident natural smile"
            className="w-full h-[380px] sm:h-[460px] md:h-full object-cover object-center"
          />
          <img
            src="/images/clinic/hero/smile-3.png"
            alt="Healthy vibrant smile"
            className="w-full h-[380px] sm:h-[460px] md:h-full object-cover object-center"
          />
        </div>
      </section>

      {/* 2. Full-Width Hero Headline & CTA Band with Translucent Gradient Overlay */}
      <section className="relative z-10 mt-0 md:-mt-44 bg-gradient-to-br from-[#235446]/80 via-[#2E6B5A]/75 to-[#235446]/90 backdrop-blur-[2px] text-white clinic-triangle-bottom pt-10 sm:pt-14 pb-24">
        <div className="container max-w-4xl text-center space-y-5">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#CBE5DA]">
            {c.heroEyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight leading-[1.15]">
            {c.heroTitle}
          </h1>
          <p className="text-base sm:text-lg text-slate-100 max-w-2xl mx-auto leading-relaxed">
            {c.heroSubtitle}
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={localizedPath(loc, '/programari')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors shadow-lg"
            >
              <Video className="w-4 h-4" />
              <span>{c.heroCtaPrimary}</span>
            </Link>
            <Link
              href={localizedPath(loc, '/calculator-costuri')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
            >
              <Calculator className="w-4 h-4" />
              <span>{c.heroCtaSecondary}</span>
            </Link>
          </div>
        </div>
      </section>

      {/* 2. Editorial Intro + 3-in-1 Value Pillars */}
      <section className="py-16 bg-white">
        <div className="container max-w-5xl space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A]">{c.introTitle}</h2>
            <p className="text-slate-600 leading-relaxed">{c.introBody}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.pillars.map((p, idx) => (
              <div
                key={p.title}
                className="p-6 rounded-md bg-[#F4F7F4] border border-slate-200/80 space-y-2.5"
              >
                <div className="w-9 h-9 rounded-full bg-[#2E6B5A] text-white flex items-center justify-center">
                  {idx === 0 && <Sparkles className="w-4 h-4" />}
                  {idx === 1 && <ShieldCheck className="w-4 h-4" />}
                  {idx === 2 && <Clock className="w-4 h-4" />}
                </div>
                <h3 className="text-lg font-semibold text-[#2E6B5A]">{p.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Procedures Grid */}
      <section className="py-16 bg-[#2E6B5A] text-white">
        <div className="container space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-6">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-semibold">{c.proceduresTitle}</h2>
              <p className="text-sm text-slate-300">{c.proceduresSub}</p>
            </div>
            <Link
              href={localizedPath(loc, '/servicii')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBE5DA] hover:text-white"
            >
              <span>{c.learnMore}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {procedures.map((proc) => (
              <div
                key={proc.slug}
                className="bg-[#235446]/70 border border-white/10 rounded-md p-6 flex flex-col justify-between gap-5 hover:border-[#CBE5DA]/60 transition-colors"
              >
                <div className="space-y-2.5">
                  <p className="text-[11px] uppercase tracking-wider text-[#CBE5DA] font-semibold">
                    {proc.subtitle}
                  </p>
                  <h3 className="text-lg font-semibold text-white">{proc.title}</h3>
                  <p className="text-sm text-slate-300 leading-relaxed">{proc.description}</p>
                </div>
                <Link
                  href={localizedPath(loc, '/servicii')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBE5DA] hover:text-white uppercase tracking-wider"
                >
                  <span>{c.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Meet Our Team (Real Portraits) + Founder Spotlight */}
      <section className="py-16 bg-white">
        <div className="container space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-1.5">
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A]">{c.teamTitle}</h2>
              <p className="text-sm text-slate-600">{c.teamSub}</p>
            </div>
            <Link
              href={localizedPath(loc, '/echipa')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2E6B5A] hover:text-[#4F8F77]"
            >
              <span>{c.teamCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((member) => (
              <div
                key={member.name}
                className="border border-slate-200 rounded-md overflow-hidden bg-white shadow-sm"
              >
                <div className="aspect-square bg-[#F4F7F4] overflow-hidden">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : null}
                </div>
                <div className="p-5 space-y-1.5">
                  <h3 className="text-base font-semibold text-[#2E6B5A]">{member.name}</h3>
                  <p className="text-xs font-medium text-[#4F8F77]">{member.role[loc]}</p>
                  <p className="text-xs text-slate-500">{member.languages[loc]}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Founder Spotlight */}
          <div className="bg-[#F4F7F4] rounded-md p-8 sm:p-10 border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
                {c.founderEyebrow}
              </p>
              <h3 className="text-2xl font-semibold text-[#2E6B5A]">{c.founderTitle}</h3>
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                {c.founderBody}
              </p>
            </div>
            <a
              href={CLINIC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center gap-2 px-6 py-3 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold rounded-sm transition-colors"
            >
              <MessageCircle className="w-4 h-4 text-emerald-400" />
              <span>WhatsApp: {CLINIC_CONTACT.phoneDisplay}</span>
            </a>
          </div>
        </div>
      </section>

      {/* 5. Clinic Gallery Section with Angled Top Divider */}
      <section className="bg-[#235446] text-white clinic-triangle-top pt-20 pb-16">
        <div className="container space-y-8 text-center">
          <div className="max-w-2xl mx-auto space-y-2">
            <h2 className="text-2xl sm:text-3xl font-semibold">{c.galleryTitle}</h2>
            <p className="text-sm text-slate-300">{c.gallerySub}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {previewGallery.map((item) => (
              <div
                key={item.src}
                className="rounded-md overflow-hidden border border-white/15 bg-white/5"
              >
                <img
                  src={item.src}
                  alt={item.label[loc]}
                  className="w-full h-48 object-cover"
                />
                <p className="py-3 px-4 text-xs font-medium text-slate-200">{item.label[loc]}</p>
              </div>
            ))}
          </div>
          <Link
            href={localizedPath(loc, '/galerie')}
            className="inline-flex items-center gap-2 px-5 py-2.5 border border-[#CBE5DA] text-[#CBE5DA] hover:bg-[#CBE5DA] hover:text-[#235446] text-sm font-semibold rounded-sm transition-colors"
          >
            <span>{c.galleryCta}</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* 6. Mandatory MIV Online Banner (p. 36) */}
      <MivProjectBanner locale={loc} />

      {/* 7. Patient Reviews + Cișmigiu Map */}
      <section className="py-16 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-6">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A]">{c.reviewsTitle}</h2>
            <div className="space-y-4">
              {DEMO_TESTIMONIALS.map((t) => (
                <div
                  key={t.author}
                  className="p-6 rounded-md bg-[#F4F7F4] border border-slate-200 space-y-3"
                >
                  <div className="flex items-center gap-1 text-amber-500">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 italic leading-relaxed">“{t.quote}”</p>
                  <p className="text-xs font-semibold text-[#2E6B5A]">{t.author}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A]">{c.contactTitle}</h2>
            <p className="text-sm text-slate-600 flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#4F8F77] shrink-0" />
              <span>{c.contactSub}</span>
            </p>
            <p className="text-sm text-slate-600 flex items-center gap-4">
              <a
                href={CLINIC_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 font-semibold text-[#2E6B5A] hover:underline"
              >
                <Phone className="w-4 h-4 text-[#4F8F77]" />
                <span>{CLINIC_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 hover:underline"
              >
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp</span>
              </a>
            </p>
            <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm h-72 bg-slate-100">
              <iframe
                title="Clinica Stomatologică Opran — Str. Știrbei Vodă 94, București"
                src="https://www.google.com/maps?q=Strada+Stirbei+Voda+94+Bucuresti&output=embed"
                className="w-full h-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
