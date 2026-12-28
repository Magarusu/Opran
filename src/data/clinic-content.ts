import type { Locale } from '@/lib/i18n'

/** Reversible UI visibility flags requested by clinic management (14.12.2026). */
export const SHOW_COST_CALCULATOR_LINKS = false
export const SHOW_TARIFF_EUR = true

export const CLINIC_CONTACT = {
  phoneDisplay: '+40 721 842 904',
  phoneHref: 'tel:+40721842904',
  whatsappHref: 'https://wa.me/40721842904',
  facebookHref: 'https://www.facebook.com/profile.php?id=61596761057703',
  instagramHref: 'https://www.instagram.com/clinicaopran/',
  email: 'florina@opran.ro',
  emailHref: 'mailto:florina@opran.ro',
  address: 'Str. Știrbei Vodă nr. 94, et. 1, ap. 2, Sector 1, 010118 București',
  foundedYear: '2000',
  suitesCount: 3,
}

export const NAV_LABELS: Record<
  Locale,
  {
    home: string
    about: string
    treatments: string
    technology: string
    videoLibrary: string
    services: string
    team: string
    gallery: string
    tariffs: string
    international: string
    blog: string
    projectEu: string
    contact: string
    bookCta: string
    calculator: string
  }
> = {
  ro: {
    home: 'Acasă',
    about: 'Despre noi',
    treatments: 'Tratamente',
    technology: 'Tehnologie',
    videoLibrary: 'Bibliotecă video',
    services: 'Tratamente',
    team: 'Echipa',
    gallery: 'Galerie',
    tariffs: 'Tarife',
    international: 'Pacienți internaționali',
    blog: 'Blog',
    projectEu: 'Proiect UE',
    contact: 'Contact',
    bookCta: 'Solicită programare',
    calculator: 'Calculator costuri',
  },
  en: {
    home: 'Home',
    about: 'About Us',
    treatments: 'Treatments',
    technology: 'Technology',
    videoLibrary: 'Video Library',
    services: 'Treatments',
    team: 'The Doctors',
    gallery: 'Gallery',
    tariffs: 'Fees',
    international: 'International Patients',
    blog: 'Blog',
    projectEu: 'EU Project',
    contact: 'Contact',
    bookCta: 'Book Appointment',
    calculator: 'Cost Estimator',
  },
  fr: {
    home: 'Accueil',
    about: 'La Clinique',
    treatments: 'Traitements',
    technology: 'Technologie',
    videoLibrary: 'Vidéothèque',
    services: 'Traitements',
    team: 'Équipe',
    gallery: 'Galerie',
    tariffs: 'Tarifs',
    international: 'Patients internationaux',
    blog: 'Blog',
    projectEu: 'Projet UE',
    contact: 'Contact',
    bookCta: 'Prendre rendez-vous',
    calculator: 'Simulateur',
  },
}

export const FOOTER_LABELS: Record<
  Locale,
  {
    tagline: string
    foundedLabel: string
    addressDisplay: string
    euProjectLink: string
    navigationTitle: string
    legalTitle: string
    privacyLink: string
    cookiesLink: string
    cookieSettingsBtn: string
    contactTitle: string
    hoursTitle: string
    weekdays: string
    weekend: string
    rights: string
    euNotice: string
  }
> = {
  ro: {
    tagline:
      'Clinică stomatologică înființată în anul 2000. 3 cabinete funcționale, estetică dentară, implantologie, radiologie și laborator de tehnică dentară în centrul Bucureștiului.',
    foundedLabel: 'Fondată în 2000 • București',
    addressDisplay: 'Str. Știrbei Vodă nr. 94, et. 1, ap. 2, Sector 1, București (lângă Parcul Cișmigiu)',
    euProjectLink: 'Proiect cofinanțat UE — MySMIS 339392 →',
    navigationTitle: 'Navigare',
    legalTitle: 'Informații legale',
    privacyLink: 'Politica de confidențialitate',
    cookiesLink: 'Politica de cookie-uri',
    cookieSettingsBtn: 'Preferințe cookie-uri',
    contactTitle: 'Contact & Programări',
    hoursTitle: 'Program Clinică',
    weekdays: 'Luni – Vineri, 09:00 – 20:00',
    weekend: 'Sâmbătă – Duminică: Închis',
    rights: 'Toate drepturile rezervate.',
    euNotice: 'Proiect cofinanțat de Uniunea Europeană prin PR București-Ilfov 2021–2027.',
  },
  en: {
    tagline:
      'Dental clinic established in 2000. Three fully equipped treatment suites specializing in aesthetic dentistry and implantology in central Bucharest.',
    foundedLabel: 'Est. 2000 • Bucharest',
    addressDisplay: '94 Știrbei Vodă St., 1st Floor, Suite 2, Sector 1, Bucharest (near Cișmigiu Park)',
    euProjectLink: 'EU Co-Funded Project — MySMIS 339392 →',
    navigationTitle: 'Navigation',
    legalTitle: 'Legal & Privacy',
    privacyLink: 'Privacy Policy',
    cookiesLink: 'Cookie Policy',
    cookieSettingsBtn: 'Cookie Preferences',
    contactTitle: 'Contact & Appointments',
    hoursTitle: 'Clinic Hours',
    weekdays: 'Monday – Friday, 09:00 – 20:00',
    weekend: 'Saturday – Sunday: Closed',
    rights: 'All rights reserved.',
    euNotice: 'Project co-funded by the European Union via PR București-Ilfov 2021–2027.',
  },
  fr: {
    tagline:
      'Clinique dentaire fondée en 2000. Trois salles de soins dédiées à l’esthétique dentaire et à l’implantologie au cœur de Bucarest.',
    foundedLabel: 'Fondée en 2000 • Bucarest',
    addressDisplay: '94 rue Știrbei Vodă, 1er étage, appt. 2, Secteur 1, Bucarest (près du Parc Cișmigiu)',
    euProjectLink: 'Projet cofinancé par l’UE — MySMIS 339392 →',
    navigationTitle: 'Navigation',
    legalTitle: 'Mentions légales',
    privacyLink: 'Politique de confidentialité',
    cookiesLink: 'Politique de cookies',
    cookieSettingsBtn: 'Préférences cookies',
    contactTitle: 'Contact & Rendez-vous',
    hoursTitle: 'Horaires de la Clinique',
    weekdays: 'Lundi – Vendredi, 09h00 – 20h00',
    weekend: 'Samedi – Dimanche : Fermé',
    rights: 'Tous droits réservés.',
    euNotice: 'Projet cofinancé par l’Union Européenne via PR București-Ilfov 2021–2027.',
  },
}

export const COOKIE_LABELS: Record<
  Locale,
  {
    message: string
    essentialOnly: string
    acceptAll: string
  }
> = {
  ro: {
    message:
      'Folosim cookie-uri strict necesare și, cu acordul dvs., instrumente de analiză anonimizată (Consent Mode v2). Nu transmitem niciodată date medicale sau detalii ale programărilor către platforme terțe.',
    essentialOnly: 'Doar esențiale',
    acceptAll: 'Acceptă toate',
  },
  en: {
    message:
      'We use strictly necessary cookies and, with your consent, anonymized analytics (Consent Mode v2). Health data and appointment details are never shared with advertising platforms.',
    essentialOnly: 'Essential only',
    acceptAll: 'Accept all',
  },
  fr: {
    message:
      'Nous utilisons des cookies strictement nécessaires et, avec votre accord, des outils d’analyse anonymisés (Consent Mode v2). Aucune donnée de santé n’est transmise aux régies publicitaires.',
    essentialOnly: 'Essentiels uniquement',
    acceptAll: 'Tout accepter',
  },
}

export interface ProcedureCard {
  slug: string
  title: string
  subtitle: string
  description: string
  featured?: boolean
}

export const FEATURED_PROCEDURES: Record<Locale, ProcedureCard[]> = {
  ro: [
    {
      slug: 'estetica-dentara',
      title: 'Estetică Dentară & Fațete',
      subtitle: 'Specialitate prioritară',
      description:
        'Fațete ceramice Emax, albire profesională în cabinet sau acasă și restaurări fizionomice personalizate pentru un zâmbet natural.',
      featured: true,
    },
    {
      slug: 'implantologie',
      title: 'Implantologie Dentară',
      subtitle: 'Specialitate prioritară',
      description:
        'Implanturi dentare, sinus lift, adiție osoasă, PRGF și reabilitări complete de tip All-on-4 / All-on-6 pe infrastructură Titan sau Cr-Co cu zirconiu.',
      featured: true,
    },
    {
      slug: 'protetica-dentara',
      title: 'Protetică Dentară',
      subtitle: 'Zirconiu & Ceramică',
      description:
        'Coroane full zirconiu, ceramică integrală și lucrări protetice pe implanturi realizate în colaborare directă cu laboratorul propriu.',
    },
    {
      slug: 'endodontie',
      title: 'Ortodonție, Endo & Chirurgie',
      subtitle: 'Echipă multidisciplinară',
      description:
        'Echipă multidisciplinară de 8 medici pentru parodontologie, ortodonție (aparate fixe și alignere), endodonție și chirurgie orală.',
    },
  ],
  en: [
    {
      slug: 'estetica-dentara',
      title: 'Aesthetic Dentistry & Veneers',
      subtitle: 'Primary Focus',
      description:
        'Ceramic veneers, in-office and take-home whitening, and bespoke aesthetic restorations designed for natural smile harmony.',
      featured: true,
    },
    {
      slug: 'implantologie',
      title: 'Implant Dentistry & All-on-4 / All-on-6',
      subtitle: 'Primary Focus',
      description:
        'Single dental implants, sinus lift, bone grafting, PRGF, and full-arch All-on-4 / All-on-6 restorations on Titanium or Cr-Co with Zirconia.',
      featured: true,
    },
    {
      slug: 'protetica-dentara',
      title: 'Prosthodontics & Crowns',
      subtitle: 'Zirconia & Ceramic',
      description:
        'Full zirconia and all-ceramic crowns, implant-supported prostheses, and rapid turnaround coordinated with our in-house dental lab.',
    },
    {
      slug: 'endodontie',
      title: 'Ortho, Endo & Oral Surgery',
      subtitle: 'Multidisciplinary Team',
      description:
        'Dedicated specialists in periodontics, orthodontics (fixed & clear aligners), precision endodontics, and oral surgery.',
    },
  ],
  fr: [
    {
      slug: 'estetica-dentara',
      title: 'Esthétique Dentaire & Facettes',
      subtitle: 'Spécialité prioritaire',
      description:
        'Facettes céramiques, éclaircissement professionnel et restaurations esthétiques sur mesure pour un sourire naturel.',
      featured: true,
    },
    {
      slug: 'implantologie',
      title: 'Implantologie & All-on-4 / All-on-6',
      subtitle: 'Spécialité prioritaire',
      description:
        'Implants dentaires, sinus lift, greffes osseuses, PRGF et réhabilitations complètes All-on-4 / All-on-6 sur Titane ou Cr-Co avec Zircone.',
      featured: true,
    },
    {
      slug: 'protetica-dentara',
      title: 'Prothèse Dentaire',
      subtitle: 'Zircone & Céramique',
      description:
        'Couronnes tout-zircone, céramique et prothèses sur implants coordonnées avec notre laboratoire dentaire intégré.',
    },
    {
      slug: 'endodontie',
      title: 'Orthodontie, Endo & Chirurgie',
      subtitle: 'Équipe pluridisciplinaire',
      description:
        'Équipe pluridisciplinaire de 8 médecins en parodontologie, orthodontie (multi-attaches et aligneurs), endodontie et chirurgie orale.',
    },
  ],
}

export type SpecialtyId =
  | 'aesthetics'
  | 'implantology'
  | 'prosthetics'
  | 'periodontics'
  | 'orthodontics'
  | 'endodontics'
  | 'surgery'
  | 'prophylaxis'
  | 'pedodontics'

export const ALL_SPECIALTIES: Record<
  Locale,
  { id: SpecialtyId; title: string; summary: string }[]
> = {
  ro: [
    {
      id: 'aesthetics',
      title: 'Estetică Dentară & Albire',
      summary: 'Fațete ceramice Emax, albire profesională în cabinet (lampa Zoom) sau la domiciliu.',
    },
    {
      id: 'implantology',
      title: 'Implantologie & Reabilitare All-on-4 / All-on-6',
      summary: 'Implanturi dentare, sinus lift, adiție osoasă, PRGF și lucrări fixe All-on-4 / All-on-6.',
    },
    {
      id: 'prosthetics',
      title: 'Protetică Dentară',
      summary: 'Coroane full zirconiu, ceramică Emax și coroane pe implant.',
    },
    {
      id: 'periodontics',
      title: 'Parodontologie',
      summary: 'Parodontometrie, chiuretaj subgingival în câmp închis/deschis și grefe gingivale.',
    },
    {
      id: 'orthodontics',
      title: 'Ortodonție și Ortopedie Dento-Facială',
      summary: 'Aparate fixe metalice/fizionomice și tratamente cu alignere transparente.',
    },
    {
      id: 'endodontics',
      title: 'Endodonție',
      summary: 'Tratamente endodontice cu condensare la cald (1–3 canale) și drenaj endodontic.',
    },
    {
      id: 'surgery',
      title: 'Chirurgie Orală și Maxilo-Facială',
      summary: 'Extracții simple/chirurgicale, molari de minte incluși și rezecții apicale.',
    },
    {
      id: 'prophylaxis',
      title: 'Profilaxie & Igienizare Profesională',
      summary: 'Detartraj cu ultrasunete, Airflow (jet de pulbere), periaj profesional și fluorizare.',
    },
    {
      id: 'pedodontics',
      title: 'Pedodonție (Stomatologie Copii)',
      summary: 'Îngrijire blândă pentru copii: acomodare, sigilări dentare, profilaxie și tratamente pentru dinți temporari și permanenți.',
    },
  ],
  en: [
    {
      id: 'aesthetics',
      title: 'Aesthetic Dentistry & Whitening',
      summary: 'Emax porcelain veneers, professional in-office Zoom whitening, and take-home kits.',
    },
    {
      id: 'implantology',
      title: 'Implantology & All-on-4 / All-on-6',
      summary: 'Dental implants, sinus lifts, bone augmentation, PRGF, and full-arch All-on-4 / All-on-6.',
    },
    {
      id: 'prosthetics',
      title: 'Prosthodontics',
      summary: 'Full zirconia crowns, Emax ceramic restorations, and implant-supported crowns.',
    },
    {
      id: 'periodontics',
      title: 'Periodontics',
      summary: 'Periodontal charting, closed/open subgingival curettage, and gum grafting.',
    },
    {
      id: 'orthodontics',
      title: 'Orthodontics & Dentofacial Orthopedics',
      summary: 'Fixed metal/aesthetic braces and clear aligner therapy.',
    },
    {
      id: 'endodontics',
      title: 'Endodontics',
      summary: 'Warm vertical condensation root canal therapy (1–3 canals).',
    },
    {
      id: 'surgery',
      title: 'Oral & Maxillofacial Surgery',
      summary: 'Simple/surgical extractions, impacted wisdom teeth, and apicoectomy.',
    },
    {
      id: 'prophylaxis',
      title: 'Prophylaxis & Preventive Care',
      summary: 'Ultrasonic scaling, Airflow powder-jet cleaning, polishing, and preventive checkups.',
    },
    {
      id: 'pedodontics',
      title: 'Pediatric Dentistry (Pedodontics)',
      summary: 'Gentle dental care for children: fissure sealants, child prophylaxis, and early cavity prevention.',
    },
  ],
  fr: [
    {
      id: 'aesthetics',
      title: 'Esthétique Dentaire & Blanchiment',
      summary: 'Facettes céramiques Emax et éclaircissement professionnel au fauteuil ou à domicile.',
    },
    {
      id: 'implantology',
      title: 'Implantologie & All-on-4 / All-on-6',
      summary: 'Implants dentaires, sinus lift, greffes osseuses, PRGF et prothèses complètes All-on-4 / All-on-6.',
    },
    {
      id: 'prosthetics',
      title: 'Prothèse Dentaire',
      summary: 'Couronnes tout-zircone, céramique Emax et couronnes sur implant.',
    },
    {
      id: 'periodontics',
      title: 'Parodontologie',
      summary: 'Bilan parodontal, curetage sous-gingival et greffes gingivales.',
    },
    {
      id: 'orthodontics',
      title: 'Orthodontie',
      summary: 'Appareils fixes métalliques/esthétiques et aligneurs transparents.',
    },
    {
      id: 'endodontics',
      title: 'Endodontie',
      summary: 'Traitements canalaires par condensation à chaud (1 à 3 canaux).',
    },
    {
      id: 'surgery',
      title: 'Chirurgie Orale et Maxillo-Faciale',
      summary: 'Extractions simples et chirurgicales, dents de sagesse incluses, résections apicales.',
    },
    {
      id: 'prophylaxis',
      title: 'Prophylaxie & Hygiène Professionnelle',
      summary: 'Détartrage ultrasonique, Airflow (jet de poudre), polissage et bilans préventifs.',
    },
    {
      id: 'pedodontics',
      title: 'Pédodontie (Dentisterie Pédiatrique)',
      summary: 'Soins doux pour les enfants : scellement des sillons, prophylaxie et suivi de l’éruption dentaire.',
    },
  ],
}

export interface TeamMember {
  name: string
  initials: string
  photo: string | null
  hasCv: boolean
  serviceIds: SpecialtyId[]
  role: Record<Locale, string>
  languages?: Record<Locale, string>
  bio?: Record<Locale, string>
  education?: Record<Locale, string>
  highlights?: Record<Locale, string[]>
}

export const TEAM_MEMBERS: TeamMember[] = [
  {
    name: 'Dr. Radu-Eremia Opran',
    initials: 'RO',
    photo: '/images/clinic/doctors/dr-radu-opran.jpg',
    hasCv: true,
    serviceIds: ['implantology', 'surgery'],
    role: {
      ro: 'Medic Specialist • Competență Implantologie',
      en: 'Specialist Dental Surgeon • Implantology',
      fr: 'Chirurgien-Dentiste • Implantologie',
    },
    languages: {
      ro: 'Română, Franceză, Engleză, Spaniolă',
      en: 'Romanian, French, English, Spanish',
      fr: 'Roumain, Français, Anglais, Espagnol',
    },
    education: {
      ro: 'Doctor-Medic Stomatolog, Universitatea „Ovidius” Constanța (1994)',
      en: 'Doctor of Dental Medicine, Ovidius University of Constanța (1994)',
      fr: 'Docteur en Médecine Dentaire, Université « Ovidius » Constanța (1994)',
    },
    bio: {
      ro: 'Medic dentist cu practică activă în România și Franța (chirurgien-dentiste, La Crèche), specializat în implantologie, reabilitare implanto-protetică și fluxuri digitale 3D.',
      en: 'Dental surgeon actively practicing in both Romania and France (La Crèche), specializing in implantology, implant-prosthetic rehabilitation, and 3D digital workflows.',
      fr: 'Chirurgien-dentiste exerçant en Roumanie et en France (SEL Dr Radu Opran, La Crèche), spécialisé en implantologie, réhabilitation implanto-prothétique et flux numériques 3D.',
    },
    highlights: {
      ro: [
        'Atestat de studii complementare în Implantologie — Ministerul Sănătății (2008–2009)',
        'Curs postuniversitar „Abordări actuale în reabilitarea implanto-protetică” — SRRO / ADRE (2010)',
        'Certificat Protecție Radiologică în radiologia de diagnostic și intervențională (2011)',
        'Administrator SEL Dr Radu OPRAN, La Crèche, Franța (din 2025) & Președinte Let It Flow Dental Tech SAS (din 2026)',
        'Experiență avansată în scanare intraorală (3Shape TRIOS, Medit, AlliedStar) și CAD/CAM zirconiu',
      ],
      en: [
        'Postgraduate Competence in Implantology — Romanian Ministry of Health (2008–2009)',
        'Postgraduate Course in Implant-Prosthetic Rehabilitation — SRRO / ADRE (2010)',
        'Certification in Diagnostic & Interventional Radiation Protection (2011)',
        'Managing Dentist at SEL Dr Radu OPRAN, La Crèche, France (since 2025) & President of Let It Flow Dental Tech SAS (since 2026)',
        'Advanced digital dentistry workflow: 3Shape TRIOS, Medit, AlliedStar, and zirconia CAD/CAM',
      ],
      fr: [
        'Attestation d’études complémentaires en Implantologie — Ministère de la Santé (2008–2009)',
        'Formation postuniversitaire en Réhabilitation Implanto-Prothétique — SRRO / ADRE (2010)',
        'Certification en Radioprotection diagnostique et interventionnelle (2011)',
        'Chirurgien-dentiste gérant, SEL Dr Radu OPRAN (La Crèche, France, depuis 2025) & Président de Let It Flow Dental Tech SAS (depuis 2026)',
        'Maîtrise des flux numériques 3D : 3Shape TRIOS, Medit, AlliedStar et CFAO zircone',
      ],
    },
  },
  {
    name: 'Dr. Adriana-Ioana Sterie',
    initials: 'AS',
    photo: '/images/clinic/doctors/dr-adriana-sterie.jpg',
    hasCv: true,
    serviceIds: ['aesthetics', 'implantology', 'prosthetics', 'prophylaxis'],
    role: {
      ro: 'Medic Specialist • Estetică și Protetică Dentară',
      en: 'Specialist • Aesthetic & Prosthetic Dentistry',
      fr: 'Spécialiste • Esthétique et Prothèse Dentaire',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
    education: {
      ro: 'Absolventă UMF „Carol Davila” București (2001)',
      en: 'Graduate of Carol Davila University of Medicine and Pharmacy, Bucharest (2001)',
      fr: 'Diplômée de l’UMF « Carol Davila » Bucarest (2001)',
    },
    bio: {
      ro: 'Medic stomatolog specialist cu activitate în cadrul Clinicii Stomatologice Opran din 2001 și asociat-manager din 2012, dedicată esteticii dentare, proteticii și reabilitărilor personalizate.',
      en: 'Specialist in aesthetic and prosthetic dentistry with Opran Dental Clinic since 2001 and Associate Manager since 2012, focused on smile harmony and personalized restorations.',
      fr: 'Spécialiste en esthétique et prothèse dentaire au sein de la Clinique Dentaire Opran depuis 2001 et associée-gérante depuis 2012, dédiée à l’harmonie du sourire.',
    },
    highlights: {
      ro: [
        'Competence in Esthetics — Symposium International Viena (2015, 2017) & Poiana Brașov (2018)',
        'Advanced Digital and Esthetic Dentistry — Roma (2018) & Digital Indian Summer Modjaw — Barcelona (2022)',
        'Formation et Perfectionnement en Parodontologie et Implantologie — GEPI, Prof. Dr. Paul Mattout',
        'Bredent Group Days — Atena (2016) & New Horizons GBR Technique',
        'Congresul Internațional de Estetică Dentară (2024) & Congresul SRS București (2026)',
      ],
      en: [
        'Competence in Esthetics — International Symposium Vienna (2015, 2017) & Poiana Brașov (2018)',
        'Advanced Digital and Esthetic Dentistry — Rome (2018) & Digital Indian Summer Modjaw — Barcelona (2022)',
        'Periodontology & Implantology Postgraduate Training — GEPI, Prof. Paul Mattout',
        'Bredent Group Days — Athens (2016) & New Horizons GBR Technique',
        'International Congress of Aesthetic Dentistry (2024) & SRS Congress Bucharest (2026)',
      ],
      fr: [
        'Competence in Esthetics — Symposium International Vienne (2015, 2017) & Poiana Brașov (2018)',
        'Advanced Digital and Esthetic Dentistry — Rome (2018) & Digital Indian Summer Modjaw — Barcelone (2022)',
        'Formation et Perfectionnement en Parodontologie et Implantologie — GEPI, Prof. Paul Mattout',
        'Bredent Group Days — Athènes (2016) & Technique ROG (GBR)',
        'Congrès International d’Esthétique Dentaire (2024) & Congrès SRS Bucarest (2026)',
      ],
    },
  },
  {
    name: 'Dr. Mariana Smădu',
    initials: 'MS',
    photo: '/images/clinic/doctors/dr-mariana-smadu.jpg',
    hasCv: false,
    serviceIds: ['orthodontics', 'aesthetics', 'implantology', 'prosthetics', 'prophylaxis', 'pedodontics'],
    role: {
      ro: 'Medic Primar Dentist • Medic Primar Ortodont • Competență Radio-Diagnostic',
      en: 'Senior General Dentist • Senior Orthodontist • Diagnostic Radiology Competence',
      fr: 'Chirurgien-Dentiste Senior • Orthodontiste Senior • Compétence Radio-Diagnostic',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
  },
  {
    name: 'Dr. Virginia Pungaru',
    initials: 'VP',
    photo: '/images/clinic/doctors/dr-virginia-pungaru.jpg',
    hasCv: true,
    serviceIds: ['aesthetics', 'implantology', 'prosthetics', 'prophylaxis', 'pedodontics'],
    role: {
      ro: 'Medic Dentist Generalist • Competență Implantologie',
      en: 'General Dental Surgeon • Implantology',
      fr: 'Chirurgien-Dentiste • Implantologie',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
    education: {
      ro: 'Facultatea de Medicină Dentară, Universitatea Titu Maiorescu din București (2013)',
      en: 'Faculty of Dental Medicine, Titu Maiorescu University of Bucharest (2013)',
      fr: 'Faculté de Médecine Dentaire, Université Titu Maiorescu de Bucarest (2013)',
    },
    bio: {
      ro: 'Medic stomatolog generalist cu master în reabilitări orale cu agregare implantară și pregătire acreditată CNCAN în radiologie dentară, orientată spre prevenție și tratamente personalizate.',
      en: 'General dental surgeon holding a Master’s in Implant-Supported Oral Rehabilitation and CNCAN-accredited dental radiology training, focused on prevention and personalized care.',
      fr: 'Chirurgien-dentiste titulaire d’un Master en réhabilitation orale sur implants et d’une formation en radiologie dentaire accréditée CNCAN.',
    },
    highlights: {
      ro: [
        'Master în Reabilitări orale cu agregare implantară',
        'Competență în Implantologie dentară',
        'Pregătire de specialitate în radiologie dentară — curs acreditat CNCAN',
        'Participare constantă la cursuri de formare profesională continuă',
      ],
      en: [
        'Master’s Degree in Implant-Supported Oral Rehabilitation',
        'Postgraduate Competence in Dental Implantology',
        'Specialist training in Dental Radiology — CNCAN accredited',
        'Continuous postgraduate dental education',
      ],
      fr: [
        'Master en Réhabilitation orale sur implants',
        'Compétence en Implantologie dentaire',
        'Formation spécialisée en radiologie dentaire accréditée CNCAN',
        'Formation professionnelle continue régulière',
      ],
    },
  },
  {
    name: 'Dr. Anca Mindrican',
    initials: 'AM',
    photo: '/images/clinic/doctors/dr-anca-mindrican.jpg',
    hasCv: true,
    serviceIds: ['periodontics', 'prophylaxis'],
    role: {
      ro: 'Medic Specialist • Parodontologie',
      en: 'Specialist • Periodontics',
      fr: 'Spécialiste • Parodontologie',
    },
    languages: {
      ro: 'Română, Engleză, Franceză, Spaniolă',
      en: 'Romanian, English, French, Spanish',
      fr: 'Roumain, Anglais, Français, Espagnol',
    },
    education: {
      ro: 'UMF „Carol Davila” București — Facultatea de Medicină Dentară (2013) • Rezidențiat în Parodontologie (2015–2018)',
      en: 'Carol Davila University of Medicine and Pharmacy, Bucharest — Faculty of Dental Medicine (2013) • Residency in Periodontology (2015–2018)',
      fr: 'UMF « Carol Davila » Bucarest — Faculté de Médecine Dentaire (2013) • Internat en Parodontologie (2015–2018)',
    },
    bio: {
      ro: 'Medic specialist parodontologie cu 13 ani de experiență în medicina dentară, dedicată prevenției, diagnosticului și tratamentului afecțiunilor parodontale, precum și abordărilor moderne de management al țesuturilor moi.',
      en: 'Specialist in periodontology with 13 years of clinical experience in dentistry, dedicated to the prevention, diagnosis, and treatment of periodontal disease as well as modern soft tissue management.',
      fr: 'Spécialiste en parodontologie forte de 13 ans d’expérience en médecine dentaire, dédiée à la prévention, au diagnostic et au traitement des affections parodontales ainsi qu’aux approches modernes de gestion des tissus mous.',
    },
    highlights: {
      ro: [
        'Soft Tissue Management — Dr. Vanessa Frazão, București (9–10 noiembrie 2026)',
        'EuroPerio 11, Viena (14–17 mai 2025)',
        'Soft Tissue Management – A 4-Day Odyssey — Dr. Ricardo Kern, București (2–5 octombrie 2023)',
        'iPerio Masterclass by Prof. Giulio Rasperini, Piacenza (11–15 iulie 2022)',
        '3rd International Symposium, Florența (7–8 februarie 2020)',
        '2nd International Symposium San Raffaele, Florența (9–10 februarie 2018)',
      ],
      en: [
        'Soft Tissue Management — Dr. Vanessa Frazão, Bucharest (November 9–10, 2026)',
        'EuroPerio 11, Vienna (May 14–17, 2025)',
        'Soft Tissue Management – A 4-Day Odyssey — Dr. Ricardo Kern, Bucharest (October 2–5, 2023)',
        'iPerio Masterclass by Prof. Giulio Rasperini, Piacenza (July 11–15, 2022)',
        '3rd International Symposium, Florence (February 7–8, 2020)',
        '2nd International Symposium San Raffaele, Florence (February 9–10, 2018)',
      ],
      fr: [
        'Soft Tissue Management — Dr Vanessa Frazão, Bucarest (9–10 novembre 2026)',
        'EuroPerio 11, Vienne (14–17 mai 2025)',
        'Soft Tissue Management – A 4-Day Odyssey — Dr Ricardo Kern, Bucarest (2–5 octobre 2023)',
        'iPerio Masterclass par le Prof. Giulio Rasperini, Piacenza (11–15 juillet 2022)',
        '3rd International Symposium, Florence (7–8 février 2020)',
        '2nd International Symposium San Raffaele, Florence (9–10 février 2018)',
      ],
    },
  },
  {
    name: 'Dr. Andrei Grama',
    initials: 'AG',
    photo: '/images/clinic/doctors/dr-andrei-grama.jpg',
    hasCv: true,
    serviceIds: ['orthodontics'],
    role: {
      ro: 'Medic Specialist • Ortodonție, Ortopedie Dento-Facială & Terapie Miofuncțională',
      en: 'Specialist • Orthodontics, Dentofacial Orthopedics & Myofunctional Therapy',
      fr: 'Spécialiste • Orthodontie, Orthopédie Dento-Faciale & Thérapie Myofonctionnelle',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
    education: {
      ro: 'Absolvent UMF „Carol Davila” București (2015) • Rezidențiat de 3 ani în Ortodonție și Ortopedie Dento-Facială',
      en: 'Graduate of Carol Davila University of Medicine and Pharmacy, Bucharest (2015) • 3-Year Residency in Orthodontics & Dentofacial Orthopedics',
      fr: 'Diplômé de l’UMF « Carol Davila » Bucarest (2015) • Internat de 3 ans en Orthodontie et Orthopédie Dento-Faciale',
    },
    bio: {
      ro: 'Medic stomatolog specialist în ortodonție, ortopedie dento-facială și terapie miofuncțională, format prin rezidențiat de 3 ani la București după absolvirea UMF „Carol Davila” (2015).',
      en: 'Specialist in orthodontics, dentofacial orthopedics, and myofunctional therapy, completing a 3-year orthodontic residency in Bucharest after graduating from Carol Davila University (2015).',
      fr: 'Spécialiste en orthodontie, orthopédie dento-faciale et thérapie myofonctionnelle, formé au cours d’un internat de 3 ans à Bucarest après son diplôme de l’UMF « Carol Davila » (2015).',
    },
    highlights: {
      ro: [
        'Medic specialist ortodonție în urma rezidențiatului de 3 ani',
        'Formare de specialitate în ortodonție și ortopedie dento-facială',
        'Formare în terapie miofuncțională',
        'Participare constantă la cursuri și congrese naționale și internaționale de specialitate',
      ],
      en: [
        'Certified Orthodontic Specialist following a 3-year residency program',
        'Postgraduate training in orthodontics and dentofacial orthopedics',
        'Specialized training in myofunctional therapy',
        'Regular participation in national and international orthodontic courses and congresses',
      ],
      fr: [
        'Spécialiste en orthodontie à l’issue d’un internat de 3 ans',
        'Formation spécialisée en orthodontie et orthopédie dento-faciale',
        'Formation en thérapie myofonctionnelle',
        'Participation régulière aux cours et congrès nationaux et internationaux de spécialité',
      ],
    },
  },
  {
    name: 'Dr. Tudor Dogărescu',
    initials: 'TD',
    photo: '/images/clinic/doctors/dr-tudor-dogarescu.jpg',
    hasCv: false,
    serviceIds: ['endodontics'],
    role: {
      ro: 'Medic Specialist • Endodonție',
      en: 'Specialist • Endodontics',
      fr: 'Spécialiste • Endodontie',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
  },
  {
    name: 'Dr. George Stuparu',
    initials: 'GS',
    photo: '/images/clinic/doctors/dr-george-stuparu.jpg',
    hasCv: true,
    serviceIds: ['surgery', 'implantology'],
    role: {
      ro: 'Medic Specialist • Chirurgie Orală și Maxilo-Facială | Implantologie Dentară',
      en: 'Specialist • Oral & Maxillofacial Surgery | Dental Implantology',
      fr: 'Spécialiste • Chirurgie Orale et Maxillo-Faciale | Implantologie Dentaire',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
    education: {
      ro: 'UMF „Carol Davila” București — Medicină Dentară (2009), Medicină Generală (2013), Specializare Chirurgie Buco-Maxilo-Facială (2014)',
      en: 'Carol Davila University of Medicine and Pharmacy, Bucharest — Dental Medicine (2009), General Medicine (2013), Oral & Maxillofacial Surgery Specialization (2014)',
      fr: 'UMF « Carol Davila » Bucarest — Médecine Dentaire (2009), Médecine Générale (2013), Spécialisation en Chirurgie Orale et Maxillo-Faciale (2014)',
    },
    bio: {
      ro: 'Medic cu peste 15 ani de experiență profesională, cu pregătire în medicină dentară, medicină generală și chirurgie buco-maxilo-facială. Specializat în implantologie dentară, implantologie ghidată digital și chirurgie orală complexă.',
      en: 'Specialist with over 15 years of clinical experience trained in dental medicine, general medicine, and oral & maxillofacial surgery, focusing on dental implantology, digitally guided implant placement, and complex oral surgery.',
      fr: 'Praticien fort de plus de 15 ans d’expérience, diplômé en médecine dentaire, médecine générale et chirurgie orale et maxillo-faciale, spécialisé en implantologie dentaire guidée numériquement et chirurgie orale complexe.',
    },
    highlights: {
      ro: [
        'Inserarea implanturilor dentare și implantologie ghidată digital',
        'Chirurgie preimplantară, augmentări osoase și sinus lift',
        'Extracții dentare complexe și extracția molarilor de minte incluși',
        'Rezecții apicale și chistectomii',
        'Formare și perfecționare continuă în implantologie și chirurgie oro-maxilo-facială',
      ],
      en: [
        'Dental implant placement and digitally guided implantology',
        'Pre-implant surgery, bone augmentation, and sinus lift',
        'Complex dental extractions and impacted wisdom tooth surgery',
        'Apicoectomies and cystectomies',
        'Continuing postgraduate training in implantology and oral & maxillofacial surgery',
      ],
      fr: [
        'Pose d’implants dentaires et implantologie guidée numériquement',
        'Chirurgie pré-implantaire, augmentations osseuses et sinus lift',
        'Extractions dentaires complexes et dents de sagesse incluses',
        'Résections apicales et kystectomies',
        'Formation continue en implantologie et chirurgie orale et maxillo-faciale',
      ],
    },
  },
]

export const CLINIC_STAFF: TeamMember[] = [
  {
    name: 'Florina Cămăraș',
    initials: 'FC',
    photo: '/images/clinic/doctors/florina-camaras.jpg',
    hasCv: false,
    serviceIds: [],
    role: {
      ro: 'Office Manager • Programări & Relații Pacienți',
      en: 'Office Manager • Appointments & Patient Coordination',
      fr: 'Office Manager • Rendez-vous & Accueil Patients',
    },
    languages: { ro: 'Română, Engleză', en: 'Romanian, English', fr: 'Roumain, Anglais' },
    bio: {
      ro: 'Office managerul clinicii. Vă ajută cu programările și cu informațiile de care aveți nevoie pentru vizita la clinică.',
      en: 'Clinic Office Manager. Assists you with scheduling appointments and all the information you need for your visit.',
      fr: 'Office manager de la clinique. Elle vous accompagne pour vos prises de rendez-vous et toutes les informations nécessaires à votre visite.',
    },
  },
  {
    name: 'Mihaela Rădulescu',
    initials: 'MR',
    photo: '/images/clinic/doctors/mihaela-radulescu.jpg',
    hasCv: false,
    serviceIds: [],
    role: {
      ro: 'Asistent Medical Coordonator',
      en: 'Coordinating Dental Assistant',
      fr: 'Assistante Médicale Coordinatrice',
    },
  },
]

export interface TariffItem {
  id: string
  category: Record<Locale, string>
  name: Record<Locale, string>
  priceLabel: string
  unitPriceRon: number
  unitPriceEur: number
  isRange?: boolean
  calculatorEnabled?: boolean
}

export const TARIFF_CATALOG: TariffItem[] = [
  // 1. Consultație și diagnostic
  {
    id: 'consultatie',
    category: { ro: 'Consultație și diagnostic', en: 'Consultation & Diagnostics', fr: 'Consultation & Diagnostic' },
    name: { ro: 'Consultație stomatologică', en: 'Dental Consultation', fr: 'Consultation dentaire' },
    priceLabel: '200 lei',
    unitPriceRon: 200,
    unitPriceEur: 40,
    calculatorEnabled: true,
  },
  // 2. Profilaxie
  {
    id: 'profilaxie',
    category: { ro: 'Profilaxie', en: 'Prevention & Prophylaxis', fr: 'Prophylaxie' },
    name: {
      ro: 'Profilaxie (detartraj cu ultrasunete, airflow, periaj profesional, fluorizare și indicații igienă orală)',
      en: 'Complete Prophylaxis (ultrasonic scaling, airflow, professional polishing, fluoridation)',
      fr: 'Prophylaxie complète (détartrage ultrasonique, airflow, polissage, fluoration)',
    },
    priceLabel: '370 lei',
    unitPriceRon: 370,
    unitPriceEur: 74,
    calculatorEnabled: true,
  },
  // 3. Tratament albire profesională
  {
    id: 'albire-zoom',
    category: { ro: 'Albire profesională', en: 'Professional Whitening', fr: 'Blanchiment professionnel' },
    name: {
      ro: 'Albire dentară profesională lampă Zoom Philips',
      en: 'In-office professional teeth whitening (Philips Zoom)',
      fr: 'Éclaircissement dentaire professionnel au fauteuil (Zoom Philips)',
    },
    priceLabel: '1.450 lei',
    unitPriceRon: 1450,
    unitPriceEur: 290,
    calculatorEnabled: true,
  },
  {
    id: 'albire-acasa',
    category: { ro: 'Albire profesională', en: 'Professional Whitening', fr: 'Blanchiment professionnel' },
    name: {
      ro: 'Albire dentară profesională cu gel în gutiere (acasă)',
      en: 'Take-home professional tray whitening',
      fr: 'Éclaircissement dentaire par gouttières à domicile',
    },
    priceLabel: '950 lei',
    unitPriceRon: 950,
    unitPriceEur: 190,
    calculatorEnabled: true,
  },
  // 4. Implantologie
  {
    id: 'implant-anyridge',
    category: { ro: 'Implantologie', en: 'Implantology', fr: 'Implantologie' },
    name: { ro: 'Implant dentar Anyridge (Megagen)', en: 'Anyridge (Megagen) Dental Implant', fr: 'Implant dentaire Anyridge (Megagen)' },
    priceLabel: '3.000 lei',
    unitPriceRon: 3000,
    unitPriceEur: 600,
    calculatorEnabled: true,
  },
  {
    id: 'implant-bredent',
    category: { ro: 'Implantologie', en: 'Implantology', fr: 'Implantologie' },
    name: { ro: 'Implant dentar Bredent', en: 'Bredent Dental Implant', fr: 'Implant dentaire Bredent' },
    priceLabel: '4.000 lei',
    unitPriceRon: 4000,
    unitPriceEur: 800,
    calculatorEnabled: true,
  },
  {
    id: 'sinus-lift',
    category: { ro: 'Implantologie', en: 'Implantology', fr: 'Implantologie' },
    name: { ro: 'Sinus lift', en: 'Sinus lift', fr: 'Élévation sinusienne (Sinus lift)' },
    priceLabel: '2.500 lei',
    unitPriceRon: 2500,
    unitPriceEur: 500,
    calculatorEnabled: true,
  },
  {
    id: 'aditie-os',
    category: { ro: 'Implantologie', en: 'Implantology', fr: 'Implantologie' },
    name: { ro: 'Adiție os / membrană', en: 'Bone graft / membrane', fr: 'Greffe osseuse / membrane' },
    priceLabel: '2.000 – 3.500 lei',
    unitPriceRon: 2000,
    unitPriceEur: 400,
    isRange: true,
    calculatorEnabled: true,
  },
  {
    id: 'prgf',
    category: { ro: 'Implantologie', en: 'Implantology', fr: 'Implantologie' },
    name: { ro: 'PRGF', en: 'PRGF (Plasma Rich in Growth Factors)', fr: 'PRGF (Plasma riche en facteurs de croissance)' },
    priceLabel: '1.100 lei',
    unitPriceRon: 1100,
    unitPriceEur: 220,
    calculatorEnabled: true,
  },
  // 5. Protetică
  {
    id: 'coroana-zirconiu',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Coroană full zirconiu', en: 'Full zirconia crown', fr: 'Couronne tout-zircone' },
    priceLabel: '1.500 lei',
    unitPriceRon: 1500,
    unitPriceEur: 300,
    calculatorEnabled: true,
  },
  {
    id: 'coroana-emax',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Coroană ceramică Emax', en: 'Emax ceramic crown', fr: 'Couronne céramique Emax' },
    priceLabel: '1.900 lei',
    unitPriceRon: 1900,
    unitPriceEur: 380,
    calculatorEnabled: true,
  },
  {
    id: 'fateta-emax',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Fațetă dentară Emax', en: 'Emax porcelain veneer', fr: 'Facette dentaire Emax' },
    priceLabel: '1.900 lei',
    unitPriceRon: 1900,
    unitPriceEur: 380,
    calculatorEnabled: true,
  },
  {
    id: 'coroana-zirconiu-implant',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Coroană full zirconiu pe implant', en: 'Full zirconia crown on implant', fr: 'Couronne tout-zircone sur implant' },
    priceLabel: '2.400 lei',
    unitPriceRon: 2400,
    unitPriceEur: 480,
    calculatorEnabled: true,
  },
  {
    id: 'coroana-mc-implant',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Coroană metaloceramică pe implant', en: 'Porcelain-fused-to-metal crown on implant', fr: 'Couronne céramo-métallique sur implant' },
    priceLabel: '1.800 lei',
    unitPriceRon: 1800,
    unitPriceEur: 360,
    calculatorEnabled: true,
  },
  {
    id: 'coroana-mc',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Coroană metaloceramică', en: 'Porcelain-fused-to-metal crown', fr: 'Couronne céramo-métallique' },
    priceLabel: '950 lei',
    unitPriceRon: 950,
    unitPriceEur: 190,
  },
  {
    id: 'coroana-provizorie',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: { ro: 'Coroană provizorie', en: 'Temporary crown', fr: 'Couronne provisoire' },
    priceLabel: '200 lei',
    unitPriceRon: 200,
    unitPriceEur: 40,
  },
  {
    id: 'allon4-titan-compozit',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: {
      ro: 'Lucrare protetică finală ALL-ON-4 / ALL-ON-6 — Infrastructură TITAN, coroane compozit fizionomic',
      en: 'Final ALL-ON-4 / ALL-ON-6 prosthesis — Titanium bar with aesthetic composite teeth',
      fr: 'Prothèse définitive ALL-ON-4 / ALL-ON-6 — Infrastructure Titane, dents composite esthétique',
    },
    priceLabel: 'de la 14.000 lei',
    unitPriceRon: 14000,
    unitPriceEur: 2800,
    isRange: true,
    calculatorEnabled: true,
  },
  {
    id: 'allon4-crco-zirconiu',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: {
      ro: 'Lucrare protetică finală ALL-ON-4 / ALL-ON-6 — Infrastructură Cr-Co, coroane din ZIRCONIU',
      en: 'Final ALL-ON-4 / ALL-ON-6 prosthesis — Cr-Co bar with Zirconia crowns',
      fr: 'Prothèse définitive ALL-ON-4 / ALL-ON-6 — Infrastructure Cr-Co, couronnes Zircone',
    },
    priceLabel: 'de la 16.000 lei',
    unitPriceRon: 16000,
    unitPriceEur: 3200,
    isRange: true,
    calculatorEnabled: true,
  },
  {
    id: 'allon4-titan-zirconiu',
    category: { ro: 'Protetică', en: 'Prosthetics', fr: 'Prothèse' },
    name: {
      ro: 'Lucrare protetică finală ALL-ON-4 / ALL-ON-6 — Infrastructură TITAN, coroane din ZIRCONIU',
      en: 'Final ALL-ON-4 / ALL-ON-6 prosthesis — Titanium bar with Zirconia crowns',
      fr: 'Prothèse définitive ALL-ON-4 / ALL-ON-6 — Infrastructure Titane, couronnes Zircone',
    },
    priceLabel: 'de la 21.000 lei',
    unitPriceRon: 21000,
    unitPriceEur: 4200,
    isRange: true,
    calculatorEnabled: true,
  },
  // 6. Parodontologie
  {
    id: 'paro-consultatie',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Consultație parodontologie', en: 'Periodontal consultation', fr: 'Consultation parodontale' },
    priceLabel: '200 lei',
    unitPriceRon: 200,
    unitPriceEur: 40,
  },
  {
    id: 'paro-igienizare',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Igienizare supragingivală', en: 'Supragingival scaling', fr: 'Détartrage supragingival' },
    priceLabel: '370 lei',
    unitPriceRon: 370,
    unitPriceEur: 74,
  },
  {
    id: 'parodontometrie',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Parodontometrie', en: 'Periodontal charting', fr: 'Bilan parodontal (parodontométrie)' },
    priceLabel: '150 lei',
    unitPriceRon: 150,
    unitPriceEur: 30,
  },
  {
    id: 'chiuretaj-inchis',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Chiuretaj subgingival / dinte (câmp închis)', en: 'Closed subgingival curettage / tooth', fr: 'Curetage sous-gingival fermé / dent' },
    priceLabel: '100 lei',
    unitPriceRon: 100,
    unitPriceEur: 20,
  },
  {
    id: 'chiuretaj-deschis',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Chiuretaj subgingival / dinte (câmp deschis)', en: 'Open flap curettage / tooth', fr: 'Curetage sous-gingival ouvert / dent' },
    priceLabel: '200 lei',
    unitPriceRon: 200,
    unitPriceEur: 40,
  },
  {
    id: 'grefa-simpla',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Grefă gingie simplă', en: 'Simple gum graft', fr: 'Greffe gingivale simple' },
    priceLabel: '1.500 lei',
    unitPriceRon: 1500,
    unitPriceEur: 300,
  },
  {
    id: 'grefa-complexa',
    category: { ro: 'Parodontologie', en: 'Periodontics', fr: 'Parodontologie' },
    name: { ro: 'Grefă gingie complexă', en: 'Complex gum graft', fr: 'Greffe gingivale complexe' },
    priceLabel: '2.000 lei',
    unitPriceRon: 2000,
    unitPriceEur: 400,
  },
  // 7. Ortodonție
  {
    id: 'orto-metalic',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Tratament ortodontic aparat fix metalic / arcadă', en: 'Fixed metal braces / arch', fr: 'Appareil fixe métallique / arcade' },
    priceLabel: '1.000 EUR',
    unitPriceRon: 5000,
    unitPriceEur: 1000,
  },
  {
    id: 'orto-fizionomic',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Tratament ortodontic aparat fix fizionomic / arcadă', en: 'Fixed aesthetic braces / arch', fr: 'Appareil fixe esthétique / arcade' },
    priceLabel: '1.300 EUR',
    unitPriceRon: 6500,
    unitPriceEur: 1300,
  },
  {
    id: 'orto-conventional',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Tratament ortodontic cu aparat fix convențional / arcadă', en: 'Conventional fixed appliance / arch', fr: 'Appareil fixe conventionnel / arcade' },
    priceLabel: '3.000 lei',
    unitPriceRon: 3000,
    unitPriceEur: 600,
  },
  {
    id: 'orto-spark',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Tratament ortodontic cu alignere SPARK', en: 'SPARK clear aligners treatment', fr: 'Traitement par aligneurs SPARK' },
    priceLabel: 'de la 9.000 lei',
    unitPriceRon: 9000,
    unitPriceEur: 1800,
    isRange: true,
    calculatorEnabled: true,
  },
  {
    id: 'orto-indepartat',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Îndepărtare aparat fix', en: 'Fixed braces removal', fr: 'Dépose d’appareil fixe' },
    priceLabel: '250 lei',
    unitPriceRon: 250,
    unitPriceEur: 50,
  },
  {
    id: 'orto-retainer',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Retainer', en: 'Fixed retainer', fr: 'Contention fixe (retainer)' },
    priceLabel: '800 lei',
    unitPriceRon: 800,
    unitPriceEur: 160,
  },
  {
    id: 'orto-gutiera',
    category: { ro: 'Ortodonție', en: 'Orthodontics', fr: 'Orthodontie' },
    name: { ro: 'Gutieră de contenție', en: 'Retention tray', fr: 'Gouttière de contention' },
    priceLabel: '800 lei',
    unitPriceRon: 800,
    unitPriceEur: 160,
  },
  // 8. Odontoterapie
  {
    id: 'obturatie-1',
    category: { ro: 'Odontoterapie', en: 'Restorative Dentistry', fr: 'Soins conservateurs' },
    name: { ro: 'Obturație compozit 1 suprafață', en: '1-surface composite filling', fr: 'Composite 1 face' },
    priceLabel: '300 lei',
    unitPriceRon: 300,
    unitPriceEur: 60,
  },
  {
    id: 'obturatie-2',
    category: { ro: 'Odontoterapie', en: 'Restorative Dentistry', fr: 'Soins conservateurs' },
    name: { ro: 'Obturație compozit 2 suprafețe', en: '2-surface composite filling', fr: 'Composite 2 faces' },
    priceLabel: '320 lei',
    unitPriceRon: 320,
    unitPriceEur: 64,
  },
  {
    id: 'obturatie-3',
    category: { ro: 'Odontoterapie', en: 'Restorative Dentistry', fr: 'Soins conservateurs' },
    name: { ro: 'Obturație compozit 3 suprafețe', en: '3-surface composite filling', fr: 'Composite 3 faces' },
    priceLabel: '350 lei',
    unitPriceRon: 350,
    unitPriceEur: 70,
  },
  {
    id: 'obturatie-fibra',
    category: { ro: 'Odontoterapie', en: 'Restorative Dentistry', fr: 'Soins conservateurs' },
    name: { ro: 'Obturație compozit și fibră de sticlă', en: 'Composite & fiberglass restoration', fr: 'Composite et fibre de verre' },
    priceLabel: '380 lei',
    unitPriceRon: 380,
    unitPriceEur: 76,
  },
  // 9. Endodonție
  {
    id: 'endo-1',
    category: { ro: 'Endodonție', en: 'Endodontics', fr: 'Endodontie' },
    name: { ro: 'Tratament endodontic 1 canal (condensare la cald)', en: 'Single-canal root canal therapy', fr: 'Traitement canalaire 1 canal' },
    priceLabel: '550 lei',
    unitPriceRon: 550,
    unitPriceEur: 110,
  },
  {
    id: 'endo-23',
    category: { ro: 'Endodonție', en: 'Endodontics', fr: 'Endodontie' },
    name: { ro: 'Tratament endodontic 2–3 canale (condensare la cald)', en: '2–3 canal root canal therapy', fr: 'Traitement canalaire 2–3 canaux' },
    priceLabel: '650 lei',
    unitPriceRon: 650,
    unitPriceEur: 130,
    calculatorEnabled: true,
  },
  {
    id: 'endo-drenaj',
    category: { ro: 'Endodonție', en: 'Endodontics', fr: 'Endodontie' },
    name: { ro: 'Drenaj endodontic', en: 'Endodontic drainage', fr: 'Drainage endodontique' },
    priceLabel: '150 lei',
    unitPriceRon: 150,
    unitPriceEur: 30,
  },
  // 10. Chirurgie dentară
  {
    id: 'extractie-simpla',
    category: { ro: 'Chirurgie dentară', en: 'Oral Surgery', fr: 'Chirurgie dentaire' },
    name: { ro: 'Extracție simplă', en: 'Simple extraction', fr: 'Extraction simple' },
    priceLabel: '300 lei',
    unitPriceRon: 300,
    unitPriceEur: 60,
  },
  {
    id: 'extractie-molar-minte',
    category: { ro: 'Chirurgie dentară', en: 'Oral Surgery', fr: 'Chirurgie dentaire' },
    name: { ro: 'Extracție molar de minte', en: 'Wisdom tooth extraction', fr: 'Extraction dent de sagesse' },
    priceLabel: '350 lei',
    unitPriceRon: 350,
    unitPriceEur: 70,
  },
  {
    id: 'extractie-chirurgicala',
    category: { ro: 'Chirurgie dentară', en: 'Oral Surgery', fr: 'Chirurgie dentaire' },
    name: { ro: 'Extracție chirurgicală', en: 'Surgical extraction', fr: 'Extraction chirurgicale' },
    priceLabel: '400 lei',
    unitPriceRon: 400,
    unitPriceEur: 80,
  },
  {
    id: 'molar-semiinclus',
    category: { ro: 'Chirurgie dentară', en: 'Oral Surgery', fr: 'Chirurgie dentaire' },
    name: { ro: 'Extracție molar de minte semiinclus', en: 'Partially impacted wisdom tooth', fr: 'Dent de sagesse semi-incluse' },
    priceLabel: '450 lei',
    unitPriceRon: 450,
    unitPriceEur: 90,
  },
  {
    id: 'molar-inclus',
    category: { ro: 'Chirurgie dentară', en: 'Oral Surgery', fr: 'Chirurgie dentaire' },
    name: { ro: 'Extracție molar de minte inclus', en: 'Fully impacted wisdom tooth', fr: 'Dent de sagesse incluse' },
    priceLabel: '650 lei',
    unitPriceRon: 650,
    unitPriceEur: 130,
  },
  {
    id: 'rezectie-apicala',
    category: { ro: 'Chirurgie dentară', en: 'Oral Surgery', fr: 'Chirurgie dentaire' },
    name: { ro: 'Rezecție apicală (fără material)', en: 'Apicoectomy (excluding graft material)', fr: 'Résection apicale (hors matériau)' },
    priceLabel: '650 lei',
    unitPriceRon: 650,
    unitPriceEur: 130,
  },
  // 11. Pedodonție
  {
    id: 'pedo-profilaxie',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Profilaxie copil (periaj profesional, airflow, fluorizare)', en: 'Child prophylaxis (polishing, airflow, fluoride)', fr: 'Prophylaxie enfant' },
    priceLabel: '290 lei',
    unitPriceRon: 290,
    unitPriceEur: 58,
  },
  {
    id: 'pedo-obturatie',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Obturație dinte temporar', en: 'Primary tooth filling', fr: 'Obturation dent temporaire' },
    priceLabel: '250 lei',
    unitPriceRon: 250,
    unitPriceEur: 50,
  },
  {
    id: 'pedo-sigilare-temp',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Sigilare dinte temporar', en: 'Primary tooth sealant', fr: 'Scellement dent temporaire' },
    priceLabel: '160 lei',
    unitPriceRon: 160,
    unitPriceEur: 32,
  },
  {
    id: 'pedo-sigilare-perm',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Sigilare dinte permanent', en: 'Permanent tooth sealant', fr: 'Scellement dent permanente' },
    priceLabel: '180 lei',
    unitPriceRon: 180,
    unitPriceEur: 36,
  },
  {
    id: 'pedo-canal',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Tratament de canal dinte temporar', en: 'Primary tooth root canal', fr: 'Traitement canalaire dent temporaire' },
    priceLabel: '250 lei',
    unitPriceRon: 250,
    unitPriceEur: 50,
  },
  {
    id: 'pedo-drenaj',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Drenaj (pedodonție)', en: 'Pediatric drainage', fr: 'Drainage (pédodontie)' },
    priceLabel: '150 lei',
    unitPriceRon: 150,
    unitPriceEur: 30,
  },
  {
    id: 'pedo-coafaj',
    category: { ro: 'Pedodonție', en: 'Pediatric Dentistry', fr: 'Pédodontie' },
    name: { ro: 'Coafaj', en: 'Pulp capping', fr: 'Coiffage pulpaire' },
    priceLabel: '150 lei',
    unitPriceRon: 150,
    unitPriceEur: 30,
  },
]

export const GALLERY_ITEMS = [
  { src: '/images/clinic/gallery/cabinet-1.jpg', label: { ro: 'Cabinet Stomatologic 1', en: 'Dental Suite 1', fr: 'Salle de soins 1' } },
  { src: '/images/clinic/gallery/cabinet-2.jpg', label: { ro: 'Cabinet Stomatologic 2', en: 'Dental Suite 2', fr: 'Salle de soins 2' } },
  { src: '/images/clinic/gallery/radiologie-1.jpg', label: { ro: 'Radiologie Digitală', en: 'Digital Radiology', fr: 'Radiologie numérique' } },
  { src: '/images/clinic/gallery/radiologie-2.jpg', label: { ro: 'Investigații Radiologice Digitale', en: 'Digital X-Ray Imaging', fr: 'Imagerie radiologique numérique' } },
  { src: '/images/clinic/gallery/servicii-1.jpg', label: { ro: 'Echipamente Moderne', en: 'Modern Equipment', fr: 'Équipements modernes' } },
  { src: '/images/clinic/gallery/servicii-2.jpg', label: { ro: 'Tratament în Cabinet', en: 'In-Suite Clinical Care', fr: 'Soins en salle clinique' } },
  { src: '/images/clinic/gallery/calitate-1.jpg', label: { ro: 'Instrumentar & Monitor Intraoral', en: 'Dental Unit & Intraoral Monitor', fr: 'Unité dentaire et écran intra-oral' } },
  { src: '/images/clinic/gallery/calitate-2.jpg', label: { ro: 'Recepție & Zonă de Așteptare', en: 'Reception & Waiting Lounge', fr: 'Réception et espace d’accueil' } },
  { src: '/images/technologies/laborator-dentar.webp', label: { ro: 'Laborator Tehnică Dentară (ilustrativ)', en: 'Dental Laboratory (illustrative)', fr: 'Laboratoire dentaire (illustratif)' } },
]

export const DEMO_TESTIMONIALS = [
  {
    author: 'Robert Koets — Olanda',
    quote:
      'All that I can say about this Clinic is to congratulate them on blending Touring with Dentistry. The quick response convinced me to proceed into this two-way win trip.',
  },
  {
    author: 'Dan Pastia — România',
    quote:
      'Am întâlnit la Clinica Opran un important accent pus pe aspectul oricărui tip de lucrare și aceeași preocupare pentru deplina informare asupra procedurilor implicate.',
  },
]

export const PROJECT_EU_DATA = {
  title: {
    ro: '„Modernizare tehnologică Clinica Stomatologică Opran”',
    en: '“Technological Modernization of Opran Dental Clinic” (official title: „Modernizare tehnologică Clinica Stomatologică Opran”)',
    fr: '« Modernisation technologique de la Clinique Dentaire Opran » (titre officiel : « Modernizare tehnologică Clinica Stomatologică Opran »)',
  } as Record<Locale, string>,
  beneficiary: 'CLINICA STOMATOLOGICA OPRAN S.R.L.',
  mysmis: 'MySMIS 339392',
  program: {
    ro: 'Programul Regional București-Ilfov 2021–2027 (Prioritatea 1, Obiectiv specific RSO1.3, Acțiunea 1.8, apel PR BI P1/1.8/1/2024)',
    en: 'Bucharest-Ilfov Regional Programme 2021–2027 (Priority 1, Specific Objective RSO1.3, Action 1.8, Call PR BI P1/1.8/1/2024)',
    fr: 'Programme Régional Bucarest-Ilfov 2021–2027 (Priorité 1, Objectif spécifique RSO1.3, Action 1.8, Appel PR BI P1/1.8/1/2024)',
  } as Record<Locale, string>,
  location: {
    ro: 'Municipiul București, Sector 1, Str. Știrbei Vodă nr. 94, et. 1, ap. 2',
    en: 'Bucharest, Sector 1, 94 Știrbei Vodă St., 1st Floor, Suite 2, Romania',
    fr: 'Bucarest, Secteur 1, 94 rue Știrbei Vodă, 1er étage, Appt. 2, Roumanie',
  } as Record<Locale, string>,
  period: '01.10.2026 – 30.09.2027',
  periodNote: {
    ro: '01.10.2026 – 30.09.2027 (Contract de finanțare semnat la 07.10.2026)',
    en: '01.10.2026 – 30.09.2027 (Grant agreement signed on 07.10.2026)',
    fr: '01.10.2026 – 30.09.2027 (Contrat de financement signé le 07.10.2026)',
  } as Record<Locale, string>,
  totalValue: {
    ro: '1.433.499,77 lei',
    en: '1,433,499.77 RON (lei)',
    fr: '1 433 499,77 RON (lei)',
  } as Record<Locale, string>,
  eligibleValue: '1.424.811,72 lei',
  euContribution: {
    ro: '455.935,06 lei – valoarea eligibilă nerambursabilă din partea Uniunii Europene (Fondul European de Dezvoltare Regională)',
    en: '455,935.06 RON – non-reimbursable eligible funding from the European Union (European Regional Development Fund – ERDF)',
    fr: '455 935,06 RON – financement éligible non remboursable de l’Union européenne (Fonds européen de développement régional – FEDER)',
  } as Record<Locale, string>,
  nationalContribution: {
    ro: '683.902,59 lei – valoarea eligibilă nerambursabilă din buget de stat',
    en: '683,902.59 RON – non-reimbursable eligible funding from the Romanian State Budget',
    fr: '683 902,59 RON – financement éligible non remboursable issu du budget national roumain',
  } as Record<Locale, string>,
  ownContribution: {
    ro: '284.974,07 lei – contribuția proprie a Beneficiarului la cheltuielile eligibile; 8.688,05 lei – cheltuieli neeligibile suportate de Beneficiar',
    en: '284,974.07 RON – Beneficiary’s own co-financing for eligible expenses; 8,688.05 RON – non-eligible expenses covered by the Beneficiary',
    fr: '284 974,07 RON – contribution propre du Bénéficiaire aux dépenses éligibles ; 8 688,05 RON – dépenses non éligibles prises en charge par le Bénéficiaire',
  } as Record<Locale, string>,
  generalObjective: {
    ro: 'Creșterea competitivității și sustenabilității CLINICA STOMATOLOGICĂ OPRAN S.R.L. prin modernizarea infrastructurii medicale, achiziția de echipamente de ultimă generație, adoptarea unor soluții sustenabile și eficiente energetic și dezvoltarea vizibilității clinicii pe piețele internaționale.',
    en: 'Increasing the competitiveness and sustainability of CLINICA STOMATOLOGICĂ OPRAN S.R.L. by modernizing medical infrastructure, acquiring next-generation dental equipment, adopting sustainable and energy-efficient solutions, and expanding the clinic’s visibility on international markets.',
    fr: 'Accroître la compétitivité et la durabilité de CLINICA STOMATOLOGICĂ OPRAN S.R.L. grâce à la modernisation de l’infrastructure médicale, l’acquisition d’équipements dentaires de dernière génération, l’adoption de solutions durables et économes en énergie, ainsi que le développement de la visibilité internationale de la clinique.',
  } as Record<Locale, string>,
  specificObjectives: {
    ro: [
      'Modernizarea și extinderea capacității tehnologice prin achiziția de echipamente stomatologice de ultimă generație;',
      'Tranziția către un model de funcționare mai sustenabil și eficient energetic, cu consum redus de resurse;',
      'Internaționalizarea clinicii prin certificarea sistemului de management al calității ISO 9001, dezvoltarea prezenței digitale și promovarea pe piețele externe.',
    ],
    en: [
      'Modernizing and expanding technological capacity through the acquisition of next-generation dental equipment;',
      'Transitioning toward a more sustainable and energy-efficient operating model with reduced resource consumption;',
      'Internationalizing the clinic through ISO 9001 quality management system certification, digital presence development, and promotion in external markets.',
    ],
    fr: [
      'Moderniser et étendre la capacité technologique par l’acquisition d’équipements dentaires de dernière génération ;',
      'Opérer la transition vers un modèle de fonctionnement plus durable et économe en énergie, à consommation réduite de ressources ;',
      'Internationaliser la clinique grâce à la certification du système de management de la qualité ISO 9001, au développement de sa présence numérique et à sa promotion sur les marchés étrangers.',
    ],
  } as Record<Locale, string[]>,
  expectedResults: {
    ro: 'Achiziția și integrarea în activitatea clinicii a 26 de echipamente și dotări stomatologice moderne, grupate în 25 de poziții de investiție (două unituri dentare, autoclav, compresor, fiziodispenser, aparat de piezochirurgie, sisteme de aspirație, aparat de imagistică intraorală cu senzori, două scanere intraorale, echipamente pentru endodonție, cameră intraorală cu monitor, sistem de obturare gutapercă, microscop, micromotor, baie cu ultrasunete, lupe, lămpi de fotopolimerizare, laser dentar și sistem de iluminat LED).',
    en: 'Acquisition and integration into clinical operations of 26 modern dental devices and assets grouped into 25 investment items (two dental units, autoclave, compressor, physiodispenser, piezosurgery unit, suction systems, intraoral imaging unit with digital sensors, two intraoral scanners, endodontic equipment, intraoral camera with monitor, warm gutta-percha obturation system, operating microscope, micromotor, ultrasonic bath, magnification loupes, curing lights, dental laser, and LED lighting system).',
    fr: 'Acquisition et intégration dans l’activité clinique de 26 équipements et matériels dentaires modernes regroupés en 25 postes d’investissement (deux fauteuils dentaires, autoclave, compresseur, physiodispenser, appareil de piézochirurgie, systèmes d’aspiration, appareil d’imagerie intra-orale à capteurs, deux scanners intra-oraux, équipements d’endodontie, caméra intra-orale avec moniteur, système d’obturation à la gutta-percha, microscope, micromoteur, bain ultrasonore, loupes, lampes à photopolymériser, laser dentaire et système d’éclairage LED).',
  } as Record<Locale, string>,
  pressReleaseUrl:
    'https://comunicate-proiecte.ro/comunicate-presa/clinica-stomatologica-opran-srl-release-339392',
}
