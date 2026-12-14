import React from 'react'
import type { Metadata } from 'next'
import Link from 'next/link'
import { isValidLocale, localizedPath, type Locale } from '@/lib/i18n'
import { notFound } from 'next/navigation'
import { CLINIC_CONTACT, SHOW_COST_CALCULATOR_LINKS } from '@/data/clinic-content'
import { getServerSideURL } from '@/utilities/getURL'
import {
  ArrowRight,
  Building2,
  Calculator,
  Calendar,
  CheckSquare,
  Clock,
  Download,
  FileCheck2,
  Hotel,
  Info,
  Languages,
  MapPin,
  MessageSquare,
  Phone,
  Plane,
  ShieldAlert,
  Stethoscope,
  TrainFront,
} from 'lucide-react'

interface InternationalCopy {
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  tagline: string
  introParagraphs: string[]
  heroCtaPrimary: string
  heroCtaSecondary: string
  heroImageAlt: string
  illustrativeBadge: string
  journeyTitle: string
  journeySteps: { number: string; title: string; body: string }[]
  franceEyebrow: string
  franceTitle: string
  franceParagraphs: string[]
  francePortraitAlt: string
  franceCta: string
  visitsTitle: string
  aestheticVisit: {
    title: string
    duration: string
    subtitle: string
    image: string
    imageAlt: string
    steps: string[]
  }
  implantVisit: {
    title: string
    badge: string
    subtitle: string
    image: string
    imageAlt: string
    phases: { label: string; duration: string; detail: string }[]
    validationNote: string
  }
  visitsDisclaimer: string
  recoveryTitle: string
  recoveryParagraphs: string[]
  travelTitle: string
  travelIntro: string
  airportTitle: string
  airportBullets: string[]
  accommodationTitle: string
  accommodationParagraphs: string[]
  clinicFacadeAlt: string
  checklistTitle: string
  checklistIntro: string
  checklistItems: string[]
  checklistContactPrefix: string
  downloadLabel: string
  downloadHref: string
  reimbursementTitle: string
  reimbursementParagraphs: string[]
  closingTitle: string
  closingParagraphs: string[]
  closingCtaPrimary: string
  closingCtaSecondary: string
  closingCtaContact: string
}

const COPY: Record<Locale, InternationalCopy> = {
  ro: {
    metaTitle: 'Tratamente Stomatologice în România — Ghid Pacienți Internaționali | Clinica Stomatologică Opran',
    metaDescription:
      'Ghid complet pentru pacienții din Franța, Europa și diaspora: parcurs medical în 4 pași, planificarea vizitelor, recuperare, transfer Aeroport OTP și documentație medicală.',
    eyebrow: 'TURISM DENTAR · BUCUREȘTI, ROMÂNIA',
    title: 'Tratamente stomatologice în România — Ghid pentru pacienții internaționali',
    tagline: 'Sănătatea zâmbetului dumneavoastră, dincolo de granițe.',
    introParagraphs: [
      'Clinica Stomatologică Opran oferă pacienților internaționali și românilor din diaspora o abordare integrată a tratamentelor stomatologice, prin experiența unei echipe multidisciplinare, tehnologii moderne și avantajele unui laborator de tehnică dentară propriu.',
      'De la evaluarea preliminară și planificarea vizitelor până la finalizarea tratamentului și monitorizarea ulterioară, vă sprijinim în organizarea fiecărei etape a parcursului dumneavoastră medical în București.',
    ],
    heroCtaPrimary: 'Solicită o evaluare inițială',
    heroCtaSecondary: 'Explorează tratamentele',
    heroImageAlt:
      'Imagine ilustrativă: cuplu european plimbându-se relaxat pe un bulevard central din București, în apropierea Parcului Cișmigiu',
    illustrativeBadge: 'Ilustrativ',
    journeyTitle: 'Parcursul dumneavoastră medical, pas cu pas',
    journeySteps: [
      {
        number: '1',
        title: 'Evaluare preliminară la distanță',
        body: 'Discutăm despre nevoile și obiectivele dumneavoastră, analizăm documentele medicale și investigațiile radiologice disponibile și identificăm opțiunile preliminare de tratament. Comunicarea este facilitată în limbile română, engleză și franceză.',
      },
      {
        number: '2',
        title: 'Planificarea tratamentului și a vizitelor',
        body: 'Primiți informații privind opțiunile de tratament, costurile estimative, numărul vizitelor necesare și durata orientativă a șederii în România, înainte de organizarea călătoriei.',
      },
      {
        number: '3',
        title: 'Tratament integrat în București – Conceptul 3 în 1',
        body: 'Clinica stomatologică, radiologia și laboratorul propriu de tehnică dentară reunesc într-o singură locație principalele componente ale tratamentului, facilitând coordonarea etapelor clinice și optimizarea timpului petrecut în București.',
      },
      {
        number: '4',
        title: 'Continuitatea îngrijirii medicale',
        body: 'La finalizarea tratamentului, primiți recomandările medicale, documentele aferente și informațiile necesare pentru monitorizarea ulterioară, inclusiv la distanță, atunci când situația clinică permite acest lucru.',
      },
    ],
    franceEyebrow: 'FRANCE & ROUMANIE · FRANȚA ȘI ROMÂNIA',
    franceTitle: 'O legătură profesională între România și Franța',
    franceParagraphs: [
      'Activitatea profesională a dr. Radu-Eremia Opran, desfășurată atât în România, cât și în Franța, la La Crèche, reprezintă un avantaj pentru pacienții francofoni care aleg să își efectueze tratamentele stomatologice în București.',
      'Posibilitatea comunicării directe în limba franceză facilitează înțelegerea opțiunilor terapeutice, planificarea vizitelor și continuitatea relației medic–pacient.',
      'Experiența profesională internațională și abordarea multidisciplinară a echipei Clinicii Stomatologice Opran contribuie la dezvoltarea unor soluții de tratament adaptate nevoilor fiecărui pacient.',
    ],
    francePortraitAlt: 'Dr. Radu-Eremia Opran — Clinica Stomatologică Opran București și Franța',
    franceCta: 'Vezi profilul profesional',
    visitsTitle: 'Organizarea vizitelor succesive',
    aestheticVisit: {
      title: 'Estetică dentară și protetică',
      duration: '5–7 zile lucrătoare',
      subtitle: 'Durată orientativă · O singură vizită, în cazurile eligibile',
      image: '/images/specialties/estetica-dentara-detail.webp',
      imageAlt: 'Ilustrație clinică pentru consultația de estetică dentară și protetică',
      steps: [
        'Consultație și pregătire dentară',
        'Scanare intraorală digitală și realizarea lucrărilor în laborator',
        'Probe și adaptare',
        'Finalizarea tratamentului',
      ],
    },
    implantVisit: {
      title: 'Implantologie și reabilitare All-on-4 / All-on-6',
      badge: 'Două vizite succesive',
      subtitle: 'Exemplu orientativ de parcurs medical',
      image: '/images/specialties/reabilitare-all-on-4-detail.webp',
      imageAlt: 'Ilustrație clinică pentru planificarea etapelor în implantologie și All-on-4 / All-on-6',
      phases: [
        {
          label: 'Vizita 1',
          duration: '3–7 zile',
          detail: 'Etapa chirurgicală și, dacă este indicat, lucrarea provizorie',
        },
        {
          label: 'Vindecare',
          duration: '3–6 luni',
          detail: 'Osteointegrare și monitorizare',
        },
        {
          label: 'Vizita 2',
          duration: '5–7 zile',
          detail: 'Realizarea lucrării definitive',
        },
      ],
      validationNote: 'Duratele sunt orientative și depind de indicația individuală stabilită de echipa medicală.',
    },
    visitsDisclaimer:
      'Numărul vizitelor și duratele prezentate au caracter orientativ. Calendarul efectiv al tratamentului se stabilește individual, în funcție de complexitatea cazului, starea de sănătate a pacientului, etapele clinice necesare și evoluția procesului de vindecare. Recomandăm rezervarea transportului și a cazării numai după confirmarea programărilor de către clinică.',
    recoveryTitle: 'Recuperarea și planificarea călătoriei de întoarcere',
    recoveryParagraphs: [
      'Perioada necesară recuperării după tratamentele stomatologice diferă în funcție de tipul intervenției, complexitatea acesteia și particularitățile medicale ale fiecărui pacient.',
      'În cazul intervențiilor chirurgicale, al implanturilor dentare, al adițiilor osoase sau al procedurilor de sinus lift, poate fi necesară amânarea călătoriei cu avionul.',
      'Echipa medicală vă va comunica recomandările individuale privind perioada de recuperare, reluarea activităților obișnuite și momentul potrivit pentru călătoria de întoarcere.',
      'Vă recomandăm să aveți în vedere posibilitatea ajustării duratei șederii în România, în funcție de evoluția clinică.',
    ],
    travelTitle: 'Planificați călătoria în București',
    travelIntro:
      'Clinica Stomatologică Opran beneficiază de o amplasare centrală, pe Strada Știrbei Vodă nr. 94, în apropierea Parcului Cișmigiu, cu acces facil la mijloacele de transport public, unități de cazare, restaurante și principalele puncte de interes ale capitalei.',
    airportTitle: 'Transferul de la Aeroportul Internațional Henri Coandă (OTP)',
    airportBullets: [
      'Taxi autorizat sau servicii de transport alternativ, direct către clinică. Durata deplasării variază în funcție de trafic.',
      'Tren direct de la aeroport la Gara de Nord, cu o durată de aproximativ 20–25 de minute, urmat de transport local către clinică.',
    ],
    accommodationTitle: 'Cazare și organizarea șederii',
    accommodationParagraphs: [
      'Zona centrală a Bucureștiului oferă numeroase opțiuni de cazare, de la hoteluri la apartamente în regim hotelier, potrivite atât pentru vizite scurte, cât și pentru perioade mai lungi de tratament.',
      'Recomandăm alegerea unei unități de cazare în apropierea clinicii și rezervarea acesteia după confirmarea calendarului medical.',
    ],
    clinicFacadeAlt: 'Clinica Stomatologică Opran — Recepție și zonă de așteptare, Strada Știrbei Vodă nr. 94, București',
    checklistTitle: 'Pregătiți-vă pentru vizita la Clinica Stomatologică Opran',
    checklistIntro:
      'Pentru o evaluare preliminară cât mai eficientă și o bună organizare a tratamentului, vă recomandăm să pregătiți:',
    checklistItems: [
      'Investigațiile radiologice existente (radiografie panoramică sau CBCT), dacă sunt disponibile și solicitate de medic;',
      'Documentele medicale relevante și informațiile privind tratamentele stomatologice anterioare;',
      'Lista medicamentelor administrate, a alergiilor și a afecțiunilor generale;',
      'Actul de identitate sau pașaportul valabil;',
      'Documentele de asigurare medicală și de călătorie, după caz;',
      'Confirmarea programărilor înainte de rezervarea transportului și a cazării.',
    ],
    checklistContactPrefix:
      'Pentru informații suplimentare, puteți contacta recepția clinicii la numărul',
    downloadLabel: 'Descarcă checklistul înainte de călătorie (PDF)',
    downloadHref: '/downloads/opran-checklist-calatorie-ro.pdf',
    reimbursementTitle: 'Documentație medicală și rambursarea cheltuielilor',
    reimbursementParagraphs: [
      'Clinica Stomatologică Opran pune la dispoziția pacienților documentele medicale și facturile detaliate aferente tratamentelor efectuate, necesare, după caz, pentru demersurile privind rambursarea cheltuielilor medicale în țara de asigurare.',
      'Condițiile de eligibilitate și nivelul eventualelor rambursări depind de legislația aplicabilă, sistemul de asigurări de sănătate și polița individuală a pacientului.',
      'Recomandăm verificarea acestor condiții direct cu instituția de asigurări competentă, înainte de începerea tratamentului.',
    ],
    closingTitle: 'Primul pas către zâmbetul dumneavoastră începe înainte de călătorie',
    closingParagraphs: [
      'Contactați echipa Clinicii Stomatologice Opran pentru o evaluare preliminară și pentru a descoperi opțiunile de tratament adaptate nevoilor dumneavoastră.',
      'Împreună putem planifica vizitele medicale în București, ținând cont de obiectivele tratamentului și de timpul disponibil pentru șederea în România.',
    ],
    closingCtaPrimary: 'Solicită o evaluare inițială',
    closingCtaSecondary: 'Estimează costurile tratamentului',
    closingCtaContact: 'Contactează clinica',
  },
  en: {
    metaTitle: 'Dental Care in Romania — International Patient Guide | Opran Dental Clinic',
    metaDescription:
      'Structured guide for patients traveling from France, Europe, and abroad: 4-step care pathway, visit timelines, medical flight prudence, OTP Airport transfer, and travel checklist.',
    eyebrow: 'DENTAL TOURISM · BUCHAREST, ROMANIA',
    title: 'Dental Treatments in Romania — Guide for International Patients',
    tagline: 'Healthy smiles, carefully coordinated beyond borders.',
    introParagraphs: [
      'Opran Dental Clinic offers international visitors and Romanian diaspora patients an integrated approach to dental care—combining a multidisciplinary medical team, digital diagnostics, and the speed and precision of an in-house dental laboratory.',
      'From initial remote evaluation and visit scheduling to treatment completion and post-care continuity, we help coordinate every stage of your dental journey in central Bucharest.',
    ],
    heroCtaPrimary: 'Request an Initial Evaluation',
    heroCtaSecondary: 'Explore Treatments',
    heroImageAlt:
      'Illustrative editorial visual of a European couple walking calmly along a tree-lined central Bucharest boulevard near Cișmigiu Park',
    illustrativeBadge: 'Illustrative',
    journeyTitle: 'Your Medical Journey, Step by Step',
    journeySteps: [
      {
        number: '1',
        title: 'Remote Preliminary Evaluation',
        body: 'We discuss your needs and dental goals, review available medical records and radiographs, and identify preliminary treatment options in English, French, or Romanian.',
      },
      {
        number: '2',
        title: 'Treatment & Visit Planning',
        body: 'Before arranging travel, you receive transparent information on treatment options, indicative costs, expected clinic visits, and estimated stay duration in Bucharest.',
      },
      {
        number: '3',
        title: 'Integrated Care in Bucharest — 3-in-1 Concept',
        body: 'Our dental clinic, imaging department, and in-house dental laboratory are combined under one roof to streamline clinical coordination and respect your time in Bucharest.',
      },
      {
        number: '4',
        title: 'Continuity of Medical Care',
        body: 'Upon completion, you receive medical recommendations, clinical records, itemized documentation, and clear follow-up guidance, including remote check-ins where clinically appropriate.',
      },
    ],
    franceEyebrow: 'FRANCE & ROUMANIE · FRANCE AND ROMANIA',
    franceTitle: 'A Direct Clinical Link Between Romania and France',
    franceParagraphs: [
      'Dr. Radu-Eremia Opran maintains active dental practice in both Romania and France (La Crèche), providing a clear clinical advantage for French-speaking patients choosing Bucharest for complex dental care.',
      'Direct communication in French supports nuanced understanding of clinical options, visit scheduling, and trust throughout the doctor–patient relationship.',
      'Combined with the multidisciplinary experience of the Opran medical team, every care plan is tailored to each patient’s clinical and scheduling context.',
    ],
    francePortraitAlt: 'Dr. Radu-Eremia Opran — Opran Dental Clinic Bucharest & France',
    franceCta: 'View Doctor Profile',
    visitsTitle: 'Planning Successive Clinic Visits',
    aestheticVisit: {
      title: 'Aesthetic Dentistry & Prosthodontics',
      duration: '5–7 working days',
      subtitle: 'Indicative duration · Single visit in eligible cases',
      image: '/images/specialties/estetica-dentara-detail.webp',
      imageAlt: 'Illustrative consultation for aesthetic dentistry and ceramic prosthodontics',
      steps: [
        'Consultation & tooth preparation',
        '3D intraoral scanning sent directly to our dental lab',
        'Chairside try-in & shade adaptation',
        'Final bonding & delivery',
      ],
    },
    implantVisit: {
      title: 'Implantology & All-on-4 / All-on-6 Rehabilitation',
      badge: 'Two successive visits',
      subtitle: 'Indicative clinical pathway example',
      image: '/images/specialties/reabilitare-all-on-4-detail.webp',
      imageAlt: 'Illustrative consultation showing two-stage implantology and All-on-4 / All-on-6 planning',
      phases: [
        {
          label: 'Visit 1',
          duration: '3–7 days',
          detail: 'Surgical phase and, when clinically indicated, provisional teeth',
        },
        {
          label: 'Healing',
          duration: '3–6 months',
          detail: 'Osseointegration & healing follow-up',
        },
        {
          label: 'Visit 2',
          duration: '5–7 days',
          detail: 'Definitive prosthetic crown or bridge delivery',
        },
      ],
      validationNote: 'Indicative timelines confirmed individually following clinical examination.',
    },
    visitsDisclaimer:
      'The number of visits and durations shown are indicative only. Your actual treatment calendar is determined individually based on case complexity, general health, required clinical steps, and healing progress. We recommend booking flights and accommodation only after written appointment confirmation from the clinic.',
    recoveryTitle: 'Recovery & Planning Your Return Flight',
    recoveryParagraphs: [
      'Recovery time after dental treatment varies according to the procedure performed, its clinical complexity, and each patient’s individual health profile.',
      'Following oral surgery, dental implants, bone grafting, or sinus lift procedures, deferring air travel may be medically necessary.',
      'Your treating doctor will provide individualized guidance on post-operative recovery, returning to daily activities, and safe timing for your flight home.',
      'We advise keeping travel plans flexible so your stay in Bucharest can adjust if clinical healing requires extra time.',
    ],
    travelTitle: 'Planning Your Stay in Bucharest',
    travelIntro:
      'Opran Dental Clinic is centrally located at 94 Știrbei Vodă St., steps from Cișmigiu Park, with straightforward access to public transit, central hotels, restaurants, and major Bucharest landmarks.',
    airportTitle: 'Transfers from Henri Coandă International Airport (OTP)',
    airportBullets: [
      'Licensed taxi or rideshare services directly to the clinic. Travel time depends on city traffic.',
      'Direct airport train from OTP to Gara de Nord (approx. 20–25 minutes), followed by short local transit to the clinic.',
    ],
    accommodationTitle: 'Accommodation & Stay Organization',
    accommodationParagraphs: [
      'Central Bucharest offers a wide range of hotels and serviced apartments suitable for both short single-visit treatments and multi-day surgical stays.',
      'We recommend choosing accommodation within walking or short transit distance of the clinic and confirming reservations only once your medical schedule is finalized.',
    ],
    clinicFacadeAlt: 'Opran Dental Clinic reception & waiting lounge at 94 Știrbei Vodă St., central Bucharest',
    checklistTitle: 'Prepare for Your Visit to Opran Dental Clinic',
    checklistIntro:
      'To make your preliminary evaluation and treatment coordination as smooth as possible, please prepare:',
    checklistItems: [
      'Existing radiological records (panoramic X-ray or CBCT scan), if available and requested by the doctor;',
      'Relevant medical documents and history of previous dental treatments;',
      'A list of current medications, allergies, and systemic medical conditions;',
      'A valid national ID card or passport;',
      'Medical and travel insurance documents, as applicable;',
      'Written appointment confirmation before booking transport and accommodation.',
    ],
    checklistContactPrefix: 'For additional assistance, contact reception at',
    downloadLabel: 'Download Pre-Travel Checklist (PDF)',
    downloadHref: '/downloads/opran-checklist-calatorie-en.pdf',
    reimbursementTitle: 'Medical Documentation & Expense Reimbursement',
    reimbursementParagraphs: [
      'Opran Dental Clinic provides medical records and itemized invoices for completed treatments, which patients may need for reimbursement requests in their country of insurance.',
      'Eligibility criteria and any reimbursement amounts depend on applicable legislation, your national health system, and your individual insurance policy.',
      'We recommend verifying coverage conditions directly with your insurer prior to starting treatment.',
    ],
    closingTitle: 'The First Step Toward Your Smile Begins Before You Travel',
    closingParagraphs: [
      'Contact the Opran Dental Clinic team for an initial evaluation and explore treatment options tailored to your goals.',
      'Together, we can organize your medical visits in Bucharest around your clinical needs and available travel dates.',
    ],
    closingCtaPrimary: 'Request an Initial Evaluation',
    closingCtaSecondary: 'Estimate Treatment Cost',
    closingCtaContact: 'Contact the Clinic',
  },
  fr: {
    metaTitle: 'Soins Dentaires en Roumanie — Guide Patients Internationaux | Clinique Dentaire Opran',
    metaDescription:
      'Guide complet pour les patients venant de France, d’Europe et de l’étranger : parcours en 4 étapes, durée des séjours, prudence médicale pour le vol retour, transfert OTP et checklist.',
    eyebrow: 'TOURISME DENTAIRE · BUCAREST, ROUMANIE',
    title: 'Soins dentaires en Roumanie — Guide pour les patients internationaux',
    tagline: 'La santé de votre sourire, coordonnée au-delà des frontières.',
    introParagraphs: [
      'La Clinique Dentaire Opran propose aux patients internationaux et francophones une prise en charge dentaire intégrée, associant l’expérience d’une équipe pluridisciplinaire, l’imagerie numérique et la réactivité d’un laboratoire de prothèse intégré.',
      'De l’évaluation préliminaire à la planification des séjours, jusqu’à la finalisation des soins et au suivi post-opératoire, nous vous accompagnons à chaque étape à Bucarest.',
    ],
    heroCtaPrimary: 'Demander une évaluation initiale',
    heroCtaSecondary: 'Découvrir les traitements',
    heroImageAlt:
      'Visuel illustratif : couple européen se promenant sereinement sur un boulevard arboré du centre de Bucarest, près du parc Cișmigiu',
    illustrativeBadge: 'Illustratif',
    journeyTitle: 'Votre parcours médical, étape par étape',
    journeySteps: [
      {
        number: '1',
        title: 'Évaluation préliminaire à distance',
        body: 'Nous échangeons sur vos besoins et objectifs, étudions vos documents médicaux et examens radiologiques disponibles, et identifions les premières options thérapeutiques en français, anglais ou roumain.',
      },
      {
        number: '2',
        title: 'Planification des soins et des séjours',
        body: 'Vous recevez des informations claires sur les options envisagées, l’estimation budgétaire, le nombre de séjours requis et la durée indicative à Bucarest avant d’organiser votre voyage.',
      },
      {
        number: '3',
        title: 'Soins intégrés à Bucarest – Concept 3-en-1',
        body: 'Cabinet dentaire, pôle de radiologie et laboratoire de prothèse intégré sont réunis au même endroit afin de coordonner efficacement les étapes cliniques et optimiser votre séjour.',
      },
      {
        number: '4',
        title: 'Continuité de la prise en charge',
        body: 'À l’issue du traitement, vous recevez les recommandations médicales, votre dossier complet et les repères de suivi, incluant un accompagnement à distance lorsque l’état clinique le permet.',
      },
    ],
    franceEyebrow: 'FRANCE & ROUMANIE · FRANȚA ȘI ROMÂNIA',
    franceTitle: 'Un lien professionnel entre la Roumanie et la France',
    franceParagraphs: [
      'L’exercice clinique du Dr Radu-Eremia Opran à la fois en Roumanie et en France, à La Crèche, constitue un atout concret pour les patients francophones choisissant la Clinique Dentaire Opran à Bucarest.',
      'La communication directe en français facilite la compréhension des options thérapeutiques, l’organisation des rendez-vous et la continuité de la relation médecin–patient.',
      'L’expérience internationale et l’approche pluridisciplinaire de l’équipe permettent d’élaborer des solutions adaptées à chaque situation clinique.',
    ],
    francePortraitAlt: 'Dr Radu-Eremia Opran — Clinique Dentaire Opran Bucarest et France',
    franceCta: 'Voir le profil du praticien',
    visitsTitle: 'Organisation des séjours successifs',
    aestheticVisit: {
      title: 'Esthétique dentaire et prothèse',
      duration: '5 à 7 jours ouvrés',
      subtitle: 'Durée indicative · Un seul séjour dans les cas éligibles',
      image: '/images/specialties/estetica-dentara-detail.webp',
      imageAlt: 'Illustration clinique d’une consultation d’esthétique et prothèse dentaire',
      steps: [
        'Consultation et préparation dentaire',
        'Scan intra-oral numérique et conception au laboratoire',
        'Essayages et adaptation de la teinte',
        'Pose définitive et finitions',
      ],
    },
    implantVisit: {
      title: 'Implantologie et réhabilitation All-on-4 / All-on-6',
      badge: 'Deux séjours successifs',
      subtitle: 'Exemple indicatif de parcours médical',
      image: '/images/specialties/reabilitare-all-on-4-detail.webp',
      imageAlt: 'Illustration clinique de la planification en implantologie et All-on-4 / All-on-6',
      phases: [
        {
          label: 'Séjour 1',
          duration: '3–7 jours',
          detail: 'Phase chirurgicale et, selon indication, prothèse provisoire',
        },
        {
          label: 'Cicatrisation',
          duration: '3–6 mois',
          detail: 'Ostéointégration et suivi',
        },
        {
          label: 'Séjour 2',
          duration: '5–7 jours',
          detail: 'Réalisation de la prothèse définitive',
        },
      ],
      validationNote: 'Les durées sont indicatives et précisées individuellement après examen clinique.',
    },
    visitsDisclaimer:
      'Le nombre de séjours et les durées présentés ont un caractère purement indicatif. Le calendrier réel est défini individuellement selon la complexité du cas, l’état de santé général, les étapes cliniques requises et l’évolution de la cicatrisation. Nous vous recommandons de réserver vos billets d’avion et votre hébergement uniquement après confirmation écrite des rendez-vous par la clinique.',
    recoveryTitle: 'Récupération et planification du vol retour',
    recoveryParagraphs: [
      'La durée de récupération après des soins dentaires varie selon l’acte réalisé, sa complexité et les antécédents médicaux de chaque patient.',
      'En cas de chirurgie orale, de pose d’implants, de greffe osseuse ou de sinus lift, il peut être nécessaire de différer le voyage en avion.',
      'L’équipe médicale vous transmettra des recommandations personnalisées concernant la convalescence, la reprise des activités habituelles et le moment adapté pour votre vol retour.',
      'Nous vous conseillons de prévoir une flexibilité dans la durée de votre séjour en Roumanie afin de respecter l’évolution clinique.',
    ],
    travelTitle: 'Préparer votre venue à Bucarest',
    travelIntro:
      'La Clinique Dentaire Opran bénéficie d’un emplacement central au 94 rue Știrbei Vodă, près du Parc Cișmigiu, avec un accès direct aux transports publics, hôtels, restaurants et quartiers historiques de la capitale.',
    airportTitle: 'Transfert depuis l’aéroport international Henri Coandă (OTP)',
    airportBullets: [
      'Taxi officiel ou service VTC directement jusqu’à la clinique. La durée du trajet varie selon la circulation.',
      'Train direct reliant l’aéroport à la Gare du Nord en environ 20 à 25 minutes, suivi d’un court trajet en transport urbain.',
    ],
    accommodationTitle: 'Hébergement et organisation du séjour',
    accommodationParagraphs: [
      'Le centre de Bucarest propose un large choix d’hôtels et d’appartements hôteliers adaptés aux séjours courts comme aux prises en charge sur plusieurs jours.',
      'Nous recommandons de choisir un hébergement à proximité de la clinique et de confirmer votre réservation après validation du calendrier médical.',
    ],
    clinicFacadeAlt: 'Réception de la Clinique Dentaire Opran — 94 rue Știrbei Vodă, Bucarest',
    checklistTitle: 'Préparez votre visite à la Clinique Dentaire Opran',
    checklistIntro:
      'Pour optimiser votre évaluation préliminaire et l’organisation de votre dossier, veuillez préparer :',
    checklistItems: [
      'Vos examens radiologiques récents (panoramique dentaire ou scanner CBCT), si disponibles et demandés par le praticien ;',
      'Les comptes-rendus médicaux utiles et l’historique de vos soins dentaires antérieurs ;',
      'La liste de vos traitements en cours, allergies et pathologies éventuelles ;',
      'Une carte d’identité ou un passeport en cours de validité ;',
      'Vos attestations d’assurance santé et de voyage, le cas échéant ;',
      'La confirmation écrite de vos rendez-vous avant de réserver transport et hébergement.',
    ],
    checklistContactPrefix: 'Pour toute précision complémentaire, contactez la réception au',
    downloadLabel: 'Télécharger la checklist avant voyage (PDF)',
    downloadHref: '/downloads/opran-checklist-calatorie-fr.pdf',
    reimbursementTitle: 'Documentation médicale et remboursement des soins',
    reimbursementParagraphs: [
      'La Clinique Dentaire Opran remet aux patients les documents médicaux et factures détaillées correspondant aux actes effectués, utiles le cas échéant pour vos démarches de remboursement dans votre pays d’affiliation.',
      'Les conditions d’éligibilité et le niveau éventuel de prise en charge dépendent de la réglementation applicable, du régime d’assurance maladie et de votre contrat individuel.',
      'Nous vous recommandons de vérifier ces modalités directement auprès de votre organisme d’assurance ou mutuelle avant le début des soins.',
    ],
    closingTitle: 'Le premier pas vers votre sourire commence avant le départ',
    closingParagraphs: [
      'Contactez l’équipe de la Clinique Dentaire Opran pour solliciter une évaluation préliminaire et découvrir les options adaptées à vos objectifs.',
      'Nous planifierons ensemble vos rendez-vous à Bucarest en tenant compte des exigences cliniques et de vos disponibilités de voyage.',
    ],
    closingCtaPrimary: 'Demander une évaluation initiale',
    closingCtaSecondary: 'Estimer le coût des soins',
    closingCtaContact: 'Contacter la clinique',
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
  const baseUrl = getServerSideURL()

  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: {
      canonical: `${baseUrl}/${loc}/pacienti-internationali`,
      languages: {
        ro: `${baseUrl}/ro/pacienti-internationali`,
        en: `${baseUrl}/en/pacienti-internationali`,
        fr: `${baseUrl}/fr/pacienti-internationali`,
      },
    },
  }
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

  const stepIcons = [MessageSquare, Calendar, Building2, FileCheck2]

  return (
    <div className="bg-white py-12 sm:py-16">
      <div className="container max-w-6xl space-y-16">
        {/* 1. Hero / Intro */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center border-b border-slate-200 pb-12">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#4F8F77]">
              {c.eyebrow}
            </p>
            <h1 className="text-3xl sm:text-4xl font-semibold text-[#2E6B5A] leading-tight">
              {c.title}
            </h1>
            <p className="text-base sm:text-lg font-medium text-[#4F8F77]">{c.tagline}</p>
            <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed">
              {c.introParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href={localizedPath(loc, '/programari')}
                className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                <span>{c.heroCtaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href={localizedPath(loc, '/tratamente')}
                className="inline-flex items-center gap-2 border border-[#2E6B5A] text-[#2E6B5A] hover:bg-[#F4F7F4] text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                <span>{c.heroCtaSecondary}</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative aspect-[3/2] rounded-md overflow-hidden border border-slate-200 shadow-md bg-slate-100">
              <img
                src="/images/international/bucharest-welcome-hero.webp"
                alt={c.heroImageAlt}
                className="w-full h-full object-cover"
              />
              <span className="absolute bottom-2.5 right-2.5 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] font-medium px-2.5 py-0.5 rounded-sm">
                {c.illustrativeBadge}
              </span>
            </div>
          </div>
        </section>

        {/* 2. Parcursul pacientului international */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A]">{c.journeyTitle}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {c.journeySteps.map((step, idx) => {
              const Icon = stepIcons[idx] ?? Stethoscope
              return (
                <div
                  key={step.number}
                  className="p-6 rounded-md bg-[#F4F7F4] border border-slate-200 space-y-3"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#2E6B5A] text-white flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <h3 className="text-lg font-semibold text-[#2E6B5A]">
                      {step.number}. {step.title}
                    </h3>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{step.body}</p>
                </div>
              )
            })}
          </div>
        </section>

        {/* 3. Sectiunea dedicata Frantei — portret real Dr. Radu-Eremia Opran */}
        <section className="bg-[#235446] text-white rounded-md p-6 sm:p-8 lg:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-4 lg:col-span-3 flex justify-center md:justify-start">
            <div className="w-48 sm:w-56 aspect-[4/5] rounded-md overflow-hidden border-2 border-[#CBE5DA]/40 shadow-lg bg-[#1B4237]">
              <img
                src="/images/clinic/doctors/dr-radu-opran.jpg"
                alt={c.francePortraitAlt}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8 lg:col-span-9 space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#CBE5DA] flex items-center gap-2">
              <Languages className="w-4 h-4 shrink-0" />
              <span>{c.franceEyebrow}</span>
            </p>
            <h2 className="text-2xl sm:text-3xl font-semibold">{c.franceTitle}</h2>
            <div className="space-y-2.5 text-sm sm:text-base text-slate-200 leading-relaxed">
              {c.franceParagraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <div className="pt-2">
              <Link
                href={localizedPath(loc, '/echipa')}
                className="inline-flex items-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
              >
                <span>{c.franceCta}</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>

        {/* 4. Organizarea vizitelor succesive */}
        <section className="space-y-6">
          <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A] flex items-center gap-2.5">
            <Clock className="w-6 h-6 text-[#4F8F77] shrink-0" />
            <span>{c.visitsTitle}</span>
          </h2>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Estetica dentara si protetica */}
            <div className="rounded-md border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col">
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <img
                  src={c.aestheticVisit.image}
                  alt={c.aestheticVisit.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 right-2.5 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] font-medium px-2.5 py-0.5 rounded-sm">
                  {c.illustrativeBadge}
                </span>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#2E6B5A]">{c.aestheticVisit.title}</h3>
                    <span className="text-xs font-semibold px-2.5 py-1 rounded-sm bg-[#F4F7F4] text-[#2E6B5A] border border-[#CBE5DA]">
                      {c.aestheticVisit.duration}
                    </span>
                  </div>
                  <p className="text-xs text-[#4F8F77] font-medium">{c.aestheticVisit.subtitle}</p>
                </div>

                <ol className="space-y-2.5 pt-1">
                  {c.aestheticVisit.steps.map((step, i) => (
                    <li key={step} className="flex items-center gap-3 text-sm text-slate-700">
                      <span className="w-6 h-6 rounded-full bg-[#2E6B5A] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            {/* Implantologie si reabilitare All-on-4 */}
            <div className="rounded-md border border-slate-200 bg-white overflow-hidden shadow-xs flex flex-col">
              <div className="relative aspect-[16/9] bg-slate-100 overflow-hidden">
                <img
                  src={c.implantVisit.image}
                  alt={c.implantVisit.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2.5 right-2.5 bg-slate-900/70 backdrop-blur-xs text-white text-[10px] font-medium px-2.5 py-0.5 rounded-sm">
                  {c.illustrativeBadge}
                </span>
              </div>
              <div className="p-6 space-y-4 flex-1 flex flex-col justify-between">
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="text-lg font-semibold text-[#2E6B5A]">{c.implantVisit.title}</h3>
                      <span className="text-xs font-semibold px-2.5 py-1 rounded-sm bg-[#F4F7F4] text-[#2E6B5A] border border-[#CBE5DA]">
                        {c.implantVisit.badge}
                      </span>
                    </div>
                    <p className="text-xs text-[#4F8F77] font-medium">{c.implantVisit.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {c.implantVisit.phases.map((ph) => (
                      <div
                        key={ph.label}
                        className="p-3.5 rounded-sm bg-[#F4F7F4] border border-slate-200 space-y-1"
                      >
                        <p className="text-xs font-semibold uppercase tracking-wider text-[#2E6B5A]">
                          {ph.label}
                        </p>
                        <p className="text-sm font-semibold text-[#4F8F77]">{ph.duration}</p>
                        <p className="text-xs text-slate-600 leading-relaxed">{ph.detail}</p>
                      </div>
                    ))}
                  </div>
                </div>

                <p className="text-xs text-slate-500 pt-1">{c.implantVisit.validationNote}</p>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-md border border-amber-200 bg-amber-50/60 flex items-start gap-3">
            <Info className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
            <p className="text-xs sm:text-sm text-slate-700 leading-relaxed">{c.visitsDisclaimer}</p>
          </div>
        </section>

        {/* 5. Recuperarea si planificarea calatoriei de intoarcere */}
        <section className="rounded-md border border-slate-200 bg-[#F4F7F4]/70 p-6 sm:p-8 space-y-4">
          <h2 className="text-xl sm:text-2xl font-semibold text-[#2E6B5A] flex items-center gap-2.5">
            <ShieldAlert className="w-6 h-6 text-[#4F8F77] shrink-0" />
            <span>{c.recoveryTitle}</span>
          </h2>
          <div className="space-y-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-4xl">
            {c.recoveryParagraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        {/* 6. Planificati calatoria in Bucuresti */}
        <section className="space-y-6">
          <div className="space-y-2 max-w-4xl">
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#2E6B5A] flex items-center gap-2.5">
              <MapPin className="w-6 h-6 text-[#4F8F77] shrink-0" />
              <span>{c.travelTitle}</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">{c.travelIntro}</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 rounded-md overflow-hidden border border-slate-200 bg-white flex flex-col">
              <div className="relative aspect-[4/3] bg-slate-100">
                <img
                  src="/images/clinic/gallery/calitate-2.jpg"
                  alt={c.clinicFacadeAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-4 text-xs text-slate-600 space-y-1">
                <p className="font-semibold text-[#2E6B5A]">{CLINIC_CONTACT.address}</p>
                <p>
                  {loc === 'ro'
                    ? 'Program clinică L–V: 09:00 – 20:00'
                    : loc === 'en'
                      ? 'Clinic hours Mon–Fri: 09:00 – 20:00'
                      : 'Horaires Lun–Ven : 09h00 – 20h00'}
                </p>
              </div>
            </div>

            <div className="lg:col-span-4 p-6 rounded-md border border-slate-200 bg-white space-y-3">
              <h3 className="text-base font-semibold text-[#2E6B5A] flex items-center gap-2">
                <Plane className="w-5 h-5 text-[#4F8F77] shrink-0" />
                <span>{c.airportTitle}</span>
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {c.airportBullets.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <TrainFront className="w-4 h-4 text-[#4F8F77] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4 p-6 rounded-md border border-slate-200 bg-white space-y-3">
              <h3 className="text-base font-semibold text-[#2E6B5A] flex items-center gap-2">
                <Hotel className="w-5 h-5 text-[#4F8F77] shrink-0" />
                <span>{c.accommodationTitle}</span>
              </h3>
              <div className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {c.accommodationParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 7 & 8. Checklist inainte de calatorie + Documentatie & Rambursare */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <section className="lg:col-span-7 p-6 sm:p-8 rounded-md border border-[#2E6B5A]/30 bg-[#F4F7F4] space-y-5">
            <h2 className="text-xl sm:text-2xl font-semibold text-[#2E6B5A] flex items-center gap-2.5">
              <CheckSquare className="w-6 h-6 text-[#4F8F77] shrink-0" />
              <span>{c.checklistTitle}</span>
            </h2>
            <p className="text-sm text-slate-700 leading-relaxed">{c.checklistIntro}</p>
            <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
              {c.checklistItems.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="text-[#2E6B5A] font-bold">✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-sm text-slate-700 flex flex-wrap items-center gap-1.5 pt-1">
              <Phone className="w-4 h-4 text-[#2E6B5A] shrink-0" />
              <span>{c.checklistContactPrefix}</span>
              <a
                href={`tel:${CLINIC_CONTACT.phoneHref}`}
                className="font-semibold text-[#2E6B5A] hover:underline"
              >
                {CLINIC_CONTACT.phoneDisplay}
              </a>
              <span>.</span>
            </p>
            <div className="pt-1">
              <a
                href={c.downloadHref}
                download
                className="inline-flex items-center gap-2 bg-[#2E6B5A] hover:bg-[#235446] text-white text-xs sm:text-sm font-semibold px-5 py-2.5 rounded-sm transition-colors"
              >
                <Download className="w-4 h-4" />
                <span>{c.downloadLabel}</span>
              </a>
            </div>
          </section>

          <section className="lg:col-span-5 p-6 sm:p-8 rounded-md border border-slate-200 bg-white space-y-4 flex flex-col justify-between">
            <div className="space-y-4">
              <h2 className="text-xl font-semibold text-[#2E6B5A] flex items-center gap-2">
                <FileCheck2 className="w-5 h-5 text-[#4F8F77] shrink-0" />
                <span>{c.reimbursementTitle}</span>
              </h2>
              <div className="space-y-3 text-sm text-slate-700 leading-relaxed">
                {c.reimbursementParagraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </div>
          </section>
        </div>

        {/* 9. Closing CTA Banner */}
        <section className="bg-[#235446] text-white rounded-md p-8 sm:p-10 space-y-5">
          <div className="space-y-2 max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-semibold">{c.closingTitle}</h2>
            {c.closingParagraphs.map((p) => (
              <p key={p} className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {p}
              </p>
            ))}
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              href={localizedPath(loc, '/programari')}
              className="inline-flex items-center gap-2 bg-[#4F8F77] hover:bg-[#3E7762] text-white text-sm font-semibold px-6 py-3 rounded-sm transition-colors"
            >
              <span>{c.closingCtaPrimary}</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            {SHOW_COST_CALCULATOR_LINKS && (
              <Link
                href={localizedPath(loc, '/calculator-costuri')}
                className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
              >
                <Calculator className="w-4 h-4" />
                <span>{c.closingCtaSecondary}</span>
              </Link>
            )}
            <Link
              href={localizedPath(loc, '/contact')}
              className="inline-flex items-center gap-2 bg-white/10 hover:bg-white/20 text-white border border-white/25 text-sm font-semibold px-5 py-3 rounded-sm transition-colors"
            >
              <span>{c.closingCtaContact}</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  )
}
