import type { Locale } from '@/lib/i18n'

export interface LegalSection {
  heading: string
  paragraphs: string[]
  bullets?: string[]
}

export interface LegalDocument {
  eyebrow: string
  title: string
  updatedAt: string
  intro: string
  sections: LegalSection[]
}

export const PRIVACY_POLICY: Record<Locale, LegalDocument> = {
  ro: {
    eyebrow: 'PROTECȚIA DATELOR • GDPR',
    title: 'Politica de Confidențialitate',
    updatedAt: 'Actualizată la 04.12.2026',
    intro:
      'Prezenta politică descrie modul în care CLINICA STOMATOLOGICA OPRAN S.R.L. prelucrează datele cu caracter personal colectate prin intermediul website-ului www.opran.ro, în conformitate cu Regulamentul (UE) 2016/679 (GDPR) și legislația națională aplicabilă în domeniul medical.',
    sections: [
      {
        heading: '1. Operatorul de date cu caracter personal',
        paragraphs: [
          'Operatorul datelor este CLINICA STOMATOLOGICA OPRAN S.R.L., CUI 12864043, J2000003182404, cu sediul în Str. Știrbei Vodă nr. 94, et. 1, ap. 2, Sector 1, București, e-mail: florina@opran.ro, telefon: +40 721 842 904.',
        ],
      },
      {
        heading: '2. Categorii de date prelucrate și scopuri',
        paragraphs: [
          'Prelucrăm datele furnizate voluntar de dvs. în formularele de solicitare a programărilor, evaluărilor orientative de cost sau contact (nume, prenume, adresă de e-mail, număr de telefon, specialitatea sau medicul ales, precum și eventuale note transmise de dvs.) exclusiv în următoarele scopuri:',
        ],
        bullets: [
          'Contactarea dvs. de către recepția clinicii pentru stabilirea și confirmarea unei programări în cabinet sau a unei consultații video preliminare;',
          'Transmiterea unei estimări orientative personalizate la solicitarea dvs.;',
          'Îndeplinirea obligațiilor legale aplicabile unităților medicale și asigurarea securității tehnice a website-ului.',
        ],
      },
      {
        heading: '3. Temeiul juridic și protecția datelor privind sănătatea',
        paragraphs: [
          'Prelucrarea se întemeiază pe consimțământul dvs. explicit (art. 6 alin. (1) lit. a) și art. 9 alin. (2) lit. a) GDPR), pe demersurile precontractuale la cererea pacientului (art. 6 alin. (1) lit. b) GDPR) și pe obligațiile legale din domeniul sănătății.',
          'Clinica Stomatologică Opran aplică o politică strictă de separare a datelor: nicio informație privind starea de sănătate, conținutul formularelor, procedurile selectate în calculatorul de costuri sau detaliile programărilor nu este transmisă către platforme de publicitate (Google Ads, Meta / Facebook / Instagram) și nu este utilizată pentru remarketing medical.',
        ],
      },
      {
        heading: '4. Durata stocării și destinatarii datelor',
        paragraphs: [
          'Solicitările transmise prin website sunt păstrate pe durata necesară soluționării programării și comunicării cu pacientul, iar documentația medicală ulterioară este arhivată conform termenelor legale prevăzute de legislația medicală și fiscală din România. Datele pot fi accesate exclusiv de personalul autorizat al clinicii și de furnizorii tehnici de găzduire sau comunicații contractați în baza acordurilor de prelucrare a datelor (art. 28 GDPR), în Spațiul Economic European.',
        ],
      },
      {
        heading: '5. Drepturile dvs. conform GDPR',
        paragraphs: [
          'Aveți dreptul de acces, rectificare, ștergere („dreptul de a fi uitat”, în limitele obligațiilor legale de arhivare medicală), restricționare a prelucrării, portabilitate, opoziție și retragere a consimțământului în orice moment, prin e-mail la florina@opran.ro. De asemenea, aveți dreptul de a depune o plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP — www.dataprotection.ro).',
        ],
      },
    ],
  },
  en: {
    eyebrow: 'DATA PROTECTION • GDPR',
    title: 'Privacy Policy',
    updatedAt: 'Last updated: December 4, 2026',
    intro:
      'This Privacy Policy explains how CLINICA STOMATOLOGICA OPRAN S.R.L. processes personal data collected via www.opran.ro in accordance with Regulation (EU) 2016/679 (GDPR) and applicable Romanian healthcare regulations.',
    sections: [
      {
        heading: '1. Data Controller',
        paragraphs: [
          'The data controller is CLINICA STOMATOLOGICA OPRAN S.R.L., Tax ID (CUI) 12864043, Trade Register J2000003182404, located at 94 Știrbei Vodă St., 1st Floor, Suite 2, Sector 1, Bucharest, Romania. Email: florina@opran.ro, Phone: +40 721 842 904.',
        ],
      },
      {
        heading: '2. Categories of Data & Purposes',
        paragraphs: [
          'We process personal data voluntarily submitted through appointment, video consultation, or cost estimation forms (full name, email, phone number, preferred specialty/doctor, and optional notes) strictly for:',
        ],
        bullets: [
          'Enabling our reception desk to schedule and confirm your in-clinic appointment or preliminary video consultation;',
          'Providing a non-binding, personalized treatment cost estimate upon your request;',
          'Complying with healthcare legal obligations and ensuring website technical security.',
        ],
      },
      {
        heading: '3. Legal Basis & Strict Health-Data Separation',
        paragraphs: [
          'Processing is based on your explicit consent (Art. 6(1)(a) and Art. 9(2)(a) GDPR), pre-contractual steps requested by you (Art. 6(1)(b) GDPR), and statutory healthcare obligations.',
          'Zero-PHI Marketing Policy: We NEVER transmit health-related information, form contents, selected calculator procedures, or appointment details to advertising platforms (Google Ads, Meta / Facebook / Instagram), nor do we build medical remarketing audiences.',
        ],
      },
      {
        heading: '4. Retention & Data Processors',
        paragraphs: [
          'Website inquiries are retained only for as long as needed to coordinate your consultation, while clinical records created upon treatment are archived per statutory Romanian medical retention laws. Data is processed within the EEA by authorized clinic staff and vetted technical processors bound by GDPR Art. 28 Data Processing Agreements.',
        ],
      },
      {
        heading: '5. Your GDPR Rights',
        paragraphs: [
          'You have the right to access, rectify, erase (within statutory medical record limits), restrict, or object to processing, request data portability, and withdraw consent at any time by writing to florina@opran.ro. You also have the right to lodge a complaint with the Romanian Data Protection Authority (ANSPDCP — www.dataprotection.ro).',
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'PROTECTION DES DONNÉES • RGPD',
    title: 'Politique de Confidentialité',
    updatedAt: 'Mise à jour : 4 décembre 2026',
    intro:
      'La présente politique décrit la manière dont CLINICA STOMATOLOGICA OPRAN S.R.L. traite les données personnelles collectées sur www.opran.ro conformément au Règlement (UE) 2016/679 (RGPD) et à la législation médicale applicable.',
    sections: [
      {
        heading: '1. Responsable du traitement',
        paragraphs: [
          'Le responsable du traitement est CLINICA STOMATOLOGICA OPRAN S.R.L., CUI 12864043, J2000003182404, 94 rue Știrbei Vodă, 1er étage, appt. 2, Secteur 1, Bucarest, Roumanie. E-mail : florina@opran.ro, Téléphone : +40 721 842 904.',
        ],
      },
      {
        heading: '2. Données collectées et finalités',
        paragraphs: [
          'Nous traitons les données transmises volontairement via nos formulaires de demande de rendez-vous, de téléconsultation ou de devis indicatif (nom, prénom, e-mail, téléphone, spécialité ou praticien souhaité, remarques éventuelles) uniquement afin de :',
        ],
        bullets: [
          'Permettre à notre réception de vous contacter pour confirmer votre rendez-vous à Bucarest ou votre téléconsultation préliminaire ;',
          'Établir une estimation personnalisée et indicative à votre demande ;',
          'Respecter nos obligations légales médicales et assurer la sécurité du site.',
        ],
      },
      {
        heading: '3. Base légale et confidentialité médicale',
        paragraphs: [
          'Le traitement repose sur votre consentement explicite (art. 6(1)(a) et art. 9(2)(a) du RGPD), sur les mesures précontractuelles prises à votre demande (art. 6(1)(b)) et sur nos obligations légales.',
          'Aucune donnée de santé, aucun contenu de formulaire, aucune procédure sélectionnée dans le simulateur ni aucun détail de rendez-vous n’est transmis aux plateformes publicitaires (Google Ads, Meta / Facebook / Instagram).',
        ],
      },
      {
        heading: '4. Conservation et sous-traitants',
        paragraphs: [
          'Les demandes en ligne sont conservées le temps nécessaire au suivi de votre prise de rendez-vous, tandis que les dossiers médicaux sont archivés conformément aux durées légales roumaines. L’hébergement et le traitement s’effectuent dans l’EEE auprès de prestataires soumis à des accords conformes à l’art. 28 du RGPD.',
        ],
      },
      {
        heading: '5. Vos droits RGPD',
        paragraphs: [
          'Vous disposez des droits d’accès, de rectification, d’effacement (sous réserve des obligations légales d’archivage médical), de limitation, d’opposition, de portabilité et de retrait du consentement à tout moment à l’adresse florina@opran.ro, ainsi que du droit de réclamation auprès de l’autorité compétente (ANSPDCP — www.dataprotection.ro).',
        ],
      },
    ],
  },
}

export const COOKIE_POLICY: Record<Locale, LegalDocument> = {
  ro: {
    eyebrow: 'TRANSPARENȚĂ • CONSENT MODE V2',
    title: 'Politica de Cookie-uri',
    updatedAt: 'Actualizată la 04.12.2026',
    intro:
      'Website-ul www.opran.ro utilizează cookie-uri și tehnologii locale de stocare pentru funcționarea corectă a site-ului și, doar cu acordul dvs. explicit, pentru măsurarea agregată și anonimizată a traficului.',
    sections: [
      {
        heading: '1. Ce sunt cookie-urile?',
        paragraphs: [
          'Cookie-urile sunt fișiere text de mici dimensiuni stocate în browserul dvs. atunci când vizitați un site web. Acestea nu conțin viruși și nu accesează informațiile de pe dispozitivul dvs.',
        ],
      },
      {
        heading: '2. Categorii de cookie-uri utilizate',
        paragraphs: ['Site-ul utilizează două categorii principale de stocare:'],
        bullets: [
          'Cookie-uri strict necesare: asigură funcționarea de bază a paginilor, preferința de limbă (RO / EN / FR), securitatea formularelor și salvarea opțiunii dvs. privind cookie-urile (`opran_gdpr_consent_v2`). Acestea sunt active permanent și nu necesită consimțământ.',
          'Cookie-uri de analiză anonimizată (opționale): activate exclusiv după ce apăsați „Acceptă toate” în bannerul de consimțământ. Sunt utilizate pentru statistici agregate de trafic (pagini vizitate, durată, dispozitiv), cu respectarea principiului de minimizare a datelor.',
        ],
      },
      {
        heading: '3. Fără profilare medicală și fără date de sănătate',
        paragraphs: [
          'În conformitate cu politica clinicii și legislația aplicabilă serviciilor medicale, nu utilizăm cookie-uri pentru a crea audiențe de remarketing pe baza paginilor de tratamente consultate și nu transmitem date medicale către platforme terțe.',
        ],
      },
      {
        heading: '4. Cum puteți modifica sau retrage consimțământul',
        paragraphs: [
          'Puteți modifica oricând opțiunea dvs. folosind linkul „Preferințe cookie-uri” din subsolul fiecărei pagini sau din setările browserului dvs. (ștergerea sau blocarea cookie-urilor).',
        ],
      },
    ],
  },
  en: {
    eyebrow: 'TRANSPARENCY • CONSENT MODE V2',
    title: 'Cookie Policy',
    updatedAt: 'Last updated: December 4, 2026',
    intro:
      'www.opran.ro uses essential cookies and local storage for reliable site operation and, strictly with your explicit opt-in consent, anonymized traffic analytics.',
    sections: [
      {
        heading: '1. What Are Cookies?',
        paragraphs: [
          'Cookies are small text files stored in your browser when you visit a website. They help remember preferences and ensure secure operation without accessing files on your device.',
        ],
      },
      {
        heading: '2. Categories of Cookies Used',
        paragraphs: ['We group storage into two clear categories:'],
        bullets: [
          'Strictly necessary cookies: required for core page navigation, language routing (RO / EN / FR), form security, and recording your consent choice (`opran_gdpr_consent_v2`).',
          'Optional anonymized analytics cookies: loaded only if you click “Accept all”. Used strictly for aggregate performance metrics (visits, language selection, page load speed).',
        ],
      },
      {
        heading: '3. No Medical Profiling',
        paragraphs: [
          'We do not build advertising or remarketing audiences based on dental procedures you browse, and no health information is ever shared via analytics or ad pixels.',
        ],
      },
      {
        heading: '4. Managing Your Preferences',
        paragraphs: [
          'You can change or withdraw your consent at any time via the “Cookie Preferences” button in the website footer or through your browser privacy settings.',
        ],
      },
    ],
  },
  fr: {
    eyebrow: 'TRANSPARENCE • CONSENT MODE V2',
    title: 'Politique de Cookies',
    updatedAt: 'Mise à jour : 4 décembre 2026',
    intro:
      'Le site www.opran.ro utilise des cookies strictement nécessaires à son bon fonctionnement et, uniquement avec votre accord explicite, des mesures d’audience anonymisées.',
    sections: [
      {
        heading: '1. Qu’est-ce qu’un cookie ?',
        paragraphs: [
          'Un cookie est un petit fichier texte enregistré dans votre navigateur lors de la consultation d’un site web afin d’assurer le fonctionnement technique et la mémorisation de vos choix.',
        ],
      },
      {
        heading: '2. Catégories de cookies utilisés',
        paragraphs: ['Nous utilisons deux catégories principales :'],
        bullets: [
          'Cookies strictement nécessaires : indispensables à la navigation, au choix de langue (RO / EN / FR), à la sécurité des formulaires et à la mémorisation de votre consentement (`opran_gdpr_consent_v2`).',
          'Cookies de mesure d’audience anonymisés (facultatifs) : activés uniquement après votre clic sur « Tout accepter » pour des statistiques agrégées de fréquentation.',
        ],
      },
      {
        heading: '3. Absence de profilage médical',
        paragraphs: [
          'Aucune audience publicitaire ni aucun ciblage n’est créé à partir des traitements dentaires consultés, et aucune donnée de santé n’est transmise à des tiers.',
        ],
      },
      {
        heading: '4. Gérer vos préférences',
        paragraphs: [
          'Vous pouvez modifier ou retirer votre consentement à tout moment via le bouton « Préférences cookies » en pied de page ou via les paramètres de votre navigateur.',
        ],
      },
    ],
  },
}
