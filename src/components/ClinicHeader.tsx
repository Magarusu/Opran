'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LOCALES, LOCALE_LABELS, type Locale, localizedPath } from '@/lib/i18n'
import { NAV_LABELS, CLINIC_CONTACT, SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { SPECIALTIES } from '@/data/specialties'
import { TECHNOLOGIES } from '@/data/technologies'
import { MivHeaderBand } from './MivHeaderBand'
import { FacebookIcon, InstagramIcon } from './SocialIcons'
import { Menu, X, Phone, Video, Calculator, MessageCircle, ChevronDown } from 'lucide-react'

const HEADER_BRAND: Record<Locale, { alt: string; city: string; address: string }> = {
  ro: {
    alt: 'Clinica Stomatologică Opran',
    city: 'Est. 2000 • București',
    address: 'Str. Știrbei Vodă 94, Sector 1, București',
  },
  en: {
    alt: 'Opran Dental Clinic',
    city: 'Est. 2000 • Bucharest',
    address: '94 Știrbei Vodă St., Sector 1, Bucharest',
  },
  fr: {
    alt: 'Clinique Dentaire Opran',
    city: 'Fondée en 2000 • Bucarest',
    address: '94 rue Știrbei Vodă, Secteur 1, Bucarest',
  },
}

export const ClinicHeader: React.FC<{ locale: Locale }> = ({ locale }) => {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [mobileSection, setMobileSection] = useState<'treatments' | 'technology' | null>(null)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname() || `/${locale}`
  const t = NAV_LABELS[locale]
  const brand = HEADER_BRAND[locale]

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48)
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

  const navItems: {
    label: string
    href: string
    dropdown?: 'treatments' | 'technology'
  }[] = [
    { label: t.home, href: localizedPath(locale, '/') },
    { label: t.about, href: localizedPath(locale, '/despre-noi') },
    { label: t.treatments, href: localizedPath(locale, '/tratamente'), dropdown: 'treatments' },
    { label: t.technology, href: localizedPath(locale, '/tehnologie'), dropdown: 'technology' },
    { label: t.team, href: localizedPath(locale, '/echipa') },
    { label: t.tariffs, href: localizedPath(locale, '/tarife') },
    { label: t.international, href: localizedPath(locale, '/pacienti-internationali') },
    { label: t.projectEu, href: localizedPath(locale, '/proiect-ue') },
    { label: t.contact, href: localizedPath(locale, '/contact') },
  ]

  return (
    <header className="w-full z-40">
      {/* Mandatory MIV PR BI 2021-2027 Band (scrolls away naturally; always visible at top on load) */}
      <MivHeaderBand locale={locale} />

      {/* Sticky Navigation Bar */}
      <div
        className={`w-full transition-shadow duration-300 bg-[#2E6B5A] text-white ${
          scrolled ? 'fixed top-0 left-0 right-0 shadow-lg z-50' : 'relative'
        }`}
      >
        {/* Top Utility Strip */}
        <div className="border-b border-white/10 bg-[#235446]/60">
          <div className="container py-1.5 flex items-center justify-between text-xs">
            <div className="flex items-center gap-3 sm:gap-4 text-slate-200">
              <a
                href={CLINIC_CONTACT.phoneHref}
                className="inline-flex items-center gap-1.5 hover:text-[#CBE5DA] transition-colors font-medium"
              >
                <Phone className="w-3.5 h-3.5 text-[#CBE5DA]" />
                <span>{CLINIC_CONTACT.phoneDisplay}</span>
              </a>
              <a
                href={CLINIC_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-emerald-300 hover:text-emerald-200 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </a>
              <span className="hidden md:inline text-white/30">|</span>
              <span className="hidden md:inline text-slate-300">{brand.address}</span>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden sm:flex items-center gap-2.5 text-slate-200">
                <a
                  href={CLINIC_CONTACT.facebookHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="hover:text-[#CBE5DA] transition-colors"
                >
                  <FacebookIcon className="w-3.5 h-3.5" />
                </a>
                <a
                  href={CLINIC_CONTACT.instagramHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="hover:text-[#CBE5DA] transition-colors"
                >
                  <InstagramIcon className="w-3.5 h-3.5" />
                </a>
              </div>
              <span className="hidden sm:inline text-white/25">|</span>
              {SHOW_COST_CALCULATOR_LINKS && (
                <>
                  <Link
                    href={localizedPath(locale, '/calculator-costuri')}
                    className="hidden sm:inline-flex items-center gap-1 text-slate-200 hover:text-[#CBE5DA] transition-colors"
                  >
                    <Calculator className="w-3.5 h-3.5 text-[#CBE5DA]" />
                    <span>{t.calculator}</span>
                  </Link>
                  <span className="hidden sm:inline text-white/25">|</span>
                </>
              )}
              {/* Language Switcher RO / EN / FR */}
              <div className="flex items-center gap-1" role="group" aria-label="Language switcher">
                {LOCALES.map((loc) => (
                  <Link
                    key={loc}
                    href={switchLocaleHref(loc)}
                    className={`px-2 py-0.5 rounded text-[11px] font-semibold tracking-wider transition-colors ${
                      loc === locale
                        ? 'bg-[#4F8F77] text-white'
                        : 'text-slate-300 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {LOCALE_LABELS[loc]}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Main Navigation Row */}
        <div className="container py-3 flex items-center justify-between gap-3">
          {/* Clinic Logo — constrained <= EU emblem height per MIV */}
          <Link
            href={localizedPath(locale, '/')}
            className="flex items-center gap-2 shrink-0 group"
          >
            <span className="inline-flex items-center justify-center bg-white rounded-sm p-1 shrink-0 shadow-xs">
              <img
                src="/brand/sigla-opran-color.svg"
                alt={brand.alt}
                className="h-7 w-auto object-contain"
              />
            </span>
            <div className="leading-tight">
              <span className="block text-xs sm:text-[13px] font-semibold tracking-wide text-white uppercase whitespace-nowrap">
                {brand.alt}
              </span>
              <span className="block text-[10px] tracking-[0.14em] text-[#CBE5DA] uppercase whitespace-nowrap">
                {brand.city}
              </span>
            </div>
          </Link>

          {/* Desktop Nav (9 Main Items with Dropdowns on Tratamente & Tehnologie) */}
          <nav className="hidden xl:flex items-center gap-2 2xl:gap-3.5 text-[12px] font-medium">
            {navItems.map((item) => {
              const active =
                pathname === item.href ||
                (item.dropdown && pathname.startsWith(item.href + '/'))

              if (!item.dropdown) {
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`py-1 transition-colors whitespace-nowrap border-b-2 ${
                      active
                        ? 'text-white border-[#CBE5DA]'
                        : 'text-slate-200 border-transparent hover:text-white hover:border-[#4F8F77]'
                    }`}
                  >
                    {item.label}
                  </Link>
                )
              }

              const subLinks =
                item.dropdown === 'treatments'
                  ? SPECIALTIES.map((sp) => ({
                      label: sp.title[locale],
                      href: localizedPath(locale, `/tratamente/${sp.slug}`),
                    }))
                  : [
                      ...TECHNOLOGIES.map((tech) => ({
                        label: tech.shortLabel[locale],
                        href: localizedPath(locale, `/tehnologie/${tech.slug}`),
                      })),
                      {
                        label: t.videoLibrary,
                        href: localizedPath(locale, '/tehnologie/biblioteca-video'),
                      },
                    ]

              return (
                <div key={item.href} className="relative group">
                  <Link
                    href={item.href}
                    className={`py-1 inline-flex items-center gap-1 transition-colors whitespace-nowrap border-b-2 ${
                      active
                        ? 'text-white border-[#CBE5DA]'
                        : 'text-slate-200 border-transparent hover:text-white hover:border-[#4F8F77]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown className="w-3.5 h-3.5 opacity-80" />
                  </Link>
                  <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-all duration-150 absolute left-0 top-full pt-2 z-50 w-64">
                    <div className="bg-white text-slate-800 rounded-md shadow-xl border border-slate-200 py-2">
                      {subLinks.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className="block px-4 py-2 text-xs font-medium text-slate-700 hover:bg-[#F4F7F4] hover:text-[#2E6B5A] transition-colors"
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </nav>

          {/* Primary CTA + Mobile Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <Link
              href={localizedPath(locale, '/programari')}
              className="hidden sm:inline-flex items-center gap-1.5 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-xs font-semibold px-3.5 py-2 rounded-sm transition-colors shadow-sm whitespace-nowrap"
            >
              <Video className="w-3.5 h-3.5" />
              <span>{t.bookCta}</span>
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              className="xl:hidden p-2 rounded hover:bg-white/10 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="xl:hidden bg-[#235446] border-t border-white/10 max-h-[75vh] overflow-y-auto">
            <div className="container py-4 flex flex-col gap-1.5">
              {navItems.map((item) => {
                if (!item.dropdown) {
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="py-2 px-3 rounded text-sm text-slate-100 hover:bg-white/10 transition-colors"
                    >
                      {item.label}
                    </Link>
                  )
                }

                const isExpanded = mobileSection === item.dropdown
                const subLinks =
                  item.dropdown === 'treatments'
                    ? SPECIALTIES.map((sp) => ({
                        label: sp.title[locale],
                        href: localizedPath(locale, `/tratamente/${sp.slug}`),
                      }))
                    : [
                        ...TECHNOLOGIES.map((tech) => ({
                          label: tech.shortLabel[locale],
                          href: localizedPath(locale, `/tehnologie/${tech.slug}`),
                        })),
                        {
                          label: t.videoLibrary,
                          href: localizedPath(locale, '/tehnologie/biblioteca-video'),
                        },
                      ]

                return (
                  <div key={item.href} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="py-2 px-3 rounded text-sm text-slate-100 hover:bg-white/10 flex-1"
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() =>
                          setMobileSection((prev) =>
                            prev === item.dropdown ? null : item.dropdown!,
                          )
                        }
                        className="p-2 text-[#CBE5DA] hover:bg-white/10 rounded"
                        aria-label={`Expand ${item.label}`}
                      >
                        <ChevronDown
                          className={`w-4 h-4 transition-transform ${isExpanded ? 'rotate-180' : ''}`}
                        />
                      </button>
                    </div>
                    {isExpanded && (
                      <div className="pl-5 pb-2 flex flex-col gap-1 border-l border-white/15 ml-3">
                        {subLinks.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className="py-1.5 px-2.5 text-xs text-slate-200 hover:text-white rounded hover:bg-white/10"
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
              <div className="pt-2 mt-2 border-t border-white/10 flex flex-col gap-2">
                {SHOW_COST_CALCULATOR_LINKS && (
                  <Link
                    href={localizedPath(locale, '/calculator-costuri')}
                    onClick={() => setMobileOpen(false)}
                    className="py-2.5 px-4 rounded bg-white/10 text-white text-sm font-medium text-center"
                  >
                    {t.calculator}
                  </Link>
                )}
                <Link
                  href={localizedPath(locale, '/programari')}
                  onClick={() => setMobileOpen(false)}
                  className="py-2.5 px-4 rounded bg-[#4F8F77] text-white text-sm font-semibold text-center"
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
