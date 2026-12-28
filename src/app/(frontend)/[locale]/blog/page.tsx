import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import configPromise from '@payload-config'
import { buildLocalePageMetadata } from '@/utilities/localeMetadata'
import { BookOpen, ArrowRight } from 'lucide-react'

const BLOG_COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    readSpecialty: string
    posts: { tag: string; title: string; excerpt: string; specialtySlug: string }[]
  }
> = {
  ro: {
    eyebrow: 'BLOG EDUCAȚIONAL MULTILINGV',
    title: 'Ghiduri & Articole despre Sănătatea Orală',
    subtitle:
      'Resurse educative pe temele specialităților clinicii, redactate pentru informarea corectă a pacienților din țară și din străinătate.',
    readSpecialty: 'Vezi specialitatea asociată',
    posts: [
      {
        tag: 'Implantologie',
        title: 'Cum decurge planificarea unui implant dentar în etape',
        excerpt:
          'De la evaluarea clinică și radiologia digitală la perioada de osteointegrare și coroana realizată în laboratorul propriu.',
        specialtySlug: 'implantologie',
      },
      {
        tag: 'Reabilitare All-on-4 / All-on-6',
        title: 'Reabilitarea completă All-on-4 / All-on-6: ce presupune fiecare vizită',
        excerpt:
          'Organizarea tratamentului pentru pacienții cu edentație totală, de la diagnostic la lucrarea definitivă.',
        specialtySlug: 'reabilitare-all-on-4',
      },
      {
        tag: 'Estetică Dentară',
        title: 'Fațetele ceramice și armonizarea naturală a zâmbetului',
        excerpt:
          'Indicații, preparare minim invazivă și colaborarea directă cu laboratorul dentar pentru o nuanță naturală.',
        specialtySlug: 'estetica-dentara',
      },
      {
        tag: 'Endodonție',
        title: 'De ce este important tratamentul endodontic de precizie',
        excerpt:
          'Cum ajută magnificarea și obturarea tridimensională cu gutapercă la salvarea dinților naturali.',
        specialtySlug: 'endodontie',
      },
    ],
  },
  en: {
    eyebrow: 'MULTILINGUAL PATIENT EDUCATION BLOG',
    title: 'Oral Health Guides & Clinical Articles',
    subtitle:
      'Educational articles organized around our dental specialties to help local and international patients make informed decisions.',
    readSpecialty: 'View related specialty',
    posts: [
      {
        tag: 'Implantology',
        title: 'Planning a Dental Implant in Two Clear Visits to Bucharest',
        excerpt:
          'From initial imaging and implant placement to osseointegration and final crown delivery with our in-house dental lab.',
        specialtySlug: 'implantologie',
      },
      {
        tag: 'Prosthodontics',
        title: 'Zirconia vs. All-Ceramic Crowns: Clinical Indications Explained',
        excerpt:
          'Understanding material selection for natural aesthetics and long-term bite stability.',
        specialtySlug: 'protetica-dentara',
      },
      {
        tag: 'Aesthetic Dentistry',
        title: 'Ceramic Veneers: Conservative Steps to a Balanced Smile',
        excerpt:
          'How chairside shade matching with our technicians ensures lifelike ceramic restorations.',
        specialtySlug: 'estetica-dentara',
      },
      {
        tag: 'Periodontics',
        title: 'Early Signs of Gum Inflammation and Periodontal Care',
        excerpt:
          'Why timely periodontal charting and maintenance protect both natural teeth and implants.',
        specialtySlug: 'parodontologie',
      },
    ],
  },
  fr: {
    eyebrow: 'BLOG ÉDUCATIF MULTILINGUE',
    title: 'Guides Santé Bucco-Dentaire & Conseils',
    subtitle:
      'Articles pédagogiques autour de nos spécialités cliniques pour accompagner les patients francophones avant et après leurs soins.',
    readSpecialty: 'Voir la spécialité associée',
    posts: [
      {
        tag: 'Implantologie',
        title: 'Préparer votre traitement implantaire à Bucarest depuis la France',
        excerpt:
          'Évaluation préliminaire à distance en français avec le Dr Radu-Eremia Opran, planification et coordination au laboratoire.',
        specialtySlug: 'implantologie',
      },
      {
        tag: 'Esthétique & Prothèse',
        title: 'Facettes céramiques et couronnes zircone : quelles indications ?',
        excerpt:
          'Comment choisir une restauration durable et naturelle après un bilan complet.',
        specialtySlug: 'estetica-dentara',
      },
      {
        tag: 'All-on-4 / All-on-6',
        title: 'Réhabilitation complète All-on-4 / All-on-6 : déroulement des deux étapes',
        excerpt:
          'Comprendre les délais de cicatrisation et la conception de la prothèse fixe sur mesure.',
        specialtySlug: 'reabilitare-all-on-4',
      },
      {
        tag: 'Orthodontie',
        title: 'Aligneurs transparents chez l’adulte : étapes et suivi',
        excerpt:
          'Principes d’alignement progressif et importance de la contention finale.',
        specialtySlug: 'ortodontie',
      },
    ],
  },
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>
}): Promise<Metadata> {
  const { locale } = await params
  const loc: Locale = isValidLocale(locale) ? locale : 'ro'
  const c = BLOG_COPY[loc]
  return buildLocalePageMetadata({
    locale: loc,
    path: '/blog',
    title: c.title,
    description: c.subtitle,
  })
}

export default async function BlogPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = BLOG_COPY[loc]

  let cmsPosts: { slug: string; title: string; tag: string; excerpt: string }[] = []
  if (process.env.DATABASE_URL) {
    try {
      const payload = await getPayload({ config: configPromise })
      const res = await payload.find({
        collection: 'posts',
        locale: loc,
        limit: 12,
        depth: 1,
        where: { _status: { equals: 'published' } },
      })
      cmsPosts = res.docs.map((p) => ({
        slug: p.slug || '',
        title: p.title || '',
        tag:
          Array.isArray(p.categories) && p.categories.length > 0 && typeof p.categories[0] === 'object'
            ? p.categories[0].title || 'Article'
            : 'Blog',
        excerpt: p.meta?.description || '',
      }))
    } catch {
      cmsPosts = []
    }
  }

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-5xl space-y-10">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-2xl">{c.subtitle}</p>
        </div>

        {cmsPosts.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {cmsPosts.map((post) => (
              <Link
                key={post.slug}
                href={`/posts/${post.slug}`}
                className="p-6 rounded-md border border-slate-200 hover:border-[#2E6B5A] bg-white space-y-3 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4F8F77]">
                  <BookOpen className="w-3.5 h-3.5" />
                  {post.tag}
                </span>
                <h2 className="text-xl font-semibold text-[#2E6B5A]">{post.title}</h2>
                {post.excerpt && (
                  <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
                )}
              </Link>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {c.posts.map((post) => (
            <article
              key={post.title}
              className="p-6 rounded-md border border-slate-200 bg-[#F4F7F4]/40 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#4F8F77]">
                  <BookOpen className="w-3.5 h-3.5" />
                  {post.tag}
                </span>
                <h2 className="text-xl font-semibold text-[#2E6B5A]">{post.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed">{post.excerpt}</p>
              </div>
              <Link
                href={localizedPath(loc, `/tratamente/${post.specialtySlug}`)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2E6B5A] hover:text-[#4F8F77] uppercase tracking-wider"
              >
                <span>{c.readSpecialty}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  )
}
