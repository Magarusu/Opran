import React from 'react'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import {
  Plane,
  Video,
  FileCheck2,
  Building2,
  ArrowRight,
  Download,
  CheckSquare,
  Clock,
  MapPin,
  Languages,
} from 'lucide-react'

const COPY: Record<
  Locale,
  {
    eyebrow: string
    title: string
    subtitle: string
    steps: { title: string; body: string }[]
    franceTitle: string
    franceBody: string
    visitsTitle: string
    visits: { label: string; duration: string; detail: string }[]
    recoveryTitle: string
    recoveryItems: string[]
    airportTitle: string
    airportSteps: string[]
    checklistTitle: string
    checklistItems: string[]
    downloadLabel: string
    downloadHref: string
    invoiceNote: string
    cta: string
  }
> = {
  ro: {
    eyebrow: 'TURISM MEDICAL STOMATOLOGIC • BUCUREȘTI',
    title: 'Ghid pentru Pacienții Internaționali',
    subtitle:
      'Organizăm clar fiecare etapă pentru pacienții care călătoresc din Franța, Europa sau diaspora către Clinica Opran din București.',
    steps: [
      {
        title: '1. Consultație Video Preliminară',
        body: 'Evaluare la distanță în RO / EN / FR și analiza radiografiilor existente înainte de călătorie.',
      },
      {
        title: '2. Plan de Tratament & Calendar',
        body: 'Primiți estimarea transparentă a duratei șederii și a etapelor clinice înainte de rezervarea biletelor.',
      },
      {
        title: '3. Tratament Rapid în București (3-în-1)',
        body: 'Clinică centrală (lângă Cișmigiu, ~25–35 min de Otopeni) cu radiologie și laborator propriu.',
      },
      {
        title: '4. Documentație Medicală & Monitorizare',
        body: 'Dosar medical complet, facturi detaliate emise la cerere și urmărire video post-intervenție.',
      },
    ],
    franceTitle: 'Focus dedicat pacienților din Franța',
    franceBody:
      'Dr. Radu-Eremia Opran activează clinic atât în România, cât și în Franța (La Crèche) și asigură consultații directe în limba franceză — facilitând comunicarea medicală de la prima evaluare video până la finalizarea lucrărilor protetice.',
    visitsTitle: 'Organizarea vizitelor succesive',
    visits: [
      {
        label: 'Estetică dentară & Protetică (1 vizită)',
        duration: '5–7 zile lucrătoare',
        detail: 'Pregătire dentară, amprentare, probă în laboratorul propriu și cimentare definitivă într-un singur sejur.',
      },
      {
        label: 'Implantologie & All-on-4 (2 vizite)',
        duration: 'Vizita 1: 3–7 zile • Vizita 2 (după 3–6 luni): 5–7 zile',
        detail: 'Etapa I acoperă chirurgia și lucrarea provizorie; Etapa II finalizează coroanele sau puntea definitivă după osteointegrare.',
      },
    ],
    recoveryTitle: 'Perioada de recuperare & recomandări de zbor',
    recoveryItems: [
      'După igienizări, fațete sau coroane: reluarea activităților și zborul sunt posibile imediat.',
      'După extracții simple sau implanturi fără adiție sinusală: se recomandă de obicei 24–48 de ore de repaus înainte de zbor.',
      'După sinus lift: medicii recomandă așteptarea a 7–14 zile înainte de călătoria cu avionul, conform indicației individuale.',
    ],
    airportTitle: 'Traseul de la Aeroportul Otopeni (OTP) la clinică',
    airportSteps: [
      'Taxi oficial / rideshare (Uber, Bolt) direct către Str. Știrbei Vodă nr. 94: aprox. 25–35 minute.',
      'Tren direct Aeroport Henri Coandă → Gara de Nord (20 min), apoi metrou M1 până la Eroilor sau Izvor (lângă Parcul Cișmigiu).',
      'Repere centrale: 5 minute de mers pe jos de Parcul Cișmigiu și Sala Palatului.',
    ],
    checklistTitle: 'Checklist înainte de călătorie',
    checklistItems: [
      'Radiografie panoramică (OPG) sau CBCT recent transmisă înainte de consultația video;',
      'Lista medicației curente, a alergiilor și a afecțiunilor generale;',
      'Act de identitate / pașaport valabil și asigurare de călătorie;',
      'Confirmarea scrisă a programărilor cu recepția (+40 721 842 904) înainte de achiziția biletelor.',
    ],
    downloadLabel: 'Descarcă checklistul înainte de călătorie (PDF)',
    downloadHref: '/downloads/opran-checklist-calatorie-ro.pdf',
    invoiceNote:
      'Clinica eliberează la cerere documente medicale și facturi detaliate aferente tratamentelor efectuate. Orice demers privind rambursarea cheltuielilor medicale în statul de reședință rămâne în responsabilitatea pacientului și a asigurătorului său.',
    cta: 'Programează consultația video',
  },
  en: {
    eyebrow: 'DENTAL TOURISM IN BUCHAREST',
    title: 'International Patient Journey',
    subtitle:
      'A structured clinical pathway for patients traveling from France, the UK, and across Europe to central Bucharest.',
    steps: [
      {
        title: '1. Preliminary Video Consultation',
        body: 'Remote evaluation in English, French, or Romanian and review of existing X-rays before you travel.',
      },
      {
        title: '2. Transparent Plan & Travel Schedule',
        body: 'Clear written treatment plan, indicative fee breakdown, and exact clinic days before booking flights.',
      },
      {
        title: '3. 3-in-1 Treatment in Central Bucharest',
        body: 'Central clinic near Cișmigiu Park (~25–35 min from OTP Airport) with radiology and on-site dental lab.',
      },
      {
        title: '4. Medical Dossier & Remote Follow-Up',
        body: 'Detailed medical report and itemized invoices provided on request, plus post-op video check-ups.',
      },
    ],
    franceTitle: 'Dedicated Support for French-Speaking Patients',
    franceBody:
      'Dr. Radu-Eremia Opran practices actively in both Romania and France (La Crèche) and consults directly in French—ensuring seamless clinical communication from your initial remote assessment to final prosthetic delivery.',
    visitsTitle: 'Planning Successive Clinic Visits',
    visits: [
      {
        label: 'Aesthetic Veneers & Crowns (1 Trip)',
        duration: '5–7 working days',
        detail: 'Preparation, impressions, chairside shade verification with our in-house lab, and final bonding in one stay.',
      },
      {
        label: 'Implantology & All-on-4 (2 Trips)',
        duration: 'Trip 1: 3–7 days • Trip 2 (after 3–6 months): 5–7 days',
        detail: 'Visit 1 covers implant placement and provisional teeth; Visit 2 delivers the definitive crown or full-arch bridge.',
      },
    ],
    recoveryTitle: 'Recovery & Flight Timing Guidelines',
    recoveryItems: [
      'After hygiene, veneers, or crowns: normal activity and flights are possible immediately.',
      'After simple extractions or standard implants: allow 24–48 hours of rest before flying.',
      'After sinus lift surgery: surgeons typically recommend waiting 7–14 days before flying due to cabin pressure.',
    ],
    airportTitle: 'Getting from Bucharest Airport (OTP) to the Clinic',
    airportSteps: [
      'Direct taxi or rideshare (Uber/Bolt) from Henri Coandă Airport (OTP) to 94 Știrbei Vodă St.: ~25–35 minutes.',
      'Express train from OTP Airport to Gara de Nord (20 min), followed by Metro M1 to Eroilor or Izvor (near Cișmigiu Park).',
      'Walking distance from central Bucharest hotels around Cișmigiu Park and Calea Victoriei.',
    ],
    checklistTitle: 'Pre-Travel Patient Checklist',
    checklistItems: [
      'Recent panoramic X-ray (OPG) or CBCT shared prior to your video consultation;',
      'List of current medications, allergies, and medical conditions;',
      'Valid passport / EU ID card and travel insurance;',
      'Written date confirmation from reception (+40 721 842 904) before purchasing flights.',
    ],
    downloadLabel: 'Download Pre-Travel Checklist (PDF)',
    downloadHref: '/downloads/opran-checklist-calatorie-en.pdf',
    invoiceNote:
      'Itemized invoices and clinical treatment summaries are issued upon request. Any cross-border reimbursement eligibility must be verified directly by the patient with their national health fund or private insurer.',
    cta: 'Book Your Virtual Consultation',
  },
  fr: {
    eyebrow: 'TOURISME DENTAIRE À BUCAREST • ACCUEIL FRANCOPHONE',
    title: 'Parcours Patients Internationaux (France & Europe)',
    subtitle:
      'Un accompagnement médical structuré pour les patients venant de France, de Belgique, de Suisse ou de la diaspora vers notre clinique au centre de Bucarest.',
    steps: [
      {
        title: '1. Téléconsultation Préliminaire en Français',
        body: 'Échange vidéo avec le Dr Radu-Eremia Opran et analyse de votre panoramique dentaire avant votre départ.',
      },
      {
        title: '2. Devis Transparent & Calendrier',
        body: 'Plan de traitement détaillé et durée exacte du séjour à Bucarest validés avant la réservation de votre vol.',
      },
      {
        title: '3. Soins 3-en-1 au Cœur de Bucarest',
        body: 'Clinique centrale (parc Cișmigiu, 25–35 min de l’aéroport OTP) avec radiologie et laboratoire dentaire intégré.',
      },
      {
        title: '4. Dossier Complet & Suivi à Distance',
        body: 'Remise des comptes-rendus médicaux et factures détaillées sur demande, puis suivi post-opératoire en vidéo.',
      },
    ],
    franceTitle: 'Un interlocuteur praticien en France et en Roumanie',
    franceBody:
      'Le Dr Radu-Eremia Opran exerce également comme chirurgien-dentiste en France (SEL Dr Radu Opran, La Crèche). Vous bénéficiez d’un suivi fluide en français à chaque étape de votre prise en charge à Bucarest.',
    visitsTitle: 'Organisation des séjours successifs',
    visits: [
      {
        label: 'Facettes céramiques & Prothèse (1 séjour)',
        duration: '5 à 7 jours ouvrés',
        detail: 'Préparation, empreinte, validation de teinte en direct avec le prothésiste et pose définitive lors d’un unique séjour.',
      },
      {
        label: 'Implantologie & All-on-4 (2 séjours)',
        duration: 'Séjour 1 : 3–7 jours • Séjour 2 (après 3–6 mois) : 5–7 jours',
        detail: 'Le premier séjour réalise la phase chirurgicale et provisoire ; le second finalise la couronne ou le bridge définitif.',
      },
    ],
    recoveryTitle: 'Récupération et délais avant le vol retour',
    recoveryItems: [
      'Après facettes, couronnes ou prophylaxie : reprise immédiate des activités et vol retour possible sans délai.',
      'Après extraction simple ou implant unitaire : un repos de 24 à 48h avant le vol est généralement conseillé.',
      'Après sinus lift : un délai de 7 à 14 jours avant de prendre l’avion est recommandé par le chirurgien.',
    ],
    airportTitle: 'Trajet depuis l’aéroport de Bucarest (OTP)',
    airportSteps: [
      'Taxi officiel ou VTC (Uber / Bolt) depuis l’aéroport Henri Coandă (OTP) jusqu’au 94 rue Știrbei Vodă : env. 25 à 35 min.',
      'Train direct OTP → Gare du Nord (20 min) puis métro M1 jusqu’à Eroilor ou Izvor (à deux pas du Parc Cișmigiu).',
      'Vols directs quotidiens depuis Paris (Beauvais / CDG / Orly) en ~3h.',
    ],
    checklistTitle: 'Checklist avant votre voyage',
    checklistItems: [
      'Radiographie panoramique récente (ou scanner CBCT) transmise avant la téléconsultation ;',
      'Liste de vos médicaments habituels, allergies et antécédents médicaux ;',
      'Carte d’identité ou passeport en cours de validité et assurance voyage ;',
      'Confirmation écrite des dates avec la clinique (+40 721 842 904) avant d’acheter vos billets.',
    ],
    downloadLabel: 'Télécharger la checklist avant voyage (PDF)',
    downloadHref: '/downloads/opran-checklist-calatorie-fr.pdf',
    invoiceNote:
      'La clinique délivre sur demande les factures détaillées et comptes-rendus médicaux des soins réalisés. Les conditions éventuelles de prise en charge dans votre pays de résidence doivent être vérifiées directement auprès de votre caisse ou mutuelle.',
    cta: 'Planifier une téléconsultation en français',
  },
}

export default async function InternationalPatientsPage({
  params,
}: {
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params
  if (!isValidLocale(locale)) notFound()
  const loc = locale as Locale
  const c = COPY[loc]

  return (
    <div className="bg-white py-14 sm:py-20">
      <div className="container max-w-5xl space-y-12">
        <div className="space-y-3 border-b border-slate-200 pb-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
            {c.eyebrow}
          </p>
          <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A]">{c.title}</h1>
          <p className="text-slate-600 max-w-3xl leading-relaxed">{c.subtitle}</p>
        </div>

        {/* 4 Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {c.steps.map((s, idx) => (
            <div
              key={s.title}
              className="p-6 rounded-md bg-[#F4F7F4] border border-slate-200 space-y-2.5"
            >
              <div className="w-9 h-9 rounded-full bg-[#2E6B5A] text-white flex items-center justify-center">
                {idx === 0 && <Video className="w-4 h-4" />}
                {idx === 1 && <Plane className="w-4 h-4" />}
                {idx === 2 && <Building2 className="w-4 h-4" />}
                {idx === 3 && <FileCheck2 className="w-4 h-4" />}
              </div>
              <h2 className="text-lg font-semibold text-[#2E6B5A]">{s.title}</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{s.body}</p>
            </div>
          ))}
        </div>

        {/* France Spotlight */}
        <section className="bg-[#235446] text-white rounded-md p-6 sm:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBE5DA] flex items-center gap-2">
              <Languages className="w-4 h-4" />
              <span>France & Bucarest</span>
            </p>
            <h2 className="text-xl sm:text-2xl font-semibold">{c.franceTitle}</h2>
            <p className="text-sm text-slate-200 leading-relaxed">{c.franceBody}</p>
          </div>
          <Link
            href={localizedPath(loc, '/echipa')}
            className="inline-flex items-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors shrink-0"
          >
            <span>Dr. Radu-Eremia Opran</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </section>

        {/* Successive Visits + Recovery */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
              <Clock className="w-5 h-5 text-[#4F8F77]" />
              <span>{c.visitsTitle}</span>
            </h2>
            <div className="space-y-3">
              {c.visits.map((v) => (
                <div
                  key={v.label}
                  className="p-5 rounded-md border border-slate-200 bg-white space-y-1.5"
                >
                  <p className="text-sm font-semibold text-[#2E6B5A]">{v.label}</p>
                  <p className="text-xs font-semibold text-[#4F8F77]">{v.duration}</p>
                  <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">{v.detail}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="space-y-4">
            <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
              <Plane className="w-5 h-5 text-[#4F8F77]" />
              <span>{c.recoveryTitle}</span>
            </h2>
            <div className="p-5 rounded-md border border-slate-200 bg-[#F4F7F4]/60 space-y-3">
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {c.recoveryItems.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <span className="text-[#4F8F77] font-bold">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>

        {/* Airport Route + Pre-Travel Checklist with PDF Download */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <section className="p-6 rounded-md border border-slate-200 bg-white space-y-4">
            <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
              <MapPin className="w-5 h-5 text-[#4F8F77]" />
              <span>{c.airportTitle}</span>
            </h2>
            <ol className="space-y-2.5 text-sm text-slate-700 leading-relaxed list-decimal pl-5">
              {c.airportSteps.map((step) => (
                <li key={step}>{step}</li>
              ))}
            </ol>
          </section>

          <section className="p-6 rounded-md border border-[#2E6B5A]/30 bg-[#F4F7F4] space-y-4">
            <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-[#4F8F77]" />
              <span>{c.checklistTitle}</span>
            </h2>
            <ul className="space-y-2 text-sm text-slate-700">
              {c.checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="text-[#2E6B5A] font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-2">
              <a
                href={c.downloadHref}
                download
                className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-xs sm:text-sm font-semibold px-4 py-2.5 rounded-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{c.downloadLabel}</span>
              </a>
            </div>
          </section>
        </div>

        <p className="text-xs text-slate-500 border-t border-slate-200 pt-5 leading-relaxed">
          {c.invoiceNote}
        </p>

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
