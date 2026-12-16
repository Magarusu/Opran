import React from 'react'
import Link from 'next/link'
import { type Locale, localizedPath } from '@/lib/i18n'
import { NAV_LABELS, FOOTER_LABELS, CLINIC_CONTACT, SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { CookieSettingsButton } from '@/components/CookieSettingsButton'
import { MapPin, Phone, Mail, Clock, MessageCircle } from 'lucide-react'

const CLINIC_ALT: Record<Locale, string> = {
  ro: 'Clinica Stomatologică Opran',
  en: 'Opran Dental Clinic',
  fr: 'Clinique Dentaire Opran',
}

/**
 * Structured multi-column clinic footer.
 * MIV compliance: ZERO developer/agency attribution ("Website realizat de...") anywhere in footer.
 */
export const ClinicFooter: React.FC<{ locale: Locale }> = ({ locale }) => {
  const nav = NAV_LABELS[locale]
  const ft = FOOTER_LABELS[locale]

  return (
    <footer className="bg-[#0F2D24] text-stone-200 border-t border-white/10">
      <div className="container py-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Col 1: Brand & Philosophy */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center justify-center bg-white rounded-lg p-1.5 shrink-0 shadow-xs">
              <img
                src="/brand/sigla-opran-color.svg"
                alt={CLINIC_ALT[locale]}
                className="h-8 w-auto object-contain"
              />
            </span>
            <div>
              <p className="font-semibold text-white tracking-wide uppercase text-sm">
                {CLINIC_ALT[locale]}
              </p>
              <p className="text-xs text-[#DCECE4]">{ft.foundedLabel}</p>
            </div>
          </div>
          <p className="text-sm text-stone-300 leading-relaxed">{ft.tagline}</p>
          <div className="pt-2">
            <Link
              href={localizedPath(locale, '/proiect-ue')}
              className="inline-flex items-center gap-2 text-xs text-[#DCECE4] hover:text-white underline underline-offset-4"
            >
              {ft.euProjectLink}
            </Link>
          </div>
        </div>

        {/* Col 2: Quick Links */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B08E] mb-4">
            {ft.navigationTitle}
          </h3>
          <ul className="space-y-2.5 text-sm text-stone-300">
            <li>
              <Link href={localizedPath(locale, '/despre-noi')} className="hover:text-white transition-colors">
                {nav.about}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(locale, '/tratamente')} className="hover:text-white transition-colors">
                {nav.treatments}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(locale, '/tehnologie')} className="hover:text-white transition-colors">
                {nav.technology}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(locale, '/echipa')} className="hover:text-white transition-colors">
                {nav.team}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(locale, '/galerie')} className="hover:text-white transition-colors">
                {nav.gallery}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(locale, '/blog')} className="hover:text-white transition-colors">
                {nav.blog}
              </Link>
            </li>
            <li>
              <Link href={localizedPath(locale, '/tarife')} className="hover:text-white transition-colors">
                {nav.tariffs}
              </Link>
            </li>
            {SHOW_COST_CALCULATOR_LINKS && (
              <li>
                <Link
                  href={localizedPath(locale, '/calculator-costuri')}
                  className="hover:text-white transition-colors"
                >
                  {nav.calculator}
                </Link>
              </li>
            )}
            <li>
              <Link href={localizedPath(locale, '/programari')} className="hover:text-white transition-colors">
                {nav.bookCta}
              </Link>
            </li>
          </ul>
        </div>

        {/* Col 3: Contact & Location */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B08E] mb-4">
            {ft.contactTitle}
          </h3>
          <ul className="space-y-3 text-sm text-stone-300">
            <li className="flex items-start gap-2.5">
              <MapPin className="w-4 h-4 text-[#DCECE4] shrink-0 mt-0.5" />
              <span>{ft.addressDisplay}</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone className="w-4 h-4 text-[#DCECE4] shrink-0" />
              <a href={CLINIC_CONTACT.phoneHref} className="hover:text-white transition-colors">
                {CLINIC_CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
              <a
                href={CLINIC_CONTACT.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-white transition-colors"
              >
                WhatsApp: {CLINIC_CONTACT.phoneDisplay}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail className="w-4 h-4 text-[#DCECE4] shrink-0" />
              <a href={CLINIC_CONTACT.emailHref} className="hover:text-white break-all transition-colors">
                {CLINIC_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Col 4: Schedule & Legal */}
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C8B08E] mb-4">
            {ft.hoursTitle}
          </h3>
          <div className="flex items-start gap-2.5 text-sm text-stone-300 mb-5">
            <Clock className="w-4 h-4 text-[#DCECE4] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <p>{ft.weekdays}</p>
              <p>{ft.weekend}</p>
            </div>
          </div>
          <div className="text-xs text-stone-300 space-y-2 border-t border-white/10 pt-4">
            <p className="text-stone-400 font-medium">CLINICA STOMATOLOGICA OPRAN S.R.L.</p>
            <p className="text-stone-400">CUI: 12864043 • J2000003182404</p>
            <div className="pt-1 flex flex-col gap-1.5">
              <Link
                href={localizedPath(locale, '/politica-de-confidentialitate')}
                className="hover:text-white underline underline-offset-4"
              >
                {ft.privacyLink}
              </Link>
              <Link
                href={localizedPath(locale, '/politica-de-cookies')}
                className="hover:text-white underline underline-offset-4"
              >
                {ft.cookiesLink}
              </Link>
              <CookieSettingsButton label={ft.cookieSettingsBtn} />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal Bar (No agency/developer credit per MIV p. 23 & p. 39) */}
      <div className="bg-[#0A211A] border-t border-white/10">
        <div className="container py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-stone-400">
          <p>© {new Date().getFullYear()} CLINICA STOMATOLOGICA OPRAN S.R.L. {ft.rights}</p>
          <p className="text-stone-400">{ft.euNotice}</p>
        </div>
      </div>
    </footer>
  )
}
