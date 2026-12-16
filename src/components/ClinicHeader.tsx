'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LOCALES, LOCALE_LABELS, type Locale, localizedPath } from '@/lib/i18n'
import { NAV_LABELS, CLINIC_CONTACT, SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { SPECIALTIES } from '@/data/specialties'
import { TECHNOLOGIES } from '@/data/technologies'
import {
  Menu,
  X,
  Phone,
  Calendar,
  Calculator,
  MessageCircle,
  ChevronDown,
  ArrowRight,
  Sparkles,
  Film,
  Building2,
} from 'lucide-react'

const HEADER_BRAND: Record<
  Locale,
  {
    alt: string
    city: string
    address: string
    clinicMenu: string
    priorityTitle: string
    otherTreatmentsTitle: string
    allTreatmentsLink: string
    techMenuTitle: string
    allTechLink: string
  }
> = {
  ro: {
    alt: 'Clinica Stomatologică Opran',
    city: 'Est. 2000 • București',
    address: 'Str. Știrbei Vodă 94, Sector 1, București',
    clinicMenu: 'Clinica',
    priorityTitle: 'Specialități prioritare',
    otherTreatmentsTitle: 'Toate specialitățile',
    allTreatmentsLink: 'Vezi toate cele 10 specialități',
    techMenuTitle: 'Flux digital & dotări',
    allTechLink: 'Explorează secțiunea Tehnologie',
  },
  en: {
    alt: 'Opran Dental Clinic',
    city: 'Est. 2000 • Bucharest',
    address: '94 Știrbei Vodă St., Sector 1, Bucharest',
    clinicMenu: 'Clinic',
    priorityTitle: 'Core Focus',
    otherTreatmentsTitle: 'All Specialties',
    allTreatmentsLink: 'Explore all 10 specialties',
    techMenuTitle: 'Digital & Clinical Systems',
    allTechLink: 'Explore Technology Overview',
  },
  fr: {
    alt: 'Clinique Dentaire Opran',
    city: 'Fondée en 2000 • Bucarest',
    address: '94 rue Știrbei Vodă, Secteur 1, Bucarest',
    clinicMenu: 'La Clinique',
    priorityTitle: 'Spécialités prioritaires',
    otherTreatmentsTitle: 'Toutes les spécialités',
    allTreatmentsLink: 'Voir nos 10 spécialités',
    techMenuTitle: 'Flux numérique & équipements',
    allTechLink: 'Découvrir nos technologies',
  },
}

export const ClinicHeader: React.FC<{ locale: Locale }> = ({ locale }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<
    'treatments' | 'technology' | 'clinic' | null
  >(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname() || `/${locale}`
  const t = NAV_LABELS[locale]
  const brand = HEADER_BRAND[locale]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const switchLocaleHref = (target: Locale) => {
    const parts = pathname.split('/')
    if (parts.length > 1 && LOCALES.includes(parts[1] as Locale)) {
      parts[1] = target
      return parts.join('/') || `/${target}`
    }
    return `/${target}`
  }

  const prioritySpecialties = SPECIALTIES.filter((sp) => sp.priority)
  const standardSpecialties = SPECIALTIES.filter((sp) => !sp.priority)

  const clinicSubLinks = [
    { label: t.about, href: localizedPath(locale, '/despre-noi') },
    { label: t.gallery, href: localizedPath(locale, '/galerie') },
    { label: t.blog, href: localizedPath(locale, '/blog') },
    { label: t.projectEu, href: localizedPath(locale, '/proiect-ue') },
  ]

  const isTreatmentsActive = pathname.startsWith(localizedPath(locale, '/tratamente'))
  const isTechActive = pathname.startsWith(localizedPath(locale, '/tehnologie'))
  const isClinicActive = clinicSubLinks.some((s) => pathname.startsWith(s.href))

  const navLinkClass = (active: boolean) =>
    `py-1.5 inline-flex items-center gap-1 transition-colors whitespace-nowrap border-b-2 text-[13px] font-medium ${
      active
        ? 'text-[#1B4D3E] border-[#1B4D3E]'
        : 'text-[#182320]/80 border-transparent hover:text-[#1B4D3E] hover:border-[#3D7A66]/40'
    }`

  return (
    <header className="sticky top-0 z-40 w-full">
      {/* Slim Utility Strip (Phone + WhatsApp + Locale Switcher) */}
      <div className="bg-[#133A2E] text-stone-200 text-[11px]">
        <div className="container py-1 sm:py-1.5 flex items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-2.5 sm:gap-4 min-w-0">
            <a
              href={CLINIC_CONTACT.phoneHref}
              className="inline-flex items-center gap-1 sm:gap-1.5 hover:text-white transition-colors font-medium whitespace-nowrap"
            >
              <Phone className="w-3 h-3 text-[#DCECE4] shrink-0" />
              <span>{CLINIC_CONTACT.phoneDisplay}</span>
            </a>
            <a
              href={CLINIC_CONTACT.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-3 h-3 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <span className="hidden lg:inline text-white/25">|</span>
            <span className="hidden lg:inline text-stone-300 truncate">{brand.address}</span>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            {SHOW_COST_CALCULATOR_LINKS && (
              <>
                <Link
                  href={localizedPath(locale, '/calculator-costuri')}
                  className="hidden sm:inline-flex items-center gap-1 text-stone-200 hover:text-white transition-colors"
                >
                  <Calculator className="w-3 h-3 text-[#DCECE4]" />
                  <span>{t.calculator}</span>
                </Link>
                <span className="hidden sm:inline text-white/25">|</span>
              </>
            )}
            <div
              className="inline-flex items-center bg-white/10 rounded-full p-0.5"
              role="group"
              aria-label="Language switcher"
            >
              {LOCALES.map((loc) => (
                <Link
                  key={loc}
                  href={switchLocaleHref(loc)}
                  className={`px-2 sm:px-2.5 py-0.5 rounded-full text-[10px] font-semibold tracking-wider transition-colors ${
                    loc === locale
                      ? 'bg-white text-[#133A2E]'
                      : 'text-stone-200 hover:text-white'
                  }`}
                >
                  {LOCALE_LABELS[loc]}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Frosted White Navigation Bar */}
      <div
        className={`w-full bg-white/90 backdrop-blur-xl border-b border-stone-200/80 transition-shadow duration-300 ${
          scrolled ? 'shadow-[0_6px_28px_rgba(19,58,46,0.08)]' : ''
        }`}
      >
        <div className="container py-2.5 sm:py-3 flex items-center justify-between gap-2 sm:gap-3">
          {/* Clinic Logo (constrained <= EU emblem height per MIV) */}
          <Link
            href={localizedPath(locale, '/')}
            className="flex items-center gap-2 sm:gap-2.5 min-w-0 group"
          >
            <span className="inline-flex items-center justify-center bg-[#F3F5F2] border border-stone-200/80 rounded-lg p-1 shrink-0">
              <img
                src="/brand/sigla-opran-color.svg"
                alt={brand.alt}
                className="h-7 w-auto object-contain"
              />
            </span>
            <div className="leading-tight min-w-0">
              <span className="block text-[11px] sm:text-[13px] font-semibold tracking-wide text-[#182320] uppercase truncate">
                {brand.alt}
              </span>
              <span className="block text-[9px] sm:text-[10px] tracking-[0.14em] text-[#3D7A66] uppercase truncate font-medium">
                {brand.city}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation (7 focused items) */}
          <nav className="hidden xl:flex items-center gap-5 2xl:gap-6">
            {/* 1. Tratamente Mega-Menu */}
            <div className="relative group">
              <Link
                href={localizedPath(locale, '/tratamente')}
                className={navLinkClass(isTreatmentsActive)}
              >
                <span>{t.treatments}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-65 group-hover:rotate-180 transition-transform duration-200" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-3 z-50 w-[560px]">
                <div className="bg-white rounded-2xl shadow-xl border border-stone-200/90 overflow-hidden">
                  <div className="grid grid-cols-12 gap-4 p-5">
                    <div className="col-span-6 space-y-2.5 pr-2 border-r border-stone-100">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3D7A66] flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-[#C8B08E]" />
                        <span>{brand.priorityTitle}</span>
                      </p>
                      <div className="space-y-1.5">
                        {prioritySpecialties.map((sp) => (
                          <Link
                            key={sp.slug}
                            href={localizedPath(locale, `/tratamente/${sp.slug}`)}
                            className="block p-2.5 rounded-xl bg-[#F3F5F2]/70 hover:bg-[#DCECE4]/50 transition-colors group/item"
                          >
                            <p className="text-xs font-semibold text-[#1B4D3E] group-hover/item:text-[#133A2E]">
                              {sp.title[locale]}
                            </p>
                            <p className="text-[11px] text-stone-600 line-clamp-1 mt-0.5">
                              {sp.shortSubtitle[locale]}
                            </p>
                          </Link>
                        ))}
                      </div>
                    </div>

                    <div className="col-span-6 space-y-2">
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-stone-400">
                        {brand.otherTreatmentsTitle}
                      </p>
                      <div className="grid grid-cols-1 gap-0.5">
                        {standardSpecialties.map((sp) => (
                          <Link
                            key={sp.slug}
                            href={localizedPath(locale, `/tratamente/${sp.slug}`)}
                            className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#182320] hover:bg-[#F3F5F2] hover:text-[#1B4D3E] transition-colors"
                          >
                            {sp.title[locale]}
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                  <Link
                    href={localizedPath(locale, '/tratamente')}
                    className="flex items-center justify-between px-5 py-3 bg-[#F3F5F2] hover:bg-[#DCECE4]/50 border-t border-stone-200/70 text-xs font-semibold text-[#1B4D3E] transition-colors"
                  >
                    <span>{brand.allTreatmentsLink}</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

            {/* 2. Tehnologie Dropdown */}
            <div className="relative group">
              <Link
                href={localizedPath(locale, '/tehnologie')}
                className={navLinkClass(isTechActive)}
              >
                <span>{t.technology}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-65 group-hover:rotate-180 transition-transform duration-200" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-3 z-50 w-[460px]">
                <div className="bg-white rounded-2xl shadow-xl border border-stone-200/90 overflow-hidden">
                  <div className="p-4 space-y-2">
                    <p className="px-2 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#3D7A66]">
                      {brand.techMenuTitle}
                    </p>
                    <div className="grid grid-cols-2 gap-1">
                      {TECHNOLOGIES.map((tech) => (
                        <Link
                          key={tech.slug}
                          href={localizedPath(locale, `/tehnologie/${tech.slug}`)}
                          className="px-2.5 py-2 rounded-xl text-xs font-medium text-[#182320] hover:bg-[#F3F5F2] hover:text-[#1B4D3E] transition-colors"
                        >
                          {tech.shortLabel[locale]}
                        </Link>
                      ))}
                    </div>
                  </div>
                  <div className="grid grid-cols-2 border-t border-stone-200/70 bg-[#F3F5F2]">
                    <Link
                      href={localizedPath(locale, '/tehnologie')}
                      className="flex items-center justify-between px-4 py-3 text-xs font-semibold text-[#1B4D3E] hover:bg-[#DCECE4]/50 transition-colors border-r border-stone-200/70"
                    >
                      <span>{brand.allTechLink}</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                    <Link
                      href={localizedPath(locale, '/tehnologie/biblioteca-video')}
                      className="flex items-center justify-between px-4 py-3 text-xs font-semibold text-[#133A2E] hover:bg-[#DCECE4]/50 transition-colors"
                    >
                      <span className="inline-flex items-center gap-1.5">
                        <Film className="w-3.5 h-3.5 text-[#3D7A66]" />
                        <span>{t.videoLibrary}</span>
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            {/* 3. Echipa */}
            <Link
              href={localizedPath(locale, '/echipa')}
              className={navLinkClass(pathname.startsWith(localizedPath(locale, '/echipa')))}
            >
              {t.team}
            </Link>

            {/* 4. Tarife */}
            <Link
              href={localizedPath(locale, '/tarife')}
              className={navLinkClass(pathname.startsWith(localizedPath(locale, '/tarife')))}
            >
              {t.tariffs}
            </Link>

            {/* 5. Pacienți internaționali */}
            <Link
              href={localizedPath(locale, '/pacienti-internationali')}
              className={navLinkClass(
                pathname.startsWith(localizedPath(locale, '/pacienti-internationali')),
              )}
            >
              {t.international}
            </Link>

            {/* 6. Clinica Dropdown */}
            <div className="relative group">
              <Link
                href={localizedPath(locale, '/despre-noi')}
                className={navLinkClass(isClinicActive)}
              >
                <span>{brand.clinicMenu}</span>
                <ChevronDown className="w-3.5 h-3.5 opacity-65 group-hover:rotate-180 transition-transform duration-200" />
              </Link>
              <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-3 z-50 w-56">
                <div className="bg-white rounded-2xl shadow-xl border border-stone-200/90 p-2 space-y-0.5">
                  {clinicSubLinks.map((sub) => (
                    <Link
                      key={sub.href}
                      href={sub.href}
                      className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-medium text-[#182320] hover:bg-[#F3F5F2] hover:text-[#1B4D3E] transition-colors"
                    >
                      {sub.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            {/* 7. Contact */}
            <Link
              href={localizedPath(locale, '/contact')}
              className={navLinkClass(pathname.startsWith(localizedPath(locale, '/contact')))}
            >
              {t.contact}
            </Link>
          </nav>

          {/* Right Controls: Primary Pill CTA + Hamburger */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={localizedPath(locale, '/programari')}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#1B4D3E] hover:bg-[#133A2E] text-white text-xs font-semibold px-4.5 py-2.5 rounded-full transition-colors shadow-xs whitespace-nowrap"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>{t.bookCta}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 rounded-full text-[#182320] hover:bg-[#F3F5F2] transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-[#FAF9F6] border-t border-stone-200/80 max-h-[75vh] overflow-y-auto shadow-xl">
            <div className="container py-4 flex flex-col gap-1.5">
              {/* Tratamente Accordion */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <Link
                    href={localizedPath(locale, '/tratamente')}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2] flex-1"
                  >
                    {t.treatments}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection((prev) => (prev === 'treatments' ? null : 'treatments'))
                    }
                    className="p-2 text-[#1B4D3E] hover:bg-[#F3F5F2] rounded-full"
                    aria-label={`Expand ${t.treatments}`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileSection === 'treatments' ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                {mobileSection === 'treatments' && (
                  <div className="pl-4 pb-2 flex flex-col gap-1 border-l-2 border-[#DCECE4] ml-3">
                    {SPECIALTIES.map((sp) => (
                      <Link
                        key={sp.slug}
                        href={localizedPath(locale, `/tratamente/${sp.slug}`)}
                        onClick={() => setMobileOpen(false)}
                        className="py-1.5 px-2.5 text-xs text-stone-700 hover:text-[#1B4D3E] rounded-lg hover:bg-[#F3F5F2]"
                      >
                        {sp.title[locale]}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* Tehnologie Accordion */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <Link
                    href={localizedPath(locale, '/tehnologie')}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2] flex-1"
                  >
                    {t.technology}
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection((prev) => (prev === 'technology' ? null : 'technology'))
                    }
                    className="p-2 text-[#1B4D3E] hover:bg-[#F3F5F2] rounded-full"
                    aria-label={`Expand ${t.technology}`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileSection === 'technology' ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                {mobileSection === 'technology' && (
                  <div className="pl-4 pb-2 flex flex-col gap-1 border-l-2 border-[#DCECE4] ml-3">
                    {TECHNOLOGIES.map((tech) => (
                      <Link
                        key={tech.slug}
                        href={localizedPath(locale, `/tehnologie/${tech.slug}`)}
                        onClick={() => setMobileOpen(false)}
                        className="py-1.5 px-2.5 text-xs text-stone-700 hover:text-[#1B4D3E] rounded-lg hover:bg-[#F3F5F2]"
                      >
                        {tech.shortLabel[locale]}
                      </Link>
                    ))}
                    <Link
                      href={localizedPath(locale, '/tehnologie/biblioteca-video')}
                      onClick={() => setMobileOpen(false)}
                      className="py-1.5 px-2.5 text-xs font-semibold text-[#1B4D3E] rounded-lg hover:bg-[#F3F5F2]"
                    >
                      {t.videoLibrary}
                    </Link>
                  </div>
                )}
              </div>

              <Link
                href={localizedPath(locale, '/echipa')}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2]"
              >
                {t.team}
              </Link>
              <Link
                href={localizedPath(locale, '/tarife')}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2]"
              >
                {t.tariffs}
              </Link>
              <Link
                href={localizedPath(locale, '/pacienti-internationali')}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2]"
              >
                {t.international}
              </Link>

              {/* Clinica Accordion */}
              <div className="space-y-1">
                <div className="flex items-center justify-between">
                  <Link
                    href={localizedPath(locale, '/despre-noi')}
                    onClick={() => setMobileOpen(false)}
                    className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2] flex-1 inline-flex items-center gap-2"
                  >
                    <Building2 className="w-4 h-4 text-[#3D7A66]" />
                    <span>{brand.clinicMenu}</span>
                  </Link>
                  <button
                    type="button"
                    onClick={() =>
                      setMobileSection((prev) => (prev === 'clinic' ? null : 'clinic'))
                    }
                    className="p-2 text-[#1B4D3E] hover:bg-[#F3F5F2] rounded-full"
                    aria-label={`Expand ${brand.clinicMenu}`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${mobileSection === 'clinic' ? 'rotate-180' : ''}`}
                    />
                  </button>
                </div>
                {mobileSection === 'clinic' && (
                  <div className="pl-4 pb-2 flex flex-col gap-1 border-l-2 border-[#DCECE4] ml-3">
                    {clinicSubLinks.map((sub) => (
                      <Link
                        key={sub.href}
                        href={sub.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-1.5 px-2.5 text-xs text-stone-700 hover:text-[#1B4D3E] rounded-lg hover:bg-[#F3F5F2]"
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href={localizedPath(locale, '/contact')}
                onClick={() => setMobileOpen(false)}
                className="py-2 px-3 rounded-xl text-sm font-medium text-[#182320] hover:bg-[#F3F5F2]"
              >
                {t.contact}
              </Link>

              {/* Contact & CTAs in Drawer */}
              <div className="pt-3 mt-2 border-t border-stone-200 flex flex-col gap-2.5">
                <div className="flex items-center justify-between text-xs px-2 text-stone-600">
                  <a href={CLINIC_CONTACT.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-[#1B4D3E]">
                    <Phone className="w-3.5 h-3.5" />
                    <span>{CLINIC_CONTACT.phoneDisplay}</span>
                  </a>
                  <a
                    href={CLINIC_CONTACT.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-emerald-700"
                  >
                    <MessageCircle className="w-3.5 h-3.5" />
                    <span>WhatsApp</span>
                  </a>
                </div>
                {SHOW_COST_CALCULATOR_LINKS && (
                  <Link
                    href={localizedPath(locale, '/calculator-costuri')}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 px-4 rounded-full border border-stone-300 bg-white text-[#182320] text-sm font-medium text-center"
                  >
                    {t.calculator}
                  </Link>
                )}
                <Link
                  href={localizedPath(locale, '/programari')}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 px-4 rounded-full bg-[#1B4D3E] text-white text-sm font-semibold text-center shadow-sm"
                >
                  {t.bookCta}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  )
}
