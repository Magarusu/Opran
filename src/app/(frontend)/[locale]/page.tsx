import React from 'react'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import {
  FEATURED_PROCEDURES,
  TEAM_MEMBERS,
  GALLERY_ITEMS,
  CLINIC_CONTACT,
  FOOTER_LABELS,
  SHOW_COST_CALCULATOR_LINKS,
} from '@/data/clinic-content'
import { SPECIALTIES } from '@/data/specialties'
import { MivProjectBanner } from '@/components/MivProjectBanner'
import { ClinicMapCard } from '@/components/ClinicMapCard'
import {
  ArrowRight,
  Calendar,
  Calculator,
  Sparkles,
  Clock,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  MessageCircle,
  Cpu,
  Film,
  Languages,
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
    heroTrustStats: { value: string; label: string }[]
    heroBadgeTitle: string
    heroBadgeSub: string
    introEyebrow: string
    introTitle: string
    introBody: string
    pillars: { title: string; text: string }[]
    proceduresEyebrow: string
    proceduresTitle: string
    proceduresSub: string
    allTreatmentsCta: string
    learnMore: string
    techStripEyebrow: string
    techStripTitle: string
    techStripBody: string
    techStripCta: string
    videoLibraryCta: string
    teamEyebrow: string
    teamTitle: string
    teamSub: string
    teamCta: string
    founderEyebrow: string
    founderTitle: string
    founderBody: string
    founderBadges: string[]
    founderBookCta: string
    galleryEyebrow: string
    galleryTitle: string
    gallerySub: string
    galleryCta: string
    journeyCards: { title: string; subtitle: string; img: string; alt: string }[]
    journeyFooter: string
    contactEyebrow: string
    contactTitle: string
    contactSub: string
    contactBookCta: string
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
    heroTrustStats: [
      { value: '25+ ani', label: 'Tradiție din 2000' },
      { value: '8 medici', label: 'Echipă multidisciplinară' },
      { value: '3 în 1', label: 'Clinică · Radiologie · Lab' },
    ],
    heroBadgeTitle: 'Concept integrat 3 în 1',
    heroBadgeSub: 'Str. Știrbei Vodă 94 • Parcul Cișmigiu',
    introEyebrow: 'CONCEPTUL INTEGRAT OPRAN • 3 ÎN 1',
    introTitle: 'Conceptul 3 în 1: Timpul și confortul dvs. sunt prioritare',
    introBody:
      'Înființată în anul 2000 și coordonată de Dr. Radu-Eremia Opran împreună cu Dr. Adriana-Ioana Sterie (asociat și manager al clinicii), Clinica Stomatologică Opran îmbină experiența unei echipe multidisciplinare de 8 medici cu fluxul integrat clinică, radiologie și laborator dentar.',
    pillars: [
      {
        title: '3 Cabinete Funcționale',
        text: 'Echipă multidisciplinară de 8 medici cu consultații în română și engleză.',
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
    proceduresEyebrow: 'SPECIALITĂȚI CLINICE',
    proceduresTitle: 'Tratamente & Specialități',
    proceduresSub:
      'Pagini dedicate pentru fiecare specialitate clinică, cu focus pe Estetică Dentară și Implantologie.',
    allTreatmentsCta: 'Vezi toate cele 10 specialități',
    learnMore: 'Află mai multe',
    techStripEyebrow: 'TEHNOLOGIE & STOMATOLOGIE DIGITALĂ',
    techStripTitle: 'Dotări clinice integrate și proiect de modernizare europeană',
    techStripBody:
      'Descoperiți fluxul nostru digital, laboratorul propriu, departamentul de radiologie și animațiile explicative pentru pacienți.',
    techStripCta: 'Explorează secțiunea Tehnologie',
    videoLibraryCta: 'Bibliotecă video (6 ghiduri)',
    teamEyebrow: 'ECHIPA NOASTRĂ',
    teamTitle: 'Echipa Medicală (8 Medici)',
    teamSub: 'Consultații în română și engleză (plus franceză și spaniolă cu Dr. Radu-Eremia Opran).',
    teamCta: 'Vezi toți cei 8 medici',
    founderEyebrow: 'TRADIȚIE DIN ANUL 2000 • ROMÂNIA & FRANȚA',
    founderTitle: 'Dr. Radu-Eremia Opran — Practică clinică în România și Franța',
    founderBody:
      'Cu peste 30 de ani de experiență de la absolvire (1994) și practică activă ca chirurg-dentist și în Franța, Dr. Radu-Eremia Opran coordonează echipa clinicii alături de Dr. Adriana-Ioana Sterie. Vă stăm la dispoziție prin telefon și WhatsApp (+40 721 842 904), L–V 09:00–20:00.',
    founderBadges: ['Română · Français · English · Español', 'Practică activă RO & FR'],
    founderBookCta: 'Solicită consultație',
    galleryEyebrow: 'SPAȚIUL CLINICII',
    galleryTitle: 'Clinica & Galerie Foto',
    gallerySub: 'Cabinete moderne, radiologie digitală și laborator de tehnică dentară pe Str. Știrbei Vodă 94.',
    galleryCta: 'Explorează galeria',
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
    contactEyebrow: 'LOCALIZARE & CONTACT',
    contactTitle: 'Ne găsiți în centrul Bucureștiului',
    contactSub: CLINIC_CONTACT.address,
    contactBookCta: 'Programează o vizită',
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
    heroTrustStats: [
      { value: '25+ yrs', label: 'Established 2000' },
      { value: '8 doctors', label: 'Multidisciplinary team' },
      { value: '3-in-1', label: 'Clinic · Radiology · Lab' },
    ],
    heroBadgeTitle: '3-in-1 Integrated Care',
    heroBadgeSub: '94 Știrbei Vodă St. • Cișmigiu Park',
    introEyebrow: 'OPRAN INTEGRATED 3-IN-1 CONCEPT',
    introTitle: '3-in-1 Integrated Care: Respecting Your Time & Comfort',
    introBody:
      'Established in 2000 and led by Dr. Radu-Eremia Opran together with Associate & Clinic Manager Dr. Adriana-Ioana Sterie, Opran Dental Clinic brings together a multidisciplinary team of 8 doctors, digital radiology, and an in-house dental laboratory under one roof.',
    pillars: [
      {
        title: '3 Treatment Suites',
        text: 'Multidisciplinary team of 8 doctors consulting in English and Romanian.',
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
    proceduresEyebrow: 'CLINICAL SPECIALTIES',
    proceduresTitle: 'Treatments & Specialties',
    proceduresSub:
      'Dedicated pages for every clinical specialty, focused on Aesthetic Dentistry and Implantology.',
    allTreatmentsCta: 'Explore all 10 specialties',
    learnMore: 'Learn More',
    techStripEyebrow: 'TECHNOLOGY & DIGITAL DENTISTRY',
    techStripTitle: 'Integrated Clinical Workflow & EU Modernization Program',
    techStripBody:
      'Explore our digital diagnostic systems, in-house laboratory, and illustrative patient-education procedure videos.',
    techStripCta: 'Explore Technology Section',
    videoLibraryCta: 'Video Library (6 guides)',
    teamEyebrow: 'OUR DOCTORS',
    teamTitle: 'Multidisciplinary Team (8 Doctors)',
    teamSub:
      'All 8 doctors consult in English and Romanian (plus French & Spanish with Dr. Radu-Eremia Opran).',
    teamCta: 'View all 8 doctors',
    founderEyebrow: 'ESTABLISHED IN 2000 • ROMANIA & FRANCE',
    founderTitle: 'Dr. Radu-Eremia Opran — Clinical Practice in Romania & France',
    founderBody:
      'With over 30 years of clinical experience since graduating in 1994 and active practice in France, Dr. Radu-Eremia Opran leads the team alongside Dr. Adriana-Ioana Sterie. Reach us via phone and WhatsApp (+40 721 842 904), Mon–Fri 09:00–20:00.',
    founderBadges: ['English · Français · Română · Español', 'Dual Practice RO & FR'],
    founderBookCta: 'Request Consultation',
    galleryEyebrow: 'OUR FACILITY',
    galleryTitle: 'Inside Our Clinic',
    gallerySub: 'Modern treatment suites, digital radiology, and our central Bucharest facility.',
    galleryCta: 'Visit Photo Gallery',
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
    contactEyebrow: 'LOCATION & CONTACT',
    contactTitle: 'Visit Our Bucharest Clinic',
    contactSub: CLINIC_CONTACT.address,
    contactBookCta: 'Schedule a Visit',
    mapTitle: 'Opran Dental Clinic Map — 94 Știrbei Vodă St., Bucharest',
  },
  fr: {
    heroClinicName: 'Clinique Dentaire Opran',
    heroEyebrow: 'BUCAREST • FONDÉE EN 2000',
    heroTitle: 'Esthétique Dentaire & Implantologie au Cœur de Bucarest',
    heroSubtitle:
      'Trois salles de soins modernes, une équipe pluridisciplinaire de 8 médecins et un parcours optimisé pour les patients francophones et internationaux.',
    heroCtaPrimary: 'Rendez-vous / Évaluation initiale',
    heroCtaSecondary: 'Simulateur de Coût',
    heroCtaTariffs: 'Voir nos tarifs',
    heroAlt1: 'Sourire naturel et harmonieux — Clinique Dentaire Opran Bucarest',
    heroAlt2: 'Esthétique dentaire sur mesure — Clinique Dentaire Opran',
    heroAlt3: 'Sourire sain et équilibré — Soins dentaires personnalisés',
    heroTrustStats: [
      { value: '25+ ans', label: 'Fondée en 2000' },
      { value: '8 médecins', label: 'Équipe pluridisciplinaire' },
      { value: '3 en 1', label: 'Clinique · Radio · Labo' },
    ],
    heroBadgeTitle: 'Parcours intégré 3-en-1',
    heroBadgeSub: '94 rue Știrbei Vodă • Parc Cișmigiu',
    introEyebrow: 'CONCEPT INTÉGRÉ OPRAN • 3 EN 1',
    introTitle: 'Parcours 3-en-1 : Votre temps et votre sérénité au cœur de nos soins',
    introBody:
      'Fondée en 2000 et dirigée par le Dr Radu-Eremia Opran avec le Dr Adriana-Ioana Sterie (associée et gérante de la clinique), la Clinique Dentaire Opran réunit une équipe pluridisciplinaire de 8 médecins, un pôle d’imagerie numérique et un laboratoire intégré.',
    pillars: [
      {
        title: '3 Salles de Soins',
        text: 'Équipe pluridisciplinaire de 8 médecins (consultations en roumain et anglais).',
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
    proceduresEyebrow: 'SPÉCIALITÉS CLINIQUES',
    proceduresTitle: 'Traitements & Spécialités',
    proceduresSub:
      'Des pages dédiées à chaque spécialité, avec une priorité clinique en Esthétique Dentaire et Implantologie.',
    allTreatmentsCta: 'Voir nos 10 spécialités',
    learnMore: 'En savoir plus',
    techStripEyebrow: 'TECHNOLOGIE & DENTISTERIE NUMÉRIQUE',
    techStripTitle: 'Équipements intégrés et programme de modernisation européenne',
    techStripBody:
      'Découvrez notre flux numérique, notre laboratoire sur place et nos guides vidéo illustratifs sur les traitements.',
    techStripCta: 'Découvrir nos technologies',
    videoLibraryCta: 'Vidéothèque (6 guides)',
    teamEyebrow: 'NOS PRATICIENS',
    teamTitle: 'Équipe Pluridisciplinaire (8 Médecins)',
    teamSub:
      'Consultations en roumain et anglais — et directement en français avec le Dr Radu-Eremia Opran.',
    teamCta: 'Voir les 8 praticiens',
    founderEyebrow: 'FONDÉE EN 2000 • ROUMANIE & FRANCE',
    founderTitle: 'Dr Radu-Eremia Opran — Pratique clinique en France et en Roumanie',
    founderBody:
      'Exerçant également en France (SEL Dr Radu Opran, La Crèche), le Dr Radu-Eremia Opran coordonne la clinique avec le Dr Adriana-Ioana Sterie et vous accompagne en français pour vos soins d’implantologie et de prothèse à Bucarest.',
    founderBadges: ['Français · English · Română · Español', 'Exercice France & Roumanie'],
    founderBookCta: 'Demander une consultation',
    galleryEyebrow: 'LA CLINIQUE',
    galleryTitle: 'La Clinique en Images',
    gallerySub: 'Salles de soins, radiologie numérique et laboratoire intégré.',
    galleryCta: 'Voir la galerie',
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
    contactEyebrow: 'LOCALISATION & CONTACT',
    contactTitle: 'Nous trouver à Bucarest',
    contactSub: CLINIC_CONTACT.address,
    contactBookCta: 'Prendre rendez-vous',
    mapTitle: 'Carte de la Clinique Dentaire Opran — 94 rue Știrbei Vodă, Bucarest',
  },
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = HOME_COPY[loc]
  const ft = FOOTER_LABELS[loc]
  const procedures = FEATURED_PROCEDURES[loc]
  const featuredDoctors = TEAM_MEMBERS.slice(0, 4)
  const previewGallery = GALLERY_ITEMS.slice(0, 3)

  return (
    <div>
      {/* 1. Editorial Split Hero — Visible Above the Fold on Desktop & Mobile */}
      <section className="relative bg-gradient-to-b from-[#EEF3EF] via-[#FAF9F6] to-[#FAF9F6] pt-5 sm:pt-8 lg:pt-10 pb-12 lg:pb-16 overflow-x-clip">
        <div
          className="pointer-events-none absolute -top-24 right-0 w-[420px] h-[420px] rounded-full bg-[#DCECE4]/50 blur-3xl"
          aria-hidden="true"
        />

        <div className="container relative">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-5 sm:space-y-6">
              <div className="inline-flex items-center gap-2 rounded-full bg-white border border-stone-200/90 px-3.5 py-1.5 shadow-2xs">
                <span className="w-2 h-2 rounded-full bg-[#C8B08E]" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#1B4D3E]">
                  {c.heroClinicName} • {c.heroEyebrow}
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-5xl lg:text-[50px] font-semibold tracking-tight leading-[1.09] text-[#182320]">
                {c.heroTitle}
              </h1>

              <p className="text-base sm:text-lg text-stone-600 leading-relaxed max-w-xl">
                {c.heroSubtitle}
              </p>

              <div className="pt-1 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                <Link
                  href={localizedPath(loc, '/programari')}
                  className="inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#133A2E] text-white font-semibold text-sm px-7 py-3.5 rounded-full transition-all shadow-md hover:shadow-lg"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{c.heroCtaPrimary}</span>
                </Link>
                {SHOW_COST_CALCULATOR_LINKS ? (
                  <Link
                    href={localizedPath(loc, '/calculator-costuri')}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F3F5F2] text-[#1B4D3E] border border-stone-300 font-semibold text-sm px-6 py-3.5 rounded-full transition-colors"
                  >
                    <Calculator className="w-4 h-4" />
                    <span>{c.heroCtaSecondary}</span>
                  </Link>
                ) : (
                  <Link
                    href={localizedPath(loc, '/tarife')}
                    className="inline-flex items-center justify-center gap-2 bg-white hover:bg-[#F3F5F2] text-[#1B4D3E] border border-stone-300 font-semibold text-sm px-6 py-3.5 rounded-full transition-colors"
                  >
                    <span>{c.heroCtaTariffs}</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                )}
              </div>

              {/* Trust Metrics Strip */}
              <div className="pt-4 border-t border-stone-200/80 grid grid-cols-3 gap-4 max-w-lg">
                {c.heroTrustStats.map((stat) => (
                  <div key={stat.value} className="space-y-0.5">
                    <p className="font-display text-lg sm:text-xl font-semibold text-[#1B4D3E]">
                      {stat.value}
                    </p>
                    <p className="text-[11px] sm:text-xs text-stone-600 leading-snug">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Visual Collage */}
            <div className="lg:col-span-6 relative">
              {/* Desktop / Tablet Asymmetric Bento Collage */}
              <div className="hidden sm:grid grid-cols-12 gap-3.5 h-[440px] lg:h-[500px] xl:h-[540px]">
                <div className="col-span-7 h-full min-h-0 rounded-3xl overflow-hidden shadow-md border border-white bg-stone-100">
                  <img
                    src="/images/clinic/hero/smile-1.png"
                    alt={c.heroAlt1}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
                <div className="col-span-5 h-full min-h-0 grid grid-rows-2 gap-3.5">
                  <div className="min-h-0 h-full rounded-3xl overflow-hidden shadow-md border border-white bg-stone-100">
                    <img
                      src="/images/clinic/hero/smile-2.png"
                      alt={c.heroAlt2}
                      className="w-full h-full object-cover object-[50%_20%]"
                    />
                  </div>
                  <div className="min-h-0 h-full rounded-3xl overflow-hidden shadow-md border border-white bg-stone-100">
                    <img
                      src="/images/clinic/hero/smile-3.png"
                      alt={c.heroAlt3}
                      className="w-full h-full object-cover object-[50%_18%]"
                    />
                  </div>
                </div>
              </div>

              {/* Floating Glass Badge (Desktop/Tablet) */}
              <div className="hidden sm:flex items-center gap-3 absolute bottom-4 left-4 bg-white/95 backdrop-blur-md rounded-2xl shadow-lg px-4 py-3 border border-stone-200/80">
                <span className="w-9 h-9 rounded-full bg-[#1B4D3E] text-white flex items-center justify-center shrink-0">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <div>
                  <p className="text-xs font-semibold text-[#182320]">{c.heroBadgeTitle}</p>
                  <p className="text-[11px] text-stone-600">{c.heroBadgeSub}</p>
                </div>
              </div>

              {/* Mobile Compact 3-Panel Horizontal Strip (keeps H1 + CTA above the fold) */}
              <div className="grid sm:hidden grid-cols-3 gap-2.5">
                <div className="rounded-2xl overflow-hidden h-32 shadow-xs border border-white bg-stone-100">
                  <img
                    src="/images/clinic/hero/smile-1.png"
                    alt={c.heroAlt1}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-32 shadow-xs border border-white bg-stone-100">
                  <img
                    src="/images/clinic/hero/smile-2.png"
                    alt={c.heroAlt2}
                    className="w-full h-full object-cover object-[50%_20%]"
                  />
                </div>
                <div className="rounded-2xl overflow-hidden h-32 shadow-xs border border-white bg-stone-100">
                  <img
                    src="/images/clinic/hero/smile-3.png"
                    alt={c.heroAlt3}
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Unified "Conceptul 3 în 1" Editorial & Bento Section */}
      <section className="py-16 lg:py-24 bg-white border-y border-stone-200/70">
        <div className="container max-w-6xl space-y-12">
          <div className="text-center max-w-3xl mx-auto space-y-3.5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
              {c.introEyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182320] leading-tight">
              {c.introTitle}
            </h2>
            <p className="text-stone-600 leading-relaxed text-base">{c.introBody}</p>
          </div>

          {/* Top Row: 3 Photographic 3-in-1 Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {c.journeyCards.map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl overflow-hidden border border-stone-200/80 bg-[#FAF9F6] shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col"
              >
                <div className="aspect-[16/10] overflow-hidden bg-stone-100">
                  <img
                    src={card.img}
                    alt={card.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                  />
                </div>
                <div className="p-5 sm:p-6 space-y-1.5">
                  <h3 className="font-display text-lg font-semibold text-[#1B4D3E]">
                    {card.title}
                  </h3>
                  <p className="text-sm text-stone-600 leading-relaxed">{card.subtitle}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Row: 3 Value Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {c.pillars.map((p, idx) => (
              <div
                key={p.title}
                className="p-6 rounded-2xl bg-[#F3F5F2] border border-stone-200/70 space-y-3"
              >
                <div className="w-10 h-10 rounded-full bg-[#1B4D3E] text-white flex items-center justify-center shadow-2xs">
                  {idx === 0 && <Sparkles className="w-4 h-4" />}
                  {idx === 1 && <ShieldCheck className="w-4 h-4" />}
                  {idx === 2 && <Clock className="w-4 h-4" />}
                </div>
                <h3 className="text-base font-semibold text-[#182320]">{p.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{p.text}</p>
              </div>
            ))}
          </div>

          <div className="flex justify-center">
            <div className="inline-flex items-center gap-2.5 bg-[#FAF9F6] border border-stone-200/90 rounded-full px-6 py-2.5 text-center shadow-2xs">
              <span className="w-1.5 h-1.5 rounded-full bg-[#C8B08E] shrink-0" />
              <p className="text-xs sm:text-sm font-medium text-[#1B4D3E]">{c.journeyFooter}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Procedures Grid (Photographic Light Cards) + Dark Technology Bento */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6]">
        <div className="container max-w-6xl space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200/80 pb-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
                {c.proceduresEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182320]">
                {c.proceduresTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-600 max-w-2xl">{c.proceduresSub}</p>
            </div>
            <Link
              href={localizedPath(loc, '/tratamente')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] hover:text-[#133A2E] bg-white border border-stone-200/90 px-4 py-2 rounded-full shadow-2xs hover:shadow-sm transition-all shrink-0"
            >
              <span>{c.allTreatmentsCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {procedures.map((proc) => {
              const sp = SPECIALTIES.find((item) => item.slug === proc.slug)
              return (
                <Link
                  key={proc.slug}
                  href={localizedPath(loc, `/tratamente/${proc.slug}`)}
                  className="group bg-white border border-stone-200/80 hover:border-[#3D7A66]/60 rounded-2xl overflow-hidden shadow-xs hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 flex flex-col justify-between"
                >
                  <div>
                    <div className="aspect-[16/10] bg-[#F3F5F2] overflow-hidden">
                      {sp?.cardImage?.src && (
                        <img
                          src={sp.cardImage.src}
                          alt={sp.cardImage.alt[loc]}
                          loading="lazy"
                          className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                        />
                      )}
                    </div>
                    <div className="p-5 space-y-2.5">
                      <span
                        className={`inline-flex items-center text-[10px] font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                          proc.featured
                            ? 'bg-[#DCECE4] text-[#133A2E]'
                            : 'bg-[#F3F5F2] text-[#3D7A66]'
                        }`}
                      >
                        {proc.subtitle}
                      </span>
                      <h3 className="font-display text-lg font-semibold text-[#182320] group-hover:text-[#1B4D3E] leading-snug">
                        {proc.title}
                      </h3>
                      <p className="text-sm text-stone-600 leading-relaxed">{proc.description}</p>
                    </div>
                  </div>
                  <div className="px-5 pb-5 pt-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1B4D3E] uppercase tracking-wider">
                      <span>{c.learnMore}</span>
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>

          {/* High-Contrast Dark Emerald Technology Bento Banner */}
          <div className="bg-gradient-to-br from-[#1B4D3E] via-[#154033] to-[#0F2D24] text-white rounded-3xl p-8 sm:p-10 shadow-xl flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 border border-white/10">
            <div className="space-y-2 max-w-2xl">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DCECE4] flex items-center gap-2">
                <Cpu className="w-4 h-4 text-[#C8B08E]" />
                <span>{c.techStripEyebrow}</span>
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-semibold text-white">
                {c.techStripTitle}
              </h3>
              <p className="text-sm sm:text-base text-stone-200 leading-relaxed">
                {c.techStripBody}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={localizedPath(loc, '/tehnologie')}
                className="inline-flex items-center gap-2 bg-white hover:bg-[#DCECE4] text-[#133A2E] text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors shadow-sm"
              >
                <span>{c.techStripCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={localizedPath(loc, '/tehnologie/biblioteca-video')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-xs sm:text-sm font-semibold px-5 py-3 rounded-full transition-colors backdrop-blur-xs"
              >
                <Film className="w-4 h-4 text-[#DCECE4]" />
                <span>{c.videoLibraryCta}</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Medical Team (4/5 Portraits) + Redesigned Founder Split Card */}
      <section className="py-16 lg:py-24 bg-white border-t border-stone-200/70">
        <div className="container max-w-6xl space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-stone-200/80 pb-6">
            <div className="space-y-2">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
                {c.teamEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#182320]">
                {c.teamTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-600">{c.teamSub}</p>
            </div>
            <Link
              href={localizedPath(loc, '/echipa')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1B4D3E] hover:text-[#133A2E] bg-[#FAF9F6] border border-stone-200/90 px-4 py-2 rounded-full shadow-2xs hover:shadow-sm transition-all shrink-0"
            >
              <span>{c.teamCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDoctors.map((member) => (
              <Link
                key={member.name}
                href={localizedPath(loc, '/echipa')}
                className="group border border-stone-200/80 rounded-2xl overflow-hidden bg-[#FAF9F6] shadow-2xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="aspect-[4/5] bg-[#F3F5F2] overflow-hidden">
                  {member.photo ? (
                    <img
                      src={member.photo}
                      alt={member.name}
                      loading="lazy"
                      className="w-full h-full object-cover object-[50%_15%] group-hover:scale-[1.03] transition-transform duration-500"
                    />
                  ) : null}
                </div>
                <div className="p-5 bg-white space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[#182320] group-hover:text-[#1B4D3E]">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-[#3D7A66] leading-snug">
                    {member.role[loc]}
                  </p>
                  {member.languages && (
                    <p className="text-xs text-stone-500">{member.languages[loc]}</p>
                  )}
                </div>
              </Link>
            ))}
          </div>

          {/* Redesigned Founder Spotlight Split Card */}
          <div className="bg-[#F3F5F2] rounded-3xl border border-stone-200/80 overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-center shadow-xs">
            <div className="lg:col-span-4 h-full bg-[#E8EFEA] flex items-center justify-center p-6 sm:p-8">
              <div className="w-56 sm:w-64 lg:w-full max-w-[280px] aspect-[4/5] rounded-2xl overflow-hidden border-4 border-white shadow-md bg-white">
                <img
                  src="/images/clinic/doctors/dr-radu-opran.jpg"
                  alt="Dr. Radu-Eremia Opran"
                  loading="lazy"
                  className="w-full h-full object-cover object-[50%_15%]"
                />
              </div>
            </div>

            <div className="lg:col-span-8 p-7 sm:p-10 lg:p-12 space-y-5">
              <div className="space-y-2.5">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
                  {c.founderEyebrow}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#182320] leading-snug">
                  {c.founderTitle}
                </h3>
                <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
                  {c.founderBody}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {c.founderBadges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#1B4D3E] bg-white border border-stone-200/80 rounded-full px-3.5 py-1.5"
                  >
                    <Languages className="w-3.5 h-3.5 text-[#3D7A66]" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>

              <div className="pt-1 flex flex-wrap gap-3">
                <Link
                  href={localizedPath(loc, '/programari')}
                  className="inline-flex items-center gap-2 px-6 py-3 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-sm font-semibold rounded-full transition-colors shadow-sm"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{c.founderBookCta}</span>
                </Link>
                <a
                  href={CLINIC_CONTACT.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white hover:bg-[#DCECE4]/40 text-[#133A2E] border border-stone-300 text-sm font-semibold rounded-full transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-700" />
                  <span>WhatsApp: {CLINIC_CONTACT.phoneDisplay}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Clinic Gallery Section (Clean Emerald Surface, No Angled Clip-Path) */}
      <section className="bg-[#133A2E] text-white py-16 lg:py-24">
        <div className="container max-w-6xl space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/15 pb-6">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#C8B08E]">
                {c.galleryEyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold text-white">
                {c.galleryTitle}
              </h2>
              <p className="text-sm sm:text-base text-stone-300">{c.gallerySub}</p>
            </div>
            <Link
              href={localizedPath(loc, '/galerie')}
              className="inline-flex items-center gap-2 px-5 py-2.5 border border-white/30 text-white hover:bg-white hover:text-[#133A2E] text-sm font-semibold rounded-full transition-colors shrink-0"
            >
              <span>{c.galleryCta}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {previewGallery.map((item) => (
              <Link
                key={item.src}
                href={localizedPath(loc, '/galerie')}
                className="group relative rounded-2xl overflow-hidden border border-white/15 bg-white/5 shadow-md"
              >
                <div className="aspect-[16/10] overflow-hidden">
                  <img
                    src={item.src}
                    alt={item.label[loc]}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-500"
                  />
                </div>
                <div className="bg-gradient-to-t from-[#0F2D24] via-[#0F2D24]/90 to-transparent px-5 py-3.5">
                  <p className="text-xs sm:text-sm font-medium text-[#DCECE4]">
                    {item.label[loc]}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Mandatory MIV Online Banner (p. 36) */}
      <MivProjectBanner locale={loc} />

      {/* 7. Visit & Location Split */}
      <section className="py-16 lg:py-24 bg-[#FAF9F6]">
        <div className="container max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          <div className="lg:col-span-5 bg-white rounded-3xl p-7 sm:p-9 border border-stone-200/80 shadow-xs flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#3D7A66]">
                  {c.contactEyebrow}
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#182320]">
                  {c.contactTitle}
                </h2>
              </div>

              <ul className="space-y-3.5 text-sm text-stone-700">
                <li className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <span>{c.contactSub}</span>
                </li>
                <li className="flex items-start gap-3">
                  <Clock className="w-4 h-4 text-[#1B4D3E] shrink-0 mt-0.5" />
                  <div className="space-y-0.5">
                    <p>{ft.weekdays}</p>
                    <p className="text-stone-500">{ft.weekend}</p>
                  </div>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                  <a
                    href={CLINIC_CONTACT.phoneHref}
                    className="font-semibold text-[#1B4D3E] hover:underline"
                  >
                    {CLINIC_CONTACT.phoneDisplay}
                  </a>
                </li>
                <li className="flex items-center gap-3">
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
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#1B4D3E] shrink-0" />
                  <a href={CLINIC_CONTACT.emailHref} className="text-[#1B4D3E] hover:underline">
                    {CLINIC_CONTACT.email}
                  </a>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <Link
                href={localizedPath(loc, '/programari')}
                className="w-full inline-flex items-center justify-center gap-2 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-sm font-semibold px-6 py-3.5 rounded-full transition-colors shadow-sm"
              >
                <Calendar className="w-4 h-4" />
                <span>{c.contactBookCta}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ClinicMapCard
              locale={loc}
              title={c.mapTitle}
              heightClass="h-80 sm:h-96 lg:h-full lg:min-h-[380px]"
            />
          </div>
        </div>
      </section>
    </div>
  )
}
