import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
import {
  FEATURED_PROCEDURES,
  TEAM_MEMBERS,
  GALLERY_ITEMS,
  CLINIC_CONTACT,
  SHOW_COST_CALCULATOR_LINKS,
} from '@/data/clinic-content'
import { MivProjectBanner } from '@/components/MivProjectBanner'
import {
  ArrowRight,
  Calendar,
  Calculator,
  Sparkles,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  MessageCircle,
  Cpu,
  Film,
} from 'lucide-react'

const HOME_COPY: Record<
  Locale,
  {
    heroClinicName: string
    heroEyebrow: string
    heroTitle: string
    heroSubtitle: string
    heroCtaPrimary: string
    heroCtaSecondary: string
    heroCtaTariffs: string
    heroAlt1: string
    heroAlt2: string
    heroAlt3: string
    introTitle: string
    introBody: string
    pillars: { title: string; text: string }[]
    proceduresTitle: string
    proceduresSub: string
    allTreatmentsCta: string
    learnMore: string
    techStripEyebrow: string
    techStripTitle: string
    techStripBody: string
    techStripCta: string
    videoLibraryCta: string
    teamTitle: string
    teamSub: string
    teamCta: string
    founderEyebrow: string
    founderTitle: string
    founderBody: string
    galleryTitle: string
    gallerySub: string
    galleryCta: string
    journeyEyebrow: string
    journeyTitle: string
    journeyCards: { title: string; subtitle: string; img: string; alt: string }[]
    journeyFooter: string
    contactTitle: string
    contactSub: string
    mapOpenLabel: string
    mapTitle: string
  }
> = {
  ro: {
    heroClinicName: 'Clinica Stomatologică Opran',
    heroEyebrow: 'BUCUREȘTI • EST. 2000',
    heroTitle: 'Estetică Dentară & Implantologie de Precizie în Centrul Bucureștiului',
    heroSubtitle:
      '3 cabinete funcționale, echipă multidisciplinară de 8 medici, radiologie și laborator de tehnică dentară — pentru pacienți din țară și din străinătate.',
    heroCtaPrimary: 'Solicită o evaluare / Programare',
    heroCtaSecondary: 'Calculator orientativ costuri',
    heroCtaTariffs: 'Vezi tarifele clinicii',
    heroAlt1: 'Zâmbet natural și sănătos — Clinica Stomatologică Opran București',
    heroAlt2: 'Estetică dentară naturală — Clinica Stomatologică Opran',
    heroAlt3: 'Zâmbet echilibrat — Tratament stomatologic personalizat',
    introTitle: 'Conceptul 3 în 1: Timpul și confortul dvs. sunt prioritare',
    introBody:
      'Înființată în anul 2000 și coordonată de Dr. Radu-Eremia Opran împreună cu Dr. Adriana-Ioana Sterie (asociat și manager al clinicii), Clinica Stomatologică Opran îmbină experiența unei echipe multidisciplinare de 8 medici cu fluxul integrat clinică, radiologie și laborator dentar.',
    pillars: [
      {
        title: '3 Cabinete Funcționale',
        text: 'Echipă multidisciplinară de 8 medici cu consultații în română, engleză și franceză.',
      },
      {
        title: 'Estetică & Implantologie',
        text: 'Fațete ceramice, albire profesională, implanturi dentare și reabilitări All-on-4 / All-on-6.',
      },
      {
        title: 'Locație centrală',
        text: 'Str. Știrbei Vodă 94, lângă Parcul Cișmigiu — program clinică L–V 09:00–20:00.',
      },
    ],
    proceduresTitle: 'Tratamente & Specialități',
    proceduresSub: 'Pagini dedicate pentru fiecare specialitate clinică, cu focus pe Estetică Dentară și Implantologie.',
    allTreatmentsCta: 'Vezi toate cele 10 specialități',
    learnMore: 'Află mai multe',
    techStripEyebrow: 'TEHNOLOGIE & STOMATOLOGIE DIGITALĂ',
    techStripTitle: 'Dotări clinice integrate și proiect de modernizare europeană',
    techStripBody:
      'Descoperiți fluxul nostru digital, laboratorul propriu, departamentul de radiologie și animațiile explicative pentru pacienți.',
    techStripCta: 'Explorează secțiunea Tehnologie',
    videoLibraryCta: 'Bibliotecă video (6 ghiduri)',
    teamTitle: 'Echipa Medicală (8 Medici)',
    teamSub:
      'Consultații în română și engleză (plus franceză și spaniolă cu Dr. Radu-Eremia Opran și Dr. Anca Mindrican).',
    teamCta: 'Vezi toți cei 8 medici',
    founderEyebrow: 'TRADIȚIE DIN ANUL 2000 • ROMÂNIA & FRANȚA',
    founderTitle: 'Dr. Radu-Eremia Opran — Practică clinică în România și Franța',
    founderBody:
      'Cu peste 30 de ani de experiență de la absolvire (1994) și practică activă ca chirurg-dentist și în Franța, Dr. Radu-Eremia Opran coordonează echipa clinicii alături de Dr. Adriana-Ioana Sterie. Vă stăm la dispoziție prin telefon și WhatsApp (+40 721 842 904), L–V 09:00–20:00.',
    galleryTitle: 'Clinica & Galerie Foto',
    gallerySub: 'Cabinete moderne, radiologie digitală și laborator de tehnică dentară pe Str. Știrbei Vodă 94.',
    galleryCta: 'Explorează galeria',
    journeyEyebrow: 'CONCEPTUL INTEGRAT OPRAN • 3 ÎN 1',
    journeyTitle: 'Excelență medicală. Un singur loc.',
    journeyCards: [
      {
        title: 'Clinică',
        subtitle: 'Consultație și tratament în 3 cabinete moderne',
        img: '/images/clinic/gallery/cabinet-1.jpg',
        alt: 'Cabinet stomatologic — Clinica Stomatologică Opran',
      },
      {
        title: 'Radiologie',
        subtitle: 'Diagnostic imagistic și planificare rapidă',
        img: '/images/clinic/gallery/radiologie-1.jpg',
        alt: 'Radiologie digitală — Clinica Stomatologică Opran',
      },
      {
        title: 'Laborator propriu',
        subtitle: 'Restaurări personalizate și ajustări directe',
        img: '/images/technologies/laborator-dentar.webp',
        alt: 'Laborator propriu de tehnică dentară — Clinica Stomatologică Opran',
      },
    ],
    journeyFooter: 'Mai puține deplasări · Continuitatea tratamentului · Optimizarea timpului pacientului',
    contactTitle: 'Ne găsiți în centrul Bucureștiului',
    contactSub: CLINIC_CONTACT.address,
    mapOpenLabel: 'Deschide în Google Maps →',
    mapTitle: 'Harta Clinicii Stomatologice Opran — Str. Știrbei Vodă 94, București',
  },
  en: {
    heroClinicName: 'Opran Dental Clinic',
    heroEyebrow: 'BUCHAREST • EST. 2000',
    heroTitle: 'Aesthetic Dentistry & Implantology in Central Bucharest',
    heroSubtitle:
      'Three modern treatment suites, a multidisciplinary team of 8 doctors consulting in Romanian & English, and integrated dental care for local and international patients.',
    heroCtaPrimary: 'Book / Initial Evaluation',
    heroCtaSecondary: 'Interactive Cost Estimator',
    heroCtaTariffs: 'View Clinic Fees',
    heroAlt1: 'Natural radiant smile — Opran Dental Clinic Bucharest',
    heroAlt2: 'Confident natural smile — Aesthetic dentistry in Bucharest',
    heroAlt3: 'Healthy balanced smile — Personalized dental care',
    introTitle: '3-in-1 Integrated Care: Respecting Your Time & Comfort',
    introBody:
      'Established in 2000 and led by Dr. Radu-Eremia Opran together with Associate & Clinic Manager Dr. Adriana-Ioana Sterie, Opran Dental Clinic brings together a multidisciplinary team of 8 doctors, digital radiology, and an in-house dental laboratory under one roof.',
    pillars: [
      {
        title: '3 Treatment Suites',
        text: 'Multidisciplinary team of 8 doctors consulting in English, Romanian, and French.',
      },
      {
        title: 'Aesthetics & Implants',
        text: 'Ceramic veneers, professional whitening, dental implants, and full-arch All-on-4 / All-on-6.',
      },
      {
        title: 'Central Location',
        text: '94 Știrbei Vodă St., near Cișmigiu Park — Clinic open Mon–Fri 09:00–20:00.',
      },
    ],
    proceduresTitle: 'Treatments & Specialties',
    proceduresSub: 'Dedicated pages for every clinical specialty, focused on Aesthetic Dentistry and Implantology.',
    allTreatmentsCta: 'Explore all 10 specialties',
    learnMore: 'Learn More',
    techStripEyebrow: 'TECHNOLOGY & DIGITAL DENTISTRY',
    techStripTitle: 'Integrated Clinical Workflow & EU Modernization Program',
    techStripBody:
      'Explore our digital diagnostic systems, in-house laboratory, and illustrative patient-education procedure videos.',
    techStripCta: 'Explore Technology Section',
    videoLibraryCta: 'Video Library (6 guides)',
    teamTitle: 'Multidisciplinary Team (8 Doctors)',
    teamSub:
      'All 8 doctors consult in English and Romanian (plus French & Spanish with Dr. Radu-Eremia Opran and Dr. Anca Mindrican).',
    teamCta: 'View all 8 doctors',
    founderEyebrow: 'ESTABLISHED IN 2000 • ROMANIA & FRANCE',
    founderTitle: 'Dr. Radu-Eremia Opran — Clinical Practice in Romania & France',
    founderBody:
      'With over 30 years of clinical experience since graduating in 1994 and active practice in France, Dr. Radu-Eremia Opran leads the team alongside Dr. Adriana-Ioana Sterie. Reach us via phone and WhatsApp (+40 721 842 904), Mon–Fri 09:00–20:00.',
    galleryTitle: 'Inside Our Clinic',
    gallerySub: 'Modern treatment suites, digital radiology, and our central Bucharest facility.',
    galleryCta: 'Visit Photo Gallery',
    journeyEyebrow: 'OPRAN INTEGRATED 3-IN-1 CONCEPT',
    journeyTitle: 'Clinical Excellence. All Under One Roof.',
    journeyCards: [
      {
        title: 'Clinic',
        subtitle: 'Consultation & care across 3 modern suites',
        img: '/images/clinic/gallery/cabinet-1.jpg',
        alt: 'Dental treatment suite at Opran Dental Clinic',
      },
      {
        title: 'Radiology',
        subtitle: 'On-site imaging & streamlined diagnostics',
        img: '/images/clinic/gallery/radiologie-1.jpg',
        alt: 'Digital dental radiology at Opran Dental Clinic',
      },
      {
        title: 'In-House Lab',
        subtitle: 'Custom ceramic & zirconia restorations',
        img: '/images/technologies/laborator-dentar.webp',
        alt: 'In-house dental laboratory at Opran Dental Clinic',
      },
    ],
    journeyFooter: 'Fewer trips across town · Continuity of care · Respecting international travel schedules',
    contactTitle: 'Visit Our Bucharest Clinic',
    contactSub: CLINIC_CONTACT.address,
    mapOpenLabel: 'Open in Google Maps →',
    mapTitle: 'Opran Dental Clinic Map — 94 Știrbei Vodă St., Bucharest',
  },
  fr: {
    heroClinicName: 'Clinique Dentaire Opran',
    heroEyebrow: 'BUCAREST • EST. 2000',
    heroTitle: 'Esthétique Dentaire & Implantologie au Cœur de Bucarest',
    heroSubtitle:
      'Trois salles de soins modernes, une équipe pluridisciplinaire de 8 médecins et un parcours optimisé pour les patients francophones et internationaux.',
    heroCtaPrimary: 'Rendez-vous / Évaluation initiale',
    heroCtaSecondary: 'Simulateur de Coût',
    heroCtaTariffs: 'Voir nos tarifs',
    heroAlt1: 'Sourire naturel et harmonieux — Clinique Dentaire Opran Bucarest',
    heroAlt2: 'Esthétique dentaire sur mesure — Clinique Dentaire Opran',
    heroAlt3: 'Sourire sain et équilibré — Soins dentaires personnalisés',
    introTitle: 'Parcours 3-en-1 : Votre temps et votre sérénité au cœur de nos soins',
    introBody:
      'Fondée en 2000 et dirigée par le Dr Radu-Eremia Opran avec le Dr Adriana-Ioana Sterie (associée et gérante de la clinique), la Clinique Dentaire Opran réunit une équipe pluridisciplinaire de 8 médecins, un pôle d’imagerie numérique et un laboratoire intégré.',
    pillars: [
      {
        title: '3 Salles de Soins',
        text: 'Équipe pluridisciplinaire de 8 médecins (consultations en roumain, anglais et français).',
      },
      {
        title: 'Esthétique & Implants',
        text: 'Facettes céramiques, blanchiment professionnel, implants dentaires et All-on-4 / All-on-6.',
      },
      {
        title: 'Au cœur de Bucarest',
        text: '94 rue Știrbei Vodă, près du Parc Cișmigiu — Clinique ouverte Lun–Ven 09h00–20h00.',
      },
    ],
    proceduresTitle: 'Traitements & Spécialités',
    proceduresSub: 'Des pages dédiées à chaque spécialité, avec une priorité clinique en Esthétique Dentaire et Implantologie.',
    allTreatmentsCta: 'Voir nos 10 spécialités',
    learnMore: 'En savoir plus',
    techStripEyebrow: 'TECHNOLOGIE & DENTISTERIE NUMÉRIQUE',
    techStripTitle: 'Équipements intégrés et programme de modernisation européenne',
    techStripBody:
      'Découvrez notre flux numérique, notre laboratoire sur place et nos guides vidéo illustratifs sur les traitements.',
    techStripCta: 'Découvrir nos technologies',
    videoLibraryCta: 'Vidéothèque (6 guides)',
    teamTitle: 'Équipe Pluridisciplinaire (8 Médecins)',
    teamSub:
      'Consultations en roumain et anglais — et directement en français et espagnol avec le Dr Radu-Eremia Opran et le Dr Anca Mindrican.',
    teamCta: 'Voir les 8 praticiens',
    founderEyebrow: 'FONDÉE EN 2000 • ROUMANIE & FRANCE',
    founderTitle: 'Dr Radu-Eremia Opran — Pratique clinique en Roumanie et en France',
    founderBody:
      'Exerçant également en France (SEL Dr Radu Opran, La Crèche), le Dr Radu-Eremia Opran coordonne la clinique avec le Dr Adriana-Ioana Sterie et vous accompagne en français pour vos soins d’implantologie et de réhabilitation à Bucarest.',
    galleryTitle: 'La Clinique en Images',
    gallerySub: 'Salles de soins, radiologie numérique et laboratoire intégré.',
    galleryCta: 'Voir la galerie',
    journeyEyebrow: 'CONCEPT INTÉGRÉ OPRAN • 3 EN 1',
    journeyTitle: 'Excellence médicale. Un seul lieu.',
    journeyCards: [
      {
        title: 'Clinique',
        subtitle: 'Consultation et soins dans 3 salles modernes',
        img: '/images/clinic/gallery/cabinet-1.jpg',
        alt: 'Salle de soins — Clinique Dentaire Opran Bucarest',
      },
      {
        title: 'Radiologie',
        subtitle: 'Diagnostic et planification sur place',
        img: '/images/clinic/gallery/radiologie-1.jpg',
        alt: 'Radiologie numérique — Clinique Dentaire Opran',
      },
      {
        title: 'Laboratoire intégré',
        subtitle: 'Prothèses personnalisées et ajustements directs',
        img: '/images/technologies/laborator-dentar.webp',
        alt: 'Laboratoire dentaire intégré — Clinique Dentaire Opran',
      },
    ],
    journeyFooter: 'Moins de déplacements · Continuité des soins · Optimisation de votre séjour',
    contactTitle: 'Nous trouver à Bucarest',
    contactSub: CLINIC_CONTACT.address,
    mapOpenLabel: 'Ouvrir dans Google Maps →',
    mapTitle: 'Carte de la Clinique Dentaire Opran — 94 rue Știrbei Vodă, Bucarest',
  },
}

const HOME_META: Record<Locale, { fullTitle: string; description: string }> = {
  ro: {
    fullTitle: 'Clinica Stomatologică Opran | București — Est. 2000',
    description:
      'Estetică dentară, implantologie, radiologie și laborator dentar propriu în centrul Bucureștiului. Echipă multidisciplinară de 8 medici. Proiect cofinanțat UE MySMIS 339392.',
  },
  en: {
    fullTitle: 'Opran Dental Clinic | Bucharest — Est. 2000',
    description:
      'Aesthetic dentistry, dental implants, digital imaging, and in-house dental laboratory in central Bucharest. Multidisciplinary team of 8 doctors.',
  },
  fr: {
    fullTitle: 'Clinique Dentaire Opran | Bucarest — Est. 2000',
    description:
      'Esthétique dentaire, implantologie, imagerie numérique et laboratoire dentaire intégré au cœur de Bucarest. Équipe pluridisciplinaire de 8 médecins.',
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
    path: '',
    fullTitle: HOME_META[loc].fullTitle,
    description: HOME_META[loc].description,
  })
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
      {/* 1. Clean 3-Panel Lifestyle Smile Triptych Banner (stacked vertically on mobile, responsive height on desktop) */}
      <section className="w-full bg-white overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-3 hero-triptych">
          <img
            src="/images/clinic/hero/smile-1.png"
            alt={c.heroAlt1}
            className="w-full h-[380px] sm:h-[460px] md:h-full object-cover object-[50%_20%]"
          />
          <img
            src="/images/clinic/hero/smile-2.png"
            alt={c.heroAlt2}
            className="w-full h-[380px] sm:h-[460px] md:h-full object-cover object-[50%_20%]"
          />
          <img
            src="/images/clinic/hero/smile-3.png"
            alt={c.heroAlt3}
            className="w-full h-[380px] sm:h-[460px] md:h-full object-cover object-[50%_20%]"
          />
        </div>
      </section>

      {/* 2. Full-Width Hero Headline & CTA Band with Translucent Gradient Overlay */}
      <section className="relative z-10 hero-overlay-band bg-gradient-to-br from-[#235446]/85 via-[#2E6B5A]/80 to-[#235446]/92 backdrop-blur-[2px] text-white clinic-triangle-bottom pt-10 sm:pt-14 pb-24">
        <div className="container max-w-4xl text-center space-y-4">
          <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.24em] text-[#CBE5DA]">
            {c.heroEyebrow}
          </p>
          <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-white">
            {c.heroClinicName}
          </h1>
          <h2 className="text-lg sm:text-2xl lg:text-[26px] font-medium text-[#E5F2EC] tracking-tight leading-snug max-w-3xl mx-auto">
            {c.heroTitle}
          </h2>
          <p className="text-base sm:text-lg text-slate-100 max-w-2xl mx-auto leading-relaxed">
            {c.heroSubtitle}
          </p>
          <div className="pt-3 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href={localizedPath(loc, '/programari')}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors shadow-lg"
            >
              <Calendar className="w-4 h-4" />
              <span>{c.heroCtaPrimary}</span>
            </Link>
            {SHOW_COST_CALCULATOR_LINKS ? (
              <Link
                href={localizedPath(loc, '/calculator-costuri')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                <Calculator className="w-4 h-4" />
                <span>{c.heroCtaSecondary}</span>
              </Link>
            ) : (
              <Link
                href={localizedPath(loc, '/tarife')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/30 font-semibold text-sm px-6 py-3.5 rounded-sm transition-colors"
              >
                <span>{c.heroCtaTariffs}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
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
              href={localizedPath(loc, '/tratamente')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CBE5DA] hover:text-white"
            >
              <span>{c.allTreatmentsCta}</span>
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
                  href={localizedPath(loc, `/tratamente/${proc.slug}`)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#CBE5DA] hover:text-white uppercase tracking-wider"
                >
                  <span>{c.learnMore}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>

          {/* Technology & Digital Dentistry Strip */}
          <div className="bg-[#235446] border border-white/15 rounded-md p-6 sm:p-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-1.5 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#CBE5DA] flex items-center gap-2">
                <Cpu className="w-3.5 h-3.5" />
                <span>{c.techStripEyebrow}</span>
              </p>
              <h3 className="text-xl font-semibold text-white">{c.techStripTitle}</h3>
              <p className="text-sm text-slate-300">{c.techStripBody}</p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={localizedPath(loc, '/tehnologie')}
                className="inline-flex items-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
              >
                <span>{c.techStripCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={localizedPath(loc, '/tehnologie/biblioteca-video')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
              >
                <Film className="w-4 h-4" />
                <span>{c.videoLibraryCta}</span>
              </Link>
            </div>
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
                  {member.languages && (
                    <p className="text-xs text-slate-500">{member.languages[loc]}</p>
                  )}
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

      {/* 7. Visual 3-in-1 Integrated Journey + Cișmigiu Map */}
      <section className="py-16 bg-white">
        <div className="container grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
                {c.journeyEyebrow}
              </p>
              <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A]">{c.journeyTitle}</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {c.journeyCards.map((card) => (
                <div
                  key={card.title}
                  className="rounded-md overflow-hidden border border-slate-200 bg-[#F4F7F4]/60 shadow-xs flex flex-col"
                >
                  <img
                    src={card.img}
                    alt={card.alt}
                    className="w-full h-36 object-cover"
                  />
                  <div className="p-4 space-y-1">
                    <h3 className="text-sm font-semibold text-[#2E6B5A]">{card.title}</h3>
                    <p className="text-xs text-slate-600 leading-relaxed">{card.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-[#F4F7F4] border border-slate-200 rounded-md px-5 py-3.5 text-center">
              <p className="text-xs sm:text-sm font-medium text-[#2E6B5A]">{c.journeyFooter}</p>
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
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
            <div className="rounded-md overflow-hidden border border-slate-200 shadow-sm h-64 bg-slate-100">
              <iframe
                title={c.mapTitle}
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
              <span>{c.mapOpenLabel}</span>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
