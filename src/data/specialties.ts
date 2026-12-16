import type { Locale } from '@/lib/i18n'

export interface SpecialtyFAQ {
  q: string
  a: string
}

export interface SpecialtyVisual {
  src: string
  alt: Record<Locale, string>
  illustrative: boolean
}

export interface SpecialtyItem {
  slug: string
  priority?: boolean
  videoId?: string
  relatedTechnologySlugs: string[]
  doctorNames: string[]
  bookingSpecialtyId: string
  cardImage: SpecialtyVisual
  detailImage: SpecialtyVisual
  title: Record<Locale, string>
  shortSubtitle: Record<Locale, string>
  metaDescription: Record<Locale, string>
  overview: Record<Locale, string[]>
  stages: Record<Locale, { title: string; detail: string }[]>
  indications: Record<Locale, string[]>
  limitations: Record<Locale, string[]>
  faqs: Record<Locale, SpecialtyFAQ[]>
}

export const SPECIALTIES: SpecialtyItem[] = [
  {
    slug: 'estetica-dentara',
    priority: true,
    videoId: 'fatete-ceramice',
    relatedTechnologySlugs: [
      'laborator-dentar-propriu',
      'scanare-intraorala-3d',
      'lupe-magnificare-unituri-dentare',
    ],
    doctorNames: ['Dr. Adriana-Ioana Sterie', 'Dr. Mariana Smădu', 'Dr. Virginia Pungaru'],
    bookingSpecialtyId: 'aesthetics',
    cardImage: {
      src: '/images/specialties/estetica-dentara-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru estetică dentară — zâmbet natural cu proporții armonioase',
        en: 'Illustrative aesthetic dentistry visual showing a natural harmonious smile',
        fr: 'Visuel illustratif d’esthétique dentaire montrant un sourire naturel et harmonieux',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/estetica-dentara-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru consultația de estetică dentară și evaluarea nuanței dentare',
        en: 'Illustrative clinical consultation for aesthetic dentistry and digital smile design',
        fr: 'Illustration d’une consultation d’esthétique dentaire et de simulation numérique du sourire',
      },
      illustrative: true,
    },
    title: {
      ro: 'Estetică Dentară',
      en: 'Aesthetic Dentistry',
      fr: 'Esthétique Dentaire',
    },
    shortSubtitle: {
      ro: 'Fațete ceramice, albire profesională, estetica zâmbetului',
      en: 'Ceramic veneers, professional whitening, smile aesthetics',
      fr: 'Facettes céramiques, éclaircissement dentaire, harmonie du sourire',
    },
    metaDescription: {
      ro: 'Fațete ceramice, albire profesională și reabilitări estetice naturale la Clinica Stomatologică Opran din București, în colaborare directă cu laboratorul propriu.',
      en: 'Ceramic veneers, professional whitening, and natural smile design at Opran Dental Clinic in Bucharest, supported by our in-house dental laboratory.',
      fr: 'Facettes céramiques, blanchiment professionnel et esthétique du sourire à la Clinique Dentaire Opran à Bucarest, avec laboratoire dentaire intégré.',
    },
    overview: {
      ro: [
        'Estetica dentară la Clinica Stomatologică Opran urmărește un zâmbet natural, echilibrat cu trăsăturile feței și sănătatea gingiilor, fără aspect artificial.',
        'Lucrăm integrat cu laboratorul propriu de tehnică dentară pentru realizarea fațetelor ceramice și a restaurărilor estetice, astfel încât culoarea, transluciditatea și textura să poată fi ajustate precis împreună cu pacientul.',
      ],
      en: [
        'Aesthetic dentistry at Opran Dental Clinic focuses on natural harmony—matching tooth proportions, enamel translucency, and gum aesthetics to your facial features without an artificial look.',
        'Because our dental laboratory operates inside the clinic, Dr. Adriana-Ioana Sterie and our technicians fine-tune ceramic veneer shades and morphology directly chairside, saving valuable time for international visitors.',
      ],
      fr: [
        'L’esthétique dentaire à la Clinique Dentaire Opran privilégie un sourire naturel et harmonieux, respectueux de votre morphologie faciale et de vos gencives.',
        'La présence de notre laboratoire de prothèse intégré permet d’ajuster directement au fauteuil la teinte, la translucidité et la forme de vos facettes céramiques, tout en optimisant les délais pour nos patients venus de France.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Consultație estetică și evaluare foto/imagistică',
          detail: 'Analizăm sănătatea dentară, gingiile, ocluzia și așteptările dvs. estetice.',
        },
        {
          title: 'Igienizare și pregătire preliminară',
          detail: 'Tratăm eventualele carii sau inflamații gingivale și realizăm, dacă este indicată, albirea dentară.',
        },
        {
          title: 'Previzualizare, preparare conservatoare și scanare',
          detail: 'Preparăm minim invaziv smalțul și realizăm scanarea intraorală digitală în clinică, transmisă direct către laboratorul dentar.',
        },
        {
          title: 'Probă și cimentare adezivă',
          detail: 'Verificăm adaptarea și nuanța împreună cu tehnicianul, apoi cimentăm definitiv fațetele.',
        },
      ],
      en: [
        {
          title: 'Aesthetic Assessment & Diagnostics',
          detail: 'Evaluating enamel health, periodontal stability, bite dynamics, and your smile goals.',
        },
        {
          title: 'Pre-Aesthetic Hygiene & Preparation',
          detail: 'Treating any decay or gum inflammation first and performing whitening if planned.',
        },
        {
          title: 'Conservative Preparation & 3D Intraoral Scan',
          detail: 'Minimally invasive enamel preparation followed by in-clinic 3D intraoral scanning sent directly to our dental laboratory.',
        },
        {
          title: 'Try-In & Adhesive Bonding',
          detail: 'Chairside shade validation with our technician followed by precision adhesive bonding.',
        },
      ],
      fr: [
        {
          title: 'Bilan esthétique et clinique',
          detail: 'Analyse de l’émail, de la santé gingivale, de l’occlusion et de vos attentes.',
        },
        {
          title: 'Préparation et soins préalables',
          detail: 'Détartrage, traitement des caries éventuelles et éclaircissement si indiqué.',
        },
        {
          title: 'Préparation mini-invasive et scan intra-oral',
          detail: 'Préparation conservatrice de l’émail et scan intra-oral 3D réalisé en clinique et transmis directement au laboratoire intégré.',
        },
        {
          title: 'Essayage esthétique et collage',
          detail: 'Validation de la teinte en direct puis collage adhésif définitif de précision.',
        },
      ],
    },
    indications: {
      ro: [
        'Discromii dentare rezistente la albire și modificări de culoare ale smalțului;',
        'Spațieri (diasteme, treme) sau ușoare asimetrii de formă ori lungime;',
        'Fracturi minore ale marginilor incisale și uzură dentară incipientă;',
        'Albire profesională în cabinet sau la domiciliu pe dinți sănătoși.',
      ],
      en: [
        'Intrinsic tooth discoloration unresponsive to bleaching;',
        'Small gaps (diastema) or mild shape and length asymmetries;',
        'Chipped incisal edges and early enamel wear;',
        'In-office or supervised take-home whitening on healthy natural teeth.',
      ],
      fr: [
        'Colorations résistantes au blanchiment dentaire ;',
        'Légers espacements (diastèmes) ou asymétries de forme ;',
        'Petites fractures des bords incisifs et usure modérée de l’émail ;',
        'Éclaircissement professionnel au fauteuil ou en gouttières ambulatoires.',
      ],
    },
    limitations: {
      ro: [
        'Fațetele nu se aplică pe dinți cu carii netratate sau boală parodontală activă;',
        'Bruxismul sever necesită echilibrare ocluzală și gutieră de protecție nocturnă;',
        'Albirea dentară nu modifică culoarea coroanelor sau obturațiilor existente.',
      ],
      en: [
        'Veneers cannot be bonded over untreated decay or active periodontal inflammation;',
        'Heavy bruxism (teeth grinding) requires occlusal management and a protective nightguard;',
        'Dental whitening does not lighten existing crowns, veneers, or composite fillings.',
      ],
      fr: [
        'Les facettes nécessitent des dents sans caries actives et des gencives saines ;',
        'En cas de bruxisme sévère, une gouttière de protection nocturne est indispensable ;',
        'Le blanchiment n’éclaircit pas les couronnes ou composites existants.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Cât durează realizarea fațetelor ceramice?',
          a: 'De regulă, tratamentul complet se desfășoară în 2–3 vizite pe parcursul a 5–7 zile lucrătoare, facilitate de laboratorul nostru propriu.',
        },
        {
          q: 'Este necesară șlefuirea agresivă a dinților?',
          a: 'Protocolul modern urmărește o preparare minim invazivă, strict în stratul de smalț, adaptată fiecărui caz clinic.',
        },
      ],
      en: [
        {
          q: 'How long does ceramic veneer treatment take?',
          a: 'Typically 2–3 visits over 5–7 working days, streamlined by our in-house dental laboratory.',
        },
        {
          q: 'Do teeth need to be heavily ground down?',
          a: 'No. Modern protocols rely on conservative preparation within the enamel layer wherever clinically feasible.',
        },
      ],
      fr: [
        {
          q: 'Combien de jours prévoir pour des facettes céramiques ?',
          a: 'En général 2 à 3 séances réparties sur 5 à 7 jours ouvrés grâce à notre laboratoire intégré.',
        },
        {
          q: 'Les dents sont-elles très taillées ?',
          a: 'Non, nous privilégions une préparation ultra-conservatrice respectant au maximum l’émail naturel.',
        },
      ],
    },
  },
  {
    slug: 'implantologie',
    priority: true,
    videoId: 'implant-dentar',
    relatedTechnologySlugs: [
      'diagnostic-digital',
      'piezochirurgie',
      'scanare-intraorala-3d',
      'sterilizare',
    ],
    doctorNames: ['Dr. Radu-Eremia Opran', 'Dr. George Stuparu'],
    bookingSpecialtyId: 'implantology',
    cardImage: {
      src: '/images/specialties/implantologie-card.webp',
      alt: {
        ro: 'Model anatomic ilustrativ de implant dentar cu bont protetic și coroană ceramică',
        en: 'Illustrative anatomical dental implant model showing fixture, abutment, and crown',
        fr: 'Modèle anatomique illustratif d’implant dentaire avec pilier et couronne céramique',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/implantologie-detail.webp',
      alt: {
        ro: 'Ilustrație a explicației planului de tratament cu implant dentar și radiografie panoramică',
        en: 'Illustrative consultation explaining single-tooth implant placement and X-ray planning',
        fr: 'Illustration d’un échange clinique présentant le plan de traitement par implant dentaire',
      },
      illustrative: true,
    },
    title: {
      ro: 'Implantologie Dentară',
      en: 'Dental Implantology',
      fr: 'Implantologie Dentaire',
    },
    shortSubtitle: {
      ro: 'Implanturi dentare, adiție osoasă, sinus lift',
      en: 'Dental implants, bone augmentation, sinus lift',
      fr: 'Implants dentaires, greffe osseuse, sinus lift',
    },
    metaDescription: {
      ro: 'Implanturi dentare, sinus lift și adiție osoasă la Clinica Stomatologică Opran București. Echipă coordonată de Dr. Radu-Eremia Opran, cu experiență clinică în România și Franța.',
      en: 'Single and multiple dental implants, bone grafting, and sinus lift at Opran Dental Clinic in Bucharest, led by Dr. Radu-Eremia Opran.',
      fr: 'Implants dentaires, greffe osseuse et sinus lift à Bucarest avec le Dr Radu-Eremia Opran, chirurgien-dentiste exerçant également en France.',
    },
    overview: {
      ro: [
        'Implantul dentar reprezintă soluția modernă pentru înlocuirea unuia sau mai multor dinți lipsă fără a afecta dinții vecini sănătoși.',
        'Sub coordonarea Dr. Radu-Eremia Opran — cu practică activă atât în România, cât și în Franța — clinica integrează evaluarea radiologică, intervenția chirurgicală (inclusiv adiții osoase și sinus lift atunci când volumul osos este redus) și etapa protetică în colaborare cu laboratorul propriu.',
      ],
      en: [
        'A dental implant replaces the root of a missing tooth without grinding down healthy adjacent teeth, preserving both jawbone volume and natural chewing comfort.',
        'Coordinated by Dr. Radu-Eremia Opran—who practices in both Romania and France—each implant plan combines on-site diagnostics, surgical placement (including bone augmentation or sinus lift when required), and precision prosthetics.',
      ],
      fr: [
        'L’implant dentaire remplace la racine d’une dent absente sans mutiler les dents voisines saines, préservant ainsi le capital osseux et le confort masticatoire.',
        'Sous la coordination du Dr Radu-Eremia Opran — exerçant en Roumanie et en France — chaque plan implantaire associe imagerie sur place, chirurgie (y compris greffe osseuse ou sinus lift si nécessaire) et prothèse sur mesure.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Diagnostic clinic și imagistic',
          detail: 'Evaluarea stării generale de sănătate, a ocluziei și a volumului osos disponibil.',
        },
        {
          title: 'Intervenția chirurgicală (și adiție osoasă, dacă este indicată)',
          detail: 'Inserarea implantului sub anestezie locală, într-o ședință controlată și confortabilă.',
        },
        {
          title: 'Perioada de osteointegrare',
          detail: 'Integrarea biologică a implantului în os (de regulă 3–6 luni, în funcție de caz).',
        },
        {
          title: 'Etapa protetică definitivă',
          detail: 'Scanarea intraorală digitală în clinică, transmisă direct la laborator, atașarea bontului protetic și montarea coroanei din zirconiu sau ceramică.',
        },
      ],
      en: [
        {
          title: 'Clinical & Radiographic Planning',
          detail: 'Reviewing medical history, occlusion, and jawbone dimensions.',
        },
        {
          title: 'Implant Placement (with Grafting if Needed)',
          detail: 'Minimally invasive placement under local anesthesia, with sinus lift or bone augmentation when indicated.',
        },
        {
          title: 'Osseointegration Phase',
          detail: 'Biological bone healing around the implant (typically 3–6 months depending on bone quality).',
        },
        {
          title: 'Prosthetic Crown Delivery',
          detail: 'In-clinic digital 3D scanning sent directly to our lab, custom abutment connection, and final ceramic or zirconia crown.',
        },
      ],
      fr: [
        {
          title: 'Bilan clinique et radiologique',
          detail: 'Analyse de votre état de santé général, de l’occlusion et du volume osseux.',
        },
        {
          title: 'Pose de l’implant (et comblement osseux si indiqué)',
          detail: 'Intervention sous anesthésie locale avec éventuel sinus lift ou greffe osseuse.',
        },
        {
          title: 'Phase d’ostéointégration',
          detail: 'Cicatrisation biologique entre l’os et l’implant (en général 3 à 6 mois).',
        },
        {
          title: 'Réalisation de la couronne définitive',
          detail: 'Scan intra-oral numérique au cabinet transmis directement au laboratoire, pose du pilier et couronne sur mesure.',
        },
      ],
    },
    indications: {
      ro: [
        'Lipsa unui singur dinte sau a mai multor dinți;',
        'Resorbție osoasă ce poate fi compensată prin adiție osoasă sau sinus lift;',
        'Pacienți cu igienă orală bună și stare generală echilibrată.',
      ],
      en: [
        'Single or multiple missing teeth;',
        'Reduced posterior bone height manageable via sinus lift or bone augmentation;',
        'Patients with controlled systemic health and good oral hygiene.',
      ],
      fr: [
        'Absence d’une ou plusieurs dents ;',
        'Déficit osseux pouvant être traité par greffe osseuse ou sinus lift ;',
        'Patients présentant un état de santé général équilibré et une bonne hygiène.',
      ],
    },
    limitations: {
      ro: [
        'Diabetul necontrolat, fumatul intens sau tratamentele cu anumite medicamente osoase necesită evaluare medicală atentă;',
        'Boala parodontală activă trebuie stabilizată înaintea inserării implanturilor;',
        'Respectarea controalelor periodice și a igienei este esențială pentru longevitatea implantului.',
      ],
      en: [
        'Uncontrolled diabetes, heavy smoking, or certain bone-metabolism medications require strict medical clearance;',
        'Active gum disease must be treated prior to implant surgery;',
        'Regular professional hygiene maintenance is mandatory for long-term implant health.',
      ],
      fr: [
        'Un diabète non équilibré, un tabagisme important ou certains traitements osseux nécessitent un avis médical préalable ;',
        'Toute parodontite active doit être stabilisée avant la pose d’implants ;',
        'Un suivi prophylactique régulier est indispensable à la pérennité de l’implant.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Cum se organizează vizitele pentru pacienții din străinătate?',
          a: 'De regulă sunt necesare două etape: prima vizită (2–4 zile) pentru inserarea implantului și a doua vizită (după 3–6 luni, 5–7 zile) pentru coroana definitivă.',
        },
        {
          q: 'Este dureroasă inserarea unui implant?',
          a: 'Intervenția se realizează sub anestezie locală eficientă, iar disconfortul postoperator este de obicei ușor și controlabil cu medicația recomandată.',
        },
      ],
      en: [
        {
          q: 'How many trips to Bucharest are needed for international patients?',
          a: 'Typically two trips: Visit 1 (2–4 days) for implant placement, and Visit 2 (5–7 days after 3–6 months of healing) for the final prosthetic crown.',
        },
        {
          q: 'Is dental implant surgery painful?',
          a: 'The procedure is performed under effective local anesthesia; post-operative soreness is usually mild and well managed with standard medication.',
        },
      ],
      fr: [
        {
          q: 'Combien de séjours à Bucarest prévoir depuis la France ?',
          a: 'En général deux séjours : un premier séjour de 2 à 4 jours pour la pose de l’implant, puis un second de 5 à 7 jours après 3 à 6 mois de cicatrisation pour la couronne définitive.',
        },
        {
          q: 'L’intervention est-elle douloureuse ?',
          a: 'La pose s’effectue sous anesthésie locale ; les suites opératoires sont habituellement modérées et bien maîtrisées.',
        },
      ],
    },
  },
  {
    slug: 'reabilitare-all-on-4',
    priority: true,
    videoId: 'all-on-4',
    relatedTechnologySlugs: [
      'diagnostic-digital',
      'laborator-dentar-propriu',
      'scanare-intraorala-3d',
      'piezochirurgie',
    ],
    doctorNames: ['Dr. Adriana-Ioana Sterie', 'Dr. Mariana Smădu', 'Dr. Virginia Pungaru'],
    bookingSpecialtyId: 'implantology',
    cardImage: {
      src: '/images/specialties/reabilitare-all-on-4-card.webp',
      alt: {
        ro: 'Model ilustrativ de reabilitare dentară completă All-on-4 / All-on-6 pe implanturi',
        en: 'Illustrative All-on-4 / All-on-6 full-arch restoration model supported on implants',
        fr: 'Modèle illustratif de réhabilitation complète All-on-4 / All-on-6 sur implants dentaires',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/reabilitare-all-on-4-detail.webp',
      alt: {
        ro: 'Ilustrație a consultației pentru reabilitare completă All-on-4 / All-on-6 cu model anatomic și imagistică 3D',
        en: 'Illustrative All-on-4 / All-on-6 consultation reviewing an anatomical full-arch model and 3D plan',
        fr: 'Illustration d’une consultation All-on-4 / All-on-6 présentant le modèle d’arcade complète et le bilan radiologique',
      },
      illustrative: true,
    },
    title: {
      ro: 'Reabilitare All-on-4 / All-on-6',
      en: 'All-on-4 / All-on-6 Full-Arch Rehabilitation',
      fr: 'Réhabilitation Complète All-on-4 / All-on-6',
    },
    shortSubtitle: {
      ro: 'Dinți ficși, concepuți individualizat — reabilitări orale complete pe implanturi',
      en: 'Fixed teeth, individually designed — full-arch restorations on 4 or 6 implants',
      fr: 'Des dents fixes, conçues pour vous — réhabilitations complètes sur 4 ou 6 implants',
    },
    metaDescription: {
      ro: 'Reabilitare completă a arcadei prin sistemul All-on-4 / All-on-6 la Clinica Stomatologică Opran București: dinți ficși pe 4 sau 6 implanturi și laborator dentar integrat.',
      en: 'Full-arch All-on-4 / All-on-6 dental implant restoration at Opran Dental Clinic in Bucharest with integrated radiology and in-house lab.',
      fr: 'Réhabilitation complète All-on-4 / All-on-6 à la Clinique Dentaire Opran à Bucarest : bridge fixe sur 4 ou 6 implants et laboratoire intégré.',
    },
    overview: {
      ro: [
        'Reabilitarea de tip All-on-4 / All-on-6 oferă pacienților cu edentație totală sau cu dinți irecuperabili posibilitatea de a recăpăta o dantură fixă pe o întreagă arcadă, sprijinită pe 4 sau 6 implanturi poziționate strategic, fiecare restaurare fiind concepută individualizat.',
        'Conceptul clinică–radiologie–laborator propriu al Clinicii Stomatologice Opran este esențial în reabilitările complexe, permițând scanarea intraorală digitală în clinică, transmiterea directă la laborator și adaptarea precisă a lucrărilor provizorii și definitive.',
      ],
      en: [
        'All-on-4 / All-on-6 full-arch rehabilitation enables patients missing all teeth—or facing failing dentition—to transition to a fixed, non-removable full-arch bridge anchored on 4 or 6 strategically placed implants, individually designed for your anatomy.',
        'Our 3-in-1 Bucharest setup (surgery suites, digital radiology, and in-house laboratory) streamlines complex full-arch reconstructions with in-clinic digital scanning and close prosthetic supervision.',
      ],
      fr: [
        'La technique All-on-4 / All-on-6 permet aux patients édentés complets ou présentant une denture non conservable de retrouver des dents fixes sur 4 ou 6 implants positionnés de manière stratégique, chaque restauration étant conçue individuellement.',
        'Notre organisation 3-en-1 (blocs de soins, radiologie, scan intra-oral et laboratoire dentaire intégré) sécurise chaque étape prothétique de ces réhabilitations globales.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Planificare chirurgicală și protetică completă',
          detail: 'Analiza tridimensională a oaselor maxilare, stabilirea zâmbetului și alegerea soluției (4 sau 6 implanturi, infrastructură Titan sau Cr-Co și zirconiu).',
        },
        {
          title: 'Inserarea celor 4 sau 6 implanturi',
          detail: 'Implanturi anterioare verticale și implanturi posterioare poziționate strategic pentru valorificarea optimă a osului.',
        },
        {
          title: 'Lucrarea fixă provizorie',
          detail: 'Atunci când stabilitatea primară a implanturilor o permite, se aplică o lucrare provizorie fixă pe durata vindecării.',
        },
        {
          title: 'Lucrarea definitivă de înaltă rezistență',
          detail: 'După osteointegrare (4–6 luni) și scanare intraorală digitală, se realizează puntea definitivă personalizată în laboratorul clinicii.',
        },
      ],
      en: [
        {
          title: 'Comprehensive Surgical & Prosthetic Planning',
          detail: 'Full 3D imaging evaluation and protocol selection (4 or 6 implants, Titanium or Cr-Co bar with zirconia teeth).',
        },
        {
          title: 'Placement of Four or Six Strategic Implants',
          detail: 'Anterior vertical implants and strategically angled posterior implants maximize native bone anchorage.',
        },
        {
          title: 'Fixed Provisional Restoration',
          detail: 'When primary implant stability is achieved, a fixed provisional bridge supports function during healing.',
        },
        {
          title: 'Definitive Full-Arch Bridge',
          detail: 'After 4–6 months of osseointegration and digital intraoral scanning, the custom final bridge is crafted in our lab.',
        },
      ],
      fr: [
        {
          title: 'Planification chirurgicale et prothétique',
          detail: 'Bilan radiologique complet et choix de l’option adaptée (4 ou 6 implants, armature Titane ou Cr-Co avec zircone).',
        },
        {
          title: 'Pose des quatre ou six implants',
          detail: 'Implants antérieurs droits et implants postérieurs optimisant le capital osseux disponible.',
        },
        {
          title: 'Bridge provisoire fixe',
          detail: 'Si la stabilité primaire le permet, une prothèse provisoire fixe accompagne la phase de cicatrisation.',
        },
        {
          title: 'Bridge définitif sur mesure',
          detail: 'Après 4 à 6 mois d’ostéointégration et scan intra-oral numérique, pose de la prothèse définitive réalisée au laboratoire.',
        },
      ],
    },
    indications: {
      ro: [
        'Edentație totală maxilară sau mandibulară;',
        'Dinți rămași irecuperabili parodontal sau carios;',
        'Pacienți care doresc eliminarea protezei mobile instabile.',
      ],
      en: [
        'Complete edentulism in the upper or lower jaw;',
        'Terminal dentition beyond predictable restoration;',
        'Patients seeking fixed stability instead of removable dentures.',
      ],
      fr: [
        'Édentement complet du maxillaire ou de la mandibule ;',
        'Denture résiduelle non conservable ;',
        'Patients souhaitant remplacer une prothèse amovible instable par un bridge fixe.',
      ],
    },
    limitations: {
      ro: [
        'Încărcarea imediată cu lucrare provizorie fixă depinde strict de stabilitatea primară măsurată intraoperator;',
        'Necesită igienă riguroasă sub lucrare (duș bucal) și controale anuale obligatorii;',
        'În atrofii osoase severe pot fi necesare soluții suplimentare stabilite de chirurg.',
      ],
      en: [
        'Immediate fixed provisional loading depends strictly on intra-operative primary implant torque;',
        'Requires disciplined daily hygiene underneath the bridge (water flosser) and annual checkups;',
        'Severe bone resorption may require alternative surgical protocols.',
      ],
      fr: [
        'La mise en charge immédiate dépend de la stabilité primaire mesurée lors de la chirurgie ;',
        'Exige une hygiène quotidienne rigoureuse (hydropulseur) et des contrôles annuels ;',
        'Les résorptions osseuses extrêmes peuvent nécessiter une approche chirurgicale spécifique.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Care este diferența între varianta pe Titan cu zirconiu și Cr-Co cu zirconiu?',
          a: 'Ambele oferă rezistență ridicată; structura din titan este mai ușoară și biocompatibilă, iar medicul recomandă soluția potrivită ocluziei dvs.',
        },
        {
          q: 'Este lucrarea All-on-4 / All-on-6 detașabilă de către pacient?',
          a: 'Nu, este o punte fixă înșurubată pe implanturi; poate fi îndepărtată exclusiv de medic la controalele periodice.',
        },
      ],
      en: [
        {
          q: 'How long should international patients stay in Bucharest for Stage 1?',
          a: 'For surgery and provisional bridge delivery, a 5–7 working day stay is typically recommended.',
        },
        {
          q: 'Is All-on-4 / All-on-6 removable by the patient?',
          a: 'No, it is a fixed screw-retained prosthesis that only the dentist removes during periodic maintenance.',
        },
      ],
      fr: [
        {
          q: 'Quelle durée de séjour prévoir pour la première phase ?',
          a: 'Pour la chirurgie et la prothèse provisoire, un séjour de 5 à 7 jours ouvrés est généralement recommandé.',
        },
        {
          q: 'Le bridge All-on-4 / All-on-6 est-il amovible ?',
          a: 'Non, il s’agit d’une prothèse fixe vissée sur les implants, démontable uniquement par le praticien lors des visites de maintenance.',
        },
      ],
    },
  },
  {
    slug: 'protetica-dentara',
    relatedTechnologySlugs: [
      'laborator-dentar-propriu',
      'scanare-intraorala-3d',
      'lupe-magnificare-unituri-dentare',
    ],
    doctorNames: ['Dr. Adriana-Ioana Sterie', 'Dr. Mariana Smădu', 'Dr. Virginia Pungaru'],
    bookingSpecialtyId: 'prosthetics',
    cardImage: {
      src: '/images/specialties/protetica-dentara-card.webp',
      alt: {
        ro: 'Imagine ilustrativă din laboratorul de tehnică dentară — finisarea unei coroane ceramice',
        en: 'Illustrative dental laboratory image showing precision ceramic crown glazing',
        fr: 'Visuel illustratif de laboratoire dentaire montrant la finition d’une couronne céramique',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/protetica-dentara-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru evaluarea restaurărilor protetice ceramice și alegerea nuanței dentare',
        en: 'Illustrative prosthetic consultation reviewing ceramic crowns, bridgework, and shade matching',
        fr: 'Illustration d’une consultation prothétique avec présentation des couronnes céramiques et du teintier',
      },
      illustrative: true,
    },
    title: {
      ro: 'Protetică Dentară',
      en: 'Prosthodontics & Dental Crowns',
      fr: 'Prothèse Dentaire',
    },
    shortSubtitle: {
      ro: 'Coroane din zirconiu și ceramică, lucrări pe implanturi, laborator propriu',
      en: 'Zirconia & ceramic crowns, implant prosthetics, in-house laboratory',
      fr: 'Couronnes en zircone et céramique, prothèses sur implants, laboratoire intégré',
    },
    metaDescription: {
      ro: 'Coroane din zirconiu, ceramică integrală și lucrări protetice pe implanturi realizate în colaborare cu laboratorul propriu al Clinicii Stomatologice Opran București.',
      en: 'Zirconia and all-ceramic crowns, bridges, and implant prosthetics crafted with our in-house dental laboratory in Bucharest.',
      fr: 'Couronnes zircone et céramique, bridges et prothèses sur implants avec notre laboratoire intégré à la Clinique Dentaire Opran à Bucarest.',
    },
    overview: {
      ro: [
        'Protetica dentară restabilește forma, rezistența și estetica dinților afectați de carii extinse, tratamente de canal sau pierderi dentare.',
        'Datorită laboratorului propriu de tehnică dentară, realizăm coroane din zirconiu, ceramică presată sau stratificată, punți dentare și lucrări pe implanturi cu adaptare marginală riguroasă și comunicare directă între medic și tehnician.',
      ],
      en: [
        'Prosthodontics restores strength, bite function, and natural aesthetics to damaged or missing teeth.',
        'Through direct collaboration with our on-site dental laboratory, we craft monolithic and layered zirconia crowns, all-ceramic restorations, and implant-supported bridges with precise marginal fit.',
      ],
      fr: [
        'La prothèse dentaire restaure la solidité, la fonction masticatoire et l’esthétique des dents fragilisées ou absentes.',
        'En lien direct avec notre laboratoire intégré, nous réalisons couronnes en zircone, céramique pure et bridges sur implants avec un contrôle rigoureux de l’ajustage et de la teinte.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Evaluare protetică și pregătire dentară',
          detail: 'Verificarea vitalității sau a tratamentului endodontic și prepararea precisă a dintelui.',
        },
        {
          title: 'Scanare intraorală și alegerea culorii cu laboratorul',
          detail: 'Scanare intraorală 3D realizată în clinică și transmisă direct către laborator, împreună cu stabilirea nuanței naturale în lumină clinică.',
        },
        {
          title: 'Lucrare provizorie de protecție',
          detail: 'Protejarea dinților preparați și a gingiei până la finalizarea lucrării definitive.',
        },
        {
          title: 'Probă și cimentare definitivă',
          detail: 'Verificarea contactelor, a esteticii și fixarea definitivă a coroanei sau punții.',
        },
      ],
      en: [
        {
          title: 'Prosthetic Evaluation & Preparation',
          detail: 'Assessing tooth structure and root health before precision crown preparation.',
        },
        {
          title: '3D Intraoral Scan & Shade Selection',
          detail: 'In-clinic 3D digital scanning sent directly to our dental lab, paired with chairside shade matching.',
        },
        {
          title: 'Provisional Protection',
          detail: 'Temporary crowns protect prepared teeth and maintain gum contours during fabrication.',
        },
        {
          title: 'Try-In & Final Cementation',
          detail: 'Verifying bite contacts, aesthetics, and final adhesive or conventional cementation.',
        },
      ],
      fr: [
        {
          title: 'Bilan prothétique et préparation',
          detail: 'Vérification de la structure dentaire et préparation précise de la dent.',
        },
        {
          title: 'Scan intra-oral 3D et prise de teinte',
          detail: 'Scan numérique 3D réalisé en clinique et transmis directement au laboratoire intégré, avec choix chromatique sur place.',
        },
        {
          title: 'Prothèse provisoire',
          detail: 'Protection de la dent préparée et maintien du contour gingival.',
        },
        {
          title: 'Essayage et scellement définitif',
          detail: 'Contrôle de l’occlusion et pose définitive de la couronne ou du bridge.',
        },
      ],
    },
    indications: {
      ro: [
        'Dinți cu distrucții coronare extinse sau tratați endodontic;',
        'Înlocuirea coroanelor vechi cu adaptare deficitară;',
        'Restaurări protetice fixe pe implanturi dentare.',
      ],
      en: [
        'Teeth with extensive structural loss or prior root canal therapy;',
        'Replacing aging crowns with compromised margins;',
        'Fixed restorations over dental implants.',
      ],
      fr: [
        'Dents très délabrées ou dévitalisées nécessitant une protection ;',
        'Remplacement d’anciennes couronnes mal ajustées ;',
        'Prothèses fixes sur implants dentaires.',
      ],
    },
    limitations: {
      ro: [
        'Dinții cu distrucție subgingivală severă sau rădăcini fracturate nu pot fi păstrați protetic;',
        'Necesită igienă interproximală atentă și controale regulate.',
      ],
      en: [
        'Teeth with vertical root fractures or insufficient remaining structure cannot be predictably crowned;',
        'Require thorough interdental cleaning and periodic clinical checkups.',
      ],
      fr: [
        'Les dents présentant une fracture radiculaire ne peuvent pas être conservées sous couronne ;',
        'Nécessitent une hygiène interdentaire soigneuse et des contrôles réguliers.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Zirconiu sau ceramică integrală — cum se alege materialul?',
          a: 'Ceramica integrală oferă transluciditate excelentă în zona frontală, iar zirconiul asigură rezistență mecanică superioară și în zona laterală sau pe implanturi.',
        },
      ],
      en: [
        {
          q: 'How do I choose between zirconia and all-ceramic crowns?',
          a: 'All-ceramic excels in anterior translucency, while zirconia offers high strength for molars, bridges, and implant restorations.',
        },
      ],
      fr: [
        {
          q: 'Zircone ou tout-céramique : comment choisir ?',
          a: 'La céramique pure excelle pour l’esthétique antérieure, tandis que la zircone offre une résistance mécanique élevée pour les secteurs postérieurs et sur implants.',
        },
      ],
    },
  },
  {
    slug: 'endodontie',
    videoId: 'endodontie-microscop',
    relatedTechnologySlugs: ['microscop-dentar-endodontie', 'diagnostic-digital', 'sterilizare'],
    doctorNames: ['Dr. Tudor Dogărescu'],
    bookingSpecialtyId: 'endodontics',
    cardImage: {
      src: '/images/specialties/endodontie-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru endodonție — tratament de canal asistat de microscop dentar',
        en: 'Illustrative endodontics visual showing a clinician working with a dental microscope',
        fr: 'Visuel illustratif d’endodontie montrant un praticien travaillant sous microscope opératoire',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/endodontie-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru tratament endodontic la microscop cu radiografie dentară digitală',
        en: 'Illustrative microscopic root canal consultation with digital periapical X-ray display',
        fr: 'Illustration d’un traitement endodontique sous microscope avec radiographie numérique',
      },
      illustrative: true,
    },
    title: {
      ro: 'Endodonție',
      en: 'Endodontics (Root Canal Therapy)',
      fr: 'Endodontie',
    },
    shortSubtitle: {
      ro: 'Tratament de canal de precizie și endodonție asistată de microscop',
      en: 'Precision root canal therapy and microscope-assisted endodontics',
      fr: 'Traitement canalaire de précision sous microscope',
    },
    metaDescription: {
      ro: 'Tratamente și retratamente endodontice la Clinica Stomatologică Opran București: motor endodontic, injectare gutapercă la cald și imagistică digitală pentru salvarea dinților naturali.',
      en: 'Precision root canal treatments and retreatments at Opran Dental Clinic Bucharest using endodontic motor, warm gutta-percha obturation, and digital imaging.',
      fr: 'Traitements et retraitements endodontiques à la Clinique Dentaire Opran à Bucarest : moteur endodontique, injection de gutta-percha à chaud et imagerie numérique.',
    },
    overview: {
      ro: [
        'Endodonția are ca obiectiv salvarea dinților naturali atunci când nervul dentar este inflamat sau infectat din cauza cariilor profunde ori a traumatismelor.',
        'La Clinica Stomatologică Opran, tratamentele endodontice sunt realizate de medic specialist endodont folosind motor endodontic de precizie și sistemul de injectare a gutapercii la cald pentru sigilare tridimensională, dotările fiind în curs de completare cu microscop dentar prin proiectul european.',
      ],
      en: [
        'Endodontics preserves natural teeth affected by deep decay, pulp inflammation, or root infection, avoiding unnecessary extractions.',
        'At Opran Dental Clinic, our endodontic specialist uses a precision endodontic motor and warm gutta-percha injection system for dense 3D canal sealing, supported by digital imaging and upcoming microscope equipment via the EU project.',
      ],
      fr: [
        'L’endodontie permet de conserver la dent naturelle lorsque le nerf est enflammé ou infecté à la suite d’une carie profonde ou d’un traumatisme.',
        'À la Clinique Dentaire Opran, nos traitements canalaires sont réalisés par un spécialiste à l’aide d’un moteur endodontique et d’un système d’injection de gutta-percha à chaud, complétés prochainement par un microscope opératoire via le projet UE.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Diagnostic clinic și radiologic',
          detail: 'Localizarea dintelui cauzal și evaluarea formei și lungimii canalelor radiculare.',
        },
        {
          title: 'Anestezie și izolare cu digă',
          detail: 'Asigurarea confortului total și izolarea dintelui împotriva contaminării.',
        },
        {
          title: 'Curățare și dezinfectare canalară',
          detail: 'Instrumentarea canalelor și irigarea antiseptice pentru eliminarea bacteriilor.',
        },
        {
          title: 'Obturare tridimensională și reconstrucție',
          detail: 'Sigilarea etanșă a canalelor și refacerea dintelui (obturație sau coroană de protecție).',
        },
      ],
      en: [
        {
          title: 'Clinical & X-Ray Diagnosis',
          detail: 'Confirming pulp status and assessing root canal anatomy.',
        },
        {
          title: 'Anesthesia & Rubber Dam Isolation',
          detail: 'Pain-free treatment in a clean, isolated operating field.',
        },
        {
          title: 'Canal Shaping & Disinfection',
          detail: 'Thorough mechanical cleaning and antiseptic irrigation throughout the root system.',
        },
        {
          title: '3D Obturation & Tooth Restoration',
          detail: 'Hermetic warm gutta-percha sealing followed by a protective filling or crown.',
        },
      ],
      fr: [
        {
          title: 'Diagnostic clinique et radiologique',
          detail: 'Évaluation de la vitalité pulpaire et de l’anatomie des racines.',
        },
        {
          title: 'Anesthésie et pose de digue',
          detail: 'Soin indolore en champ opératoire parfaitement isolé.',
        },
        {
          title: 'Mise en forme et désinfection',
          detail: 'Nettoyage complet et irrigation antiseptique du réseau canalaire.',
        },
        {
          title: 'Obturation 3D et reconstitution',
          detail: 'Scellement étanche à la gutta-percha puis restauration protectrice de la dent.',
        },
      ],
    },
    indications: {
      ro: [
        'Pulpite acute sau cronice (durere la cald/rece sau spontană);',
        'Infecții periapicale (granuloame) tratabile conservator;',
        'Retratamente endodontice înaintea lucrărilor protetice.',
      ],
      en: [
        'Acute or chronic pulpitis (lingering thermal or spontaneous pain);',
        'Periapical lesions manageable conservatively;',
        'Endodontic retreatments prior to new prosthetic crowns.',
      ],
      fr: [
        'Pulpites aiguës ou chroniques ;',
        'Lésions péri-apicales traitables par voie endodontique ;',
        'Retraitements canalaires avant réalisation prothétique.',
      ],
    },
    limitations: {
      ro: [
        'Fracturile radiculare verticale sau distrucțiile coronare subgingivale severe pot împiedica salvarea dintelui;',
        'Dinții tratați endodontic devin mai casanți și necesită adesea acoperire cu coroană protetică.',
      ],
      en: [
        'Vertical root fractures or severe subgingival decay may preclude predictable tooth retention;',
        'Root-treated posterior teeth often require a protective crown to prevent fracture.',
      ],
      fr: [
        'Les fractures radiculaires verticales ne permettent pas la conservation de la dent ;',
        'Une dent postérieure dévitalisée nécessite fréquemment une couronne pour éviter la fracture.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Câte ședințe durează un tratament de canal?',
          a: 'Majoritatea tratamentelor se finalizează într-o singură ședință sau în două ședințe, în funcție de numărul de canale și prezența infecției.',
        },
      ],
      en: [
        {
          q: 'How many appointments does a root canal require?',
          a: 'Most cases are completed in 1 to 2 appointments depending on canal complexity and infection status.',
        },
      ],
      fr: [
        {
          q: 'Combien de séances faut-il pour un traitement canalaire ?',
          a: 'La majorité des traitements sont réalisés en 1 à 2 séances selon la complexité anatomique.',
        },
      ],
    },
  },
  {
    slug: 'parodontologie',
    videoId: 'laser-parodontal',
    relatedTechnologySlugs: [
      'laser-dentar-tesuturi-moi',
      'profilaxie-profesionala',
      'diagnostic-digital',
    ],
    doctorNames: ['Dr. Anca Mindrican'],
    bookingSpecialtyId: 'periodontics',
    cardImage: {
      src: '/images/specialties/parodontologie-card.webp',
      alt: {
        ro: 'Model anatomic ilustrativ de parodontologie cu sondă parodontală și țesut gingival',
        en: 'Illustrative periodontics model showing a periodontal probe assessing gum tissue',
        fr: 'Modèle illustratif de parodontologie montrant l’évaluation gingivale à la sonde parodontale',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/parodontologie-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru evaluare parodontală și diagnostic al sănătății gingivale',
        en: 'Illustrative periodontal evaluation reviewing gum charting and oral soft-tissue health',
        fr: 'Illustration d’un bilan parodontal avec cartographie gingivale et suivi clinique',
      },
      illustrative: true,
    },
    title: {
      ro: 'Parodontologie',
      en: 'Periodontics & Gum Care',
      fr: 'Parodontologie',
    },
    shortSubtitle: {
      ro: 'Diagnostic parodontal și tratament conservator sau asistat de laser',
      en: 'Periodontal diagnosis and therapy, including soft-tissue laser support',
      fr: 'Diagnostic et traitement parodontal, incluant l’assistance laser',
    },
    metaDescription: {
      ro: 'Diagnostic și tratament parodontal în București la Clinica Stomatologică Opran: parodontometrie, chiuretaj subgingival, grefe gingivale și suport laser pentru țesuturi moi.',
      en: 'Periodontal charting, subgingival curettage, gum grafting, and soft-tissue laser-assisted care at Opran Dental Clinic Bucharest.',
      fr: 'Bilan parodontal, curetage sous-gingival, greffes gingivales et thérapie assistée par laser tissus mous à la Clinique Dentaire Opran à Bucarest.',
    },
    overview: {
      ro: [
        'Sănătatea gingiilor și a osului de susținere este fundația tuturor tratamentelor stomatologice, de la dinții naturali până la implanturi.',
        'Medicul specialist parodontolog stabilește diagnosticul complet prin parodontometrie și radiologie și aplică protocoale etapizate: igienizare profundă, chiuretaj subgingival în câmp închis sau deschis, grefe gingivale și, acolo unde există indicație, terapie asistată cu laser pentru țesuturi moi.',
      ],
      en: [
        'Healthy gums and supporting jawbone are the foundation of both natural teeth and long-lasting dental implants.',
        'Our periodontist conducts full periodontal charting and delivers staged treatment: deep subgingival debridement, closed or open curettage, soft-tissue grafting, and adjunctive soft-tissue laser decontamination where clinically indicated.',
      ],
      fr: [
        'La santé des gencives et de l’os alvéolaire constitue le socle de vos dents naturelles comme de vos futurs implants.',
        'Notre spécialiste en parodontologie réalise un bilan complet (parodontométrie) et met en œuvre un protocole progressif : surfaçage, curetage sous-gingival, greffes gingivales et, selon l’indication, décontamination complémentaire au laser tissus mous.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Parodontometrie și diagnostic imagistic',
          detail: 'Măsurarea adâncimii pungilor parodontale și evaluarea nivelului osos.',
        },
        {
          title: 'Terapie inițială antiinfecțioasă',
          detail: 'Igienizare profesională, detartraj subgingival și instruire personalizată de igienă.',
        },
        {
          title: 'Chiuretaj subgingival și terapie asistată de laser',
          detail: 'Îndepărtarea țesutului de granulație și decontaminarea pungilor parodontale.',
        },
        {
          title: 'Mentenanță parodontală periodică',
          detail: 'Controale la 3–6 luni pentru menținerea stabilității gingivale pe termen lung.',
        },
      ],
      en: [
        {
          title: 'Periodontal Charting & X-Ray Review',
          detail: 'Recording pocket depths, bleeding sites, and bone support around each tooth.',
        },
        {
          title: 'Initial Anti-Infective Therapy',
          detail: 'Supragingival and subgingival scaling paired with tailored home hygiene guidance.',
        },
        {
          title: 'Subgingival Curettage & Laser Support',
          detail: 'Removing deep calculus and granulation tissue, assisted by soft-tissue laser when indicated.',
        },
        {
          title: 'Structured Periodontal Maintenance',
          detail: 'Recall visits every 3–6 months to prevent recurrence.',
        },
      ],
      fr: [
        {
          title: 'Bilan parodontal complet',
          detail: 'Mesure des poches parodontales, indice de saignement et contrôle osseux.',
        },
        {
          title: 'Traitement initial de décontamination',
          detail: 'Détartrage approfondi et conseils personnalisés d’hygiène bucco-dentaire.',
        },
        {
          title: 'Curetage sous-gingival et laser tissus mous',
          detail: 'Assainissement des poches parodontales et soutien à la cicatrisation gingivale.',
        },
        {
          title: 'Maintenance parodontale',
          detail: 'Visites de suivi tous les 3 à 6 mois pour stabiliser les résultats.',
        },
      ],
    },
    indications: {
      ro: [
        'Sângerare gingivală la periaj, respirație neplăcută persistentă;',
        'Retracții gingivale și sensibilitate radiculară;',
        'Pungi parodontale și mobilitate dentară incipientă sau moderată.',
      ],
      en: [
        'Bleeding gums during brushing or persistent halitosis;',
        'Gum recession and root sensitivity;',
        'Periodontal pockets and early-to-moderate tooth mobility.',
      ],
      fr: [
        'Saignements gingivaux au brossage ou mauvaise haleine persistante ;',
        'Récessions gingivales et sensibilité des collets ;',
        'Poches parodontales et mobilité dentaire débutante à modérée.',
      ],
    },
    limitations: {
      ro: [
        'Boala parodontală necesită control pe termen lung și cooperarea zilnică a pacientului;',
        'Fumatul reduce semnificativ răspunsul de vindecare gingivală;',
        'Dinții cu pierdere osoasă avansată și mobilitate severă pot necesita extracție.',
      ],
      en: [
        'Periodontitis is a chronic condition requiring lifelong hygiene discipline and follow-up;',
        'Smoking significantly impairs gum healing outcomes;',
        'Teeth with extreme bone loss and severe mobility may not be salvageable.',
      ],
      fr: [
        'La maladie parodontale nécessite un suivi régulier et une hygiène quotidienne rigoureuse ;',
        'Le tabagisme freine nettement la cicatrisation gingivale ;',
        'Les dents atteintes d’une perte osseuse terminale peuvent nécessiter une extraction.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Se poate vindeca parodontoza?',
          a: 'Boala parodontală poate fi oprită din evoluție și stabilizată pe termen lung prin tratament corect și igienizări periodice.',
        },
      ],
      en: [
        {
          q: 'Can periodontal disease be cured?',
          a: 'While lost bone does not regrow spontaneously without grafting, progression can be halted and gums stabilized long term with proper therapy and maintenance.',
        },
      ],
      fr: [
        {
          q: 'Peut-on stabiliser une parodontite ?',
          a: 'Oui, une prise en charge adaptée suivie de séances de maintenance régulières permet d’arrêter l’évolution de la maladie.',
        },
      ],
    },
  },
  {
    slug: 'ortodontie',
    videoId: 'ortodontie-alignere',
    relatedTechnologySlugs: ['scanare-intraorala-3d', 'diagnostic-digital', 'profilaxie-profesionala'],
    doctorNames: ['Dr. Andrei Grama', 'Dr. Mariana Smădu'],
    bookingSpecialtyId: 'orthodontics',
    cardImage: {
      src: '/images/specialties/ortodontie-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru ortodonție — pacient tânăr cu aparat dentar și zâmbet sănătos',
        en: 'Illustrative orthodontics visual showing a smiling patient wearing dental braces',
        fr: 'Visuel illustratif d’orthodontie montrant un jeune patient souriant avec appareil dentaire',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/ortodontie-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru consultație de ortodonție cu alignere transparente și aparate fixe',
        en: 'Illustrative orthodontic consultation comparing clear aligners and fixed braces',
        fr: 'Illustration d’une consultation d’orthodontie présentant aligneurs transparents et bagues',
      },
      illustrative: true,
    },
    title: {
      ro: 'Ortodonție și Ortopedie Dento-Facială',
      en: 'Orthodontics & Clear Aligners',
      fr: 'Orthodontie et Aligneurs',
    },
    shortSubtitle: {
      ro: 'Aparate dentare fixe și alignere transparente pentru copii și adulți',
      en: 'Fixed braces and transparent aligners for children and adults',
      fr: 'Appareils fixes et aligneurs transparents pour enfants et adultes',
    },
    metaDescription: {
      ro: 'Ortodonție în București la Clinica Stomatologică Opran: aparate dentare fixe metalice sau fizionomice și tratamente discrete cu alignere transparente.',
      en: 'Orthodontic care in Bucharest at Opran Dental Clinic: fixed aesthetic/metal braces and discreet clear aligner therapy.',
      fr: 'Orthodontie à la Clinique Dentaire Opran à Bucarest : bagues fixes esthétiques ou métalliques et aligneurs transparents sur mesure.',
    },
    overview: {
      ro: [
        'Ortodonția corectează alinierea dinților și relațiile de mușcătură (ocluzia), contribuind atât la estetica zâmbetului, cât și la sănătatea articulației temporo-mandibulare și la prevenirea uzurii dentare.',
        'Medicii noștri specialiști ortodonți oferă soluții personalizate pentru copii, adolescenți și adulți: aparate fixe metalice sau fizionomice, aparate mobile și tratamente moderne cu alignere transparente.',
      ],
      en: [
        'Orthodontics aligns crooked teeth and harmonizes the bite—enhancing facial aesthetics while protecting gums, enamel, and jaw joints from uneven forces.',
        'Our orthodontic specialists design personalized plans for children, teens, and adults using fixed metal or ceramic braces as well as discreet removable clear aligners.',
      ],
      fr: [
        'L’orthodontie corrige l’alignement dentaire et l’occlusion, améliorant à la fois l’esthétique du sourire, la santé parodontale et l’équilibre articulaire.',
        'Nos spécialistes proposent des solutions sur mesure pour enfants, adolescents et adultes : appareils fixes métalliques ou céramiques et aligneurs transparents.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Consultație ortodontică și investigații',
          detail: 'Analiza modelelor de studiu, fotografiilor clinice și a radiografiilor ortodontice.',
        },
        {
          title: 'Alegerea aparatului sau a seriei de alignere',
          detail: 'Prezentarea planului de tratament, a duratei estimate și aplicarea dispozitivului.',
        },
        {
          title: 'Activări și monitorizare periodică',
          detail: 'Controale lunare sau la 6–8 săptămâni pentru ghidarea deplasărilor dentare.',
        },
        {
          title: 'Etapa de contenție',
          detail: 'Aplicarea contenției fixe sau mobile pentru păstrarea stabilă a rezultatelor.',
        },
      ],
      en: [
        {
          title: 'Orthodontic Records & Planning',
          detail: 'Study models, clinical photographs, and orthodontic X-ray analysis.',
        },
        {
          title: 'Appliance Fitting or Aligner Delivery',
          detail: 'Bonding fixed brackets or delivering your custom sequence of clear aligners.',
        },
        {
          title: 'Periodic Adjustments & Monitoring',
          detail: 'Scheduled checkups to track tooth movement and occlusal balance.',
        },
        {
          title: 'Retention Phase',
          detail: 'Fixed or removable retainers to lock in your aligned smile.',
        },
      ],
      fr: [
        {
          title: 'Bilan orthodontique complet',
          detail: 'Analyse des moulages, photographies et radiographies orthodontiques.',
        },
        {
          title: 'Pose de l’appareil ou remise des aligneurs',
          detail: 'Mise en place des attaches fixes ou démarrage des gouttières transparentes.',
        },
        {
          title: 'Suivi et ajustements périodiques',
          detail: 'Contrôles réguliers pour guider les déplacements dentaires.',
        },
        {
          title: 'Phase de contention',
          detail: 'Pose d’une contention fixe ou amovible pour pérenniser l’alignement.',
        },
      ],
    },
    indications: {
      ro: [
        'Înghesuiri dentare, rotații sau spațieri între dinți;',
        'Mușcătură adâncă, inversă sau deschisă;',
        'Pregătire preprotetică pentru deschiderea spațiului necesar unui implant sau fațetelor.',
      ],
      en: [
        'Crowding, rotations, or unwanted spacing between teeth;',
        'Overbite, underbite, crossbite, or open bite;',
        'Pre-prosthetic alignment to create ideal space for implants or veneers.',
      ],
      fr: [
        'Encombrements, rotations ou espacements dentaires ;',
        'Malocclusions (supraclusion, béance, articulé croisé) ;',
        'Alignement pré-prothétique avant pose d’implants ou de facettes.',
      ],
    },
    limitations: {
      ro: [
        'Tratamentul cu alignere necesită purtare disciplinată (20–22 ore/zi);',
        'Igiena orală atentă pe durata purtării aparatului este obligatorie pentru prevenirea petelor pe smalț;',
        'Anomaliile scheletale severe la adulți pot necesita colaborare cu chirurgia maxilo-facială.',
      ],
      en: [
        'Clear aligners require disciplined wear (20–22 hours per day) to stay on schedule;',
        'Thorough brushing around brackets is essential to prevent enamel decalcification;',
        'Severe adult skeletal discrepancies may require combined orthodontic-surgical care.',
      ],
      fr: [
        'Les aligneurs exigent un port rigoureux de 20 à 22 heures par jour ;',
        'Une hygiène irréprochable est indispensable durant tout le traitement ;',
        'Les décalages squelettiques sévères chez l’adulte peuvent nécessiter une approche chirurgicale.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Pot urma tratament ortodontic și la vârsta adultă?',
          a: 'Da, cu condiția ca dinții și țesuturile parodontale să fie sănătoase, alinierea dentară este posibilă la orice vârstă.',
        },
      ],
      en: [
        {
          q: 'Is orthodontic treatment effective for adults?',
          a: 'Yes. As long as gums and supporting bone are healthy, teeth can be aligned safely at any age.',
        },
      ],
      fr: [
        {
          q: 'Peut-on porter un appareil ou des aligneurs à l’âge adulte ?',
          a: 'Oui, dès lors que les gencives et l’os de soutien sont sains, il n’y a pas de limite d’âge.',
        },
      ],
    },
  },
  {
    slug: 'chirurgie-orala',
    relatedTechnologySlugs: ['piezochirurgie', 'diagnostic-digital', 'sterilizare'],
    doctorNames: ['Dr. George Stuparu', 'Dr. Radu-Eremia Opran'],
    bookingSpecialtyId: 'surgery',
    cardImage: {
      src: '/images/specialties/chirurgie-orala-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru chirurgie orală — analiză imagistică 3D CBCT a maxilarelor',
        en: 'Illustrative oral surgery visual showing 3D CBCT jawbone imaging analysis',
        fr: 'Visuel illustratif de chirurgie orale montrant une analyse d’imagerie 3D CBCT',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/chirurgie-orala-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru planificare în chirurgie orală pe baza tomografiei digitale 3D',
        en: 'Illustrative oral surgery consultation reviewing a 3D digital skull and jaw scan',
        fr: 'Illustration d’une consultation de chirurgie orale appuyée par imagerie 3D CBCT',
      },
      illustrative: true,
    },
    title: {
      ro: 'Chirurgie Orală și Maxilo-Facială',
      en: 'Oral & Maxillofacial Surgery',
      fr: 'Chirurgie Orale et Maxillo-Faciale',
    },
    shortSubtitle: {
      ro: 'Extracții, intervenții preimplantare, piezochirurgie',
      en: 'Extractions, pre-implant surgery, ultrasonic piezosurgery',
      fr: 'Extractions, chirurgie pré-implantaire, piézochirurgie',
    },
    metaDescription: {
      ro: 'Chirurgie orală și maxilo-facială la Clinica Stomatologică Opran București: extracții molari de minte incluși, rezecții apicale, adiții osoase și piezochirurgie.',
      en: 'Oral and maxillofacial surgery in Bucharest at Opran Dental Clinic: impacted wisdom teeth, apicoectomy, bone grafting, and ultrasonic piezosurgery.',
      fr: 'Chirurgie orale et maxillo-faciale à la Clinique Dentaire Opran à Bucarest : dents de sagesse incluses, résections apicales et piézochirurgie.',
    },
    overview: {
      ro: [
        'Chirurgia orală acoperă intervențiile necesare atunci când un dinte nu mai poate fi salvat, când molarii de minte provoacă înghesuiri sau infecții ori când osul maxilar trebuie pregătit pentru viitoare implanturi.',
        'Intervențiile sunt efectuate de medic specialist chirurgie orală și maxilo-facială, în condiții stricte de asepsie, utilizând tehnologia de piezochirurgie ultrasonică (piezotom) disponibilă în clinică pentru precizie maximă în chirurgia osoasă.',
      ],
      en: [
        'Oral surgery addresses teeth beyond restoration, impacted wisdom teeth, periapical cysts, and pre-implant bone preparation.',
        'Procedures are performed by our oral and maxillofacial surgeon under strict sterilization protocols, utilizing in-clinic ultrasonic piezosurgery (piezotome) for gentle, precise bone sculpting.',
      ],
      fr: [
        'La chirurgie orale regroupe les actes nécessaires pour les dents non conservables, les dents de sagesse incluses ou la préparation osseuse avant implant.',
        'Les interventions sont pratiquées par notre chirurgien maxillo-facial dans des conditions d’asepsie rigoureuses, à l’aide de la piézochirurgie ultrasonique (piézotome) disponible en clinique.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Evaluare clinică și imagistică',
          detail: 'Analiza raportului cu structurile anatomice vecine (sinus maxilar, nerv alveolar).',
        },
        {
          title: 'Intervenția chirurgicală sub anestezie locală',
          detail: 'Procedură atraumatică, cu conservarea pereților osoși și sutură fină.',
        },
        {
          title: 'Protocol de recuperare și medicație',
          detail: 'Instrucțiuni scrise postoperatorii privind igiena, alimentația și controlul inflamației.',
        },
        {
          title: 'Suprimarea firelor și control',
          detail: 'Evaluarea vindecării la 7–10 zile postoperator.',
        },
      ],
      en: [
        {
          title: 'Clinical & Imaging Review',
          detail: 'Mapping proximity to nerves, sinuses, and neighboring roots.',
        },
        {
          title: 'Atraumatic Surgery Under Local Anesthesia',
          detail: 'Gentle bone preservation and fine suturing for optimal healing.',
        },
        {
          title: 'Post-Operative Care Instructions',
          detail: 'Clear written guidance on comfort, hygiene, and diet.',
        },
        {
          title: 'Suture Removal & Follow-Up',
          detail: 'Healing check at 7–10 days (or resorbable sutures when appropriate for travelers).',
        },
      ],
      fr: [
        {
          title: 'Bilan clinique et radiologique',
          detail: 'Repérage précis des sinus et trajets nerveux avant l’intervention.',
        },
        {
          title: 'Intervention atraumatique sous anesthésie locale',
          detail: 'Préservation osseuse et sutures fines favorisant une cicatrisation rapide.',
        },
        {
          title: 'Consignes post-opératoires',
          detail: 'Recommandations écrites pour le confort, l’alimentation et l’hygiène.',
        },
        {
          title: 'Contrôle et retrait des fils',
          detail: 'Vérification de la cicatrisation à 7–10 jours (ou fils résorbables selon le cas).',
        },
      ],
    },
    indications: {
      ro: [
        'Extracții simple și extracții chirurgicale ale molarilor de minte incluși;',
        'Rezecții apicale și chistectomii;',
        'Regularizări de creastă, sinus lift și adiții osoase preimplantare.',
      ],
      en: [
        'Simple and surgical extractions of impacted wisdom teeth;',
        'Apicoectomies and root-end cyst removal;',
        'Ridge smoothing, sinus lifts, and pre-implant bone grafting.',
      ],
      fr: [
        'Extractions simples et chirurgicales des dents de sagesse incluses ;',
        'Résections apicales et exérèse de kystes ;',
        'Sinus lift, régularisation de crête et greffes osseuses pré-implantaires.',
      ],
    },
    limitations: {
      ro: [
        'Intervențiile chirurgicale necesită compensarea afecțiunilor sistemice (tensiune arterială, coagulare, diabet);',
        'Efortul fizic intens și fumatul trebuie evitate în primele zile postoperator.',
      ],
      en: [
        'Systemic conditions (blood pressure, anticoagulation, diabetes) must be disclosed and stabilized;',
        'Heavy exercise and smoking should be avoided during early post-operative healing.',
      ],
      fr: [
        'Les pathologies générales et traitements anticoagulants doivent être signalés au préalable ;',
        'Le tabac et les efforts physiques intenses doivent être évités durant les premiers jours.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Pot zbura cu avionul după o intervenție chirurgicală sau sinus lift?',
          a: 'Momentul potrivit pentru călătoria cu avionul după o extracție, un implant, o adiție osoasă sau un sinus lift se stabilește individual de medicul curant, în funcție de complexitatea intervenției și de evoluția vindecării. Anumite proceduri chirurgicale pot necesita amânarea zborului conform indicației medicale.',
        },
      ],
      en: [
        {
          q: 'Can I fly home shortly after oral surgery or a sinus lift?',
          a: 'Safe timing for air travel after extractions, implants, bone grafting, or sinus lift procedures is determined individually by your treating doctor based on the intervention and early healing. Certain surgical procedures may require postponing your return flight.',
        },
      ],
      fr: [
        {
          q: 'Puis-je prendre l’avion après une chirurgie orale ou un sinus lift ?',
          a: 'Le délai adapté avant un vol retour après une extraction, une chirurgie implantaire, une greffe osseuse ou un sinus lift est défini individuellement par le praticien selon l’acte réalisé et l’évolution de la cicatrisation. Certaines interventions peuvent nécessiter de différer le voyage aérien.',
        },
      ],
    },
  },
  {
    slug: 'profilaxie',
    relatedTechnologySlugs: [
      'profilaxie-profesionala',
      'sterilizare',
      'diagnostic-digital',
    ],
    doctorNames: ['Dr. Anca Mindrican', 'Dr. Adriana-Ioana Sterie', 'Dr. Mariana Smădu', 'Dr. Virginia Pungaru'],
    bookingSpecialtyId: 'prophylaxis',
    cardImage: {
      src: '/images/specialties/profilaxie-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru profilaxie dentară — igienizare cu ultrasunete și Airflow',
        en: 'Illustrative dental prophylaxis visual showing ultrasonic scaling and Airflow cleaning',
        fr: 'Visuel illustratif de prophylaxie dentaire montrant détartrage et aéropolissage Airflow',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/profilaxie-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru ședință de profilaxie profesională și prevenție dentară',
        en: 'Illustrative professional dental hygiene and preventive prophylaxis consultation',
        fr: 'Illustration d’une séance de prophylaxie professionnelle et de prévention bucco-dentaire',
      },
      illustrative: true,
    },
    title: {
      ro: 'Profilaxie Dentară',
      en: 'Dental Prophylaxis & Hygiene',
      fr: 'Prophylaxie Dentaire',
    },
    shortSubtitle: {
      ro: 'Detartraj cu ultrasunete, Airflow (jet de pulbere pentru pete), periaj și fluorizare',
      en: 'Ultrasonic scaling, Airflow stain removal, polishing, and preventive checkups',
      fr: 'Détartrage ultrasonique, Airflow (jet de poudre anti-taches), polissage et prévention',
    },
    metaDescription: {
      ro: 'Profilaxie dentară completă la Clinica Stomatologică Opran București: detartraj cu ultrasunete, Airflow cu pulbere pentru îndepărtarea petelor, periaj profesional și fluorizare.',
      en: 'Professional dental prophylaxis in Bucharest at Opran Dental Clinic: ultrasonic scaling, Airflow powder-jet cleaning, polishing, and periodontal maintenance.',
      fr: 'Prophylaxie dentaire à la Clinique Dentaire Opran à Bucarest : détartrage ultrasonique, aéropolissage Airflow, polissage et maintenance.',
    },
    overview: {
      ro: [
        'Prevenția rămâne cel mai simplu și eficient tratament stomatologic. Igienizările profesionale periodice la Clinica Stomatologică Opran mențin sănătatea gingiilor și prelungesc durata de viață a obturațiilor, fațetelor, coroanelor și implanturilor.',
        'Protocolul complet combină detartrajul cu ultrasunete cu aparatul Airflow (jet fin de pulbere și apă pentru îndepărtarea blândă a biofilmului și a petelor dentare), periajul profesional, fluorizarea și recomandări personalizate de igienă orală.',
      ],
      en: [
        'Preventive dentistry is the safest way to avoid complex dental procedures. Twice-yearly professional cleanings at Opran Dental Clinic protect gums, preserve natural enamel, and maintain existing veneers, crowns, and implants.',
        'Our complete hygiene protocol pairs ultrasonic scaling with in-clinic Airflow powder-jet polishing to gently lift bacterial biofilm and surface stains, followed by fluoridation and tailored home-care guidance.',
      ],
      fr: [
        'La prévention demeure le meilleur traitement dentaire. Un nettoyage professionnel tous les 6 mois à la Clinique Dentaire Opran protège les gencives et prolonge la durée de vie des restaurations et implants.',
        'Notre protocole associe détartrage ultrasonique, aéropolissage Airflow (jet de poudre fine anti-taches), polissage professionnel et fluoration personnalisée.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Control periodic și evaluare gingivală',
          detail: 'Verificarea dinților, a lucrărilor existente, a implanturilor și a sănătății parodontale.',
        },
        {
          title: 'Detartraj cu ultrasunete și Airflow',
          detail: 'Îndepărtarea tartrului, a plăcii bacteriene și a petelor extrinseci cu ajutorul jetului fin de pulbere Airflow.',
        },
        {
          title: 'Periaj profesional și fluorizare',
          detail: 'Finisarea suprafețelor dentare și aplicarea topică de fluor atunci când este indicată.',
        },
        {
          title: 'Recomandări personalizate de igienă',
          detail: 'Alegerea tehnicii de periaj, a periuțelor interdentare și stabilirea intervalului optim de control.',
        },
      ],
      en: [
        {
          title: 'Routine Checkup & Gum Screening',
          detail: 'Checking natural teeth, restorations, implants, and gingival health.',
        },
        {
          title: 'Ultrasonic Scaling & Airflow Cleaning',
          detail: 'Removing tartar, bacterial biofilm, and surface stains gently with our Airflow powder-jet system.',
        },
        {
          title: 'Polishing & Topical Fluoridation',
          detail: 'Smoothing enamel surfaces and applying fluoride protection when clinically indicated.',
        },
        {
          title: 'Personalized Home-Care Plan',
          detail: 'Tailored guidance on brushing technique, interdental brushes, and recall frequency.',
        },
      ],
      fr: [
        {
          title: 'Contrôle périodique',
          detail: 'Examen des dents, restaurations, implants et de la santé gingivale.',
        },
        {
          title: 'Détartrage ultrasonique & Airflow',
          detail: 'Élimination du tartre, du biofilm bactérien et des colorations par jet de poudre fine Airflow.',
        },
        {
          title: 'Polissage & fluoration',
          detail: 'Lissage de l’émail et application protectrice de fluor selon l’indication clinique.',
        },
        {
          title: 'Conseils personnalisés',
          detail: 'Choix des brossettes interdentaires et rythme de suivi adapté.',
        },
      ],
    },
    indications: {
      ro: [
        'Control și igienizare periodică la fiecare 6 luni;',
        'Îndepărtarea petelor de cafea, ceai sau nicotină cu Airflow;',
        'Întreținerea lucrărilor protetice, a fațetelor și a implanturilor dentare.',
      ],
      en: [
        'Routine checkup and professional hygiene every 6 months;',
        'Removal of coffee, tea, or extrinsic enamel staining with Airflow;',
        'Maintenance of dental implants, veneers, and ceramic crowns.',
      ],
      fr: [
        'Bilan et prophylaxie tous les 6 mois ;',
        'Élimination des colorations liées au café, au thé ou au tabac par Airflow ;',
        'Maintenance des implants, facettes et couronnes céramiques.',
      ],
    },
    limitations: {
      ro: [
        'Igienizarea profesională nu înlocuiește periajul zilnic și curățarea interdentară la domiciliu;',
        'Caria profundă sau boala parodontală avansată necesită tratament curativ suplimentar.',
      ],
      en: [
        'Professional cleanings complement—but never replace—daily home brushing and interdental care;',
        'Deep cavities or active periodontitis require dedicated restorative or periodontal therapy.',
      ],
      fr: [
        'Le détartrage professionnel complète sans remplacer l’hygiène quotidienne à domicile ;',
        'Les caries profondes ou parodontites nécessitent des soins curatifs spécifiques.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'Cât de des este recomandată ședința de profilaxie?',
          a: 'În general o dată la 6 luni pentru adulții cu gingii sănătoase, sau la 3–4 luni în cazul pacienților cu implanturi ori istoric parodontal.',
        },
      ],
      en: [
        {
          q: 'How often is professional prophylaxis recommended?',
          a: 'Typically every 6 months for healthy gums, or every 3–4 months for implant and periodontal maintenance.',
        },
      ],
      fr: [
        {
          q: 'À quelle fréquence prévoir une séance de prophylaxie ?',
          a: 'En général tous les 6 mois, ou tous les 3 à 4 mois pour la maintenance implantaire et parodontale.',
        },
      ],
    },
  },
  {
    slug: 'pedodontie',
    relatedTechnologySlugs: [
      'profilaxie-profesionala',
      'sterilizare',
      'diagnostic-digital',
    ],
    doctorNames: ['Dr. Mariana Smădu', 'Dr. Virginia Pungaru'],
    bookingSpecialtyId: 'pedodontics',
    cardImage: {
      src: '/images/specialties/profilaxie-si-pedodontie-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru pedodonție — copil învățând periajul dentar corect',
        en: 'Illustrative pediatric dentistry visual showing child brushing instruction',
        fr: 'Visuel illustratif de pédodontie montrant un enfant apprenant le brossage',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/profilaxie-si-pedodontie-detail.webp',
      alt: {
        ro: 'Ilustrație clinică pentru consultație prietenoasă de pedodonție și educație pentru igiena orală',
        en: 'Illustrative child-friendly pediatric dental visit demonstrating gentle preventive care',
        fr: 'Illustration d’une consultation de pédodontie pédagogique dans un climat rassurant',
      },
      illustrative: true,
    },
    title: {
      ro: 'Pedodonție (Stomatologie Copii)',
      en: 'Pediatric Dentistry (Pedodontics)',
      fr: 'Pédodontie (Dentisterie Pédiatrique)',
    },
    shortSubtitle: {
      ro: 'Tratamente blânde pentru copii, sigilări dentare și monitorizarea erupției',
      en: 'Gentle dental care for children, fissure sealants, and eruption monitoring',
      fr: 'Soins doux pour les enfants, scellement des sillons et suivi de l’éruption',
    },
    metaDescription: {
      ro: 'Pedodonție la Clinica Stomatologică Opran București: acomodare blândă, profilaxie copil, sigilări dentare și tratamente pentru dinți temporari și permanenți.',
      en: 'Pediatric dentistry in Bucharest at Opran Dental Clinic: gentle introduction, fissure sealants, child prophylaxis, and care for primary teeth.',
      fr: 'Pédodontie à la Clinique Dentaire Opran à Bucarest : accueil rassurant, prophylaxie enfant, scellement des sillons et soins adaptés.',
    },
    overview: {
      ro: [
        'Pedodonția se ocupă de sănătatea orală a copiilor și adolescenților, punând accent pe o experiență pozitivă, calmă și fără teamă în cabinetul stomatologic.',
        'La Clinica Stomatologică Opran oferim ședințe de acomodare, profilaxie adaptată vârstei, sigilări ale molarilor pentru prevenirea cariilor și tratamente blânde ale dinților temporari și permanenți.',
      ],
      en: [
        'Pediatric dentistry focuses on children’s and teens’ oral health through calm, patient-paced visits designed to build lifelong confidence in dental care.',
        'At Opran Dental Clinic, our team provides gentle accommodation visits, child prophylaxis, protective fissure sealants on newly erupted molars, and careful treatment of primary and young permanent teeth.',
      ],
      fr: [
        'La pédodontie accompagne la santé bucco-dentaire des enfants et des adolescents dans un climat calme, ludique et rassurant.',
        'À la Clinique Dentaire Opran, nous proposons des visites de découverte en douceur, des soins de prophylaxie adaptés, le scellement préventif des sillons et le traitement des dents temporaires et permanentes.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Vizită de acomodare și evaluare blândă',
          detail: 'Familiarizarea copilului cu cabinetul și verificarea erupției și a dinților temporari/permanenți.',
        },
        {
          title: 'Profilaxie copil și educație de periaj',
          detail: 'Periaj profesional blând, Airflow adaptat copiilor, fluorizare și exersarea periajului corect.',
        },
        {
          title: 'Sigilări dentare preventive',
          detail: 'Protejarea șanțurilor și fosetelor molarilor definitivi și temporari împotriva cariilor.',
        },
        {
          title: 'Tratamente conservative pentru copii',
          detail: 'Obturații și tratamente specifice dinților temporari într-o atmosferă calmă și răbdătoare.',
        },
      ],
      en: [
        {
          title: 'Gentle Introduction & Checkup',
          detail: 'Helping your child feel comfortable while checking tooth eruption and enamel health.',
        },
        {
          title: 'Child Prophylaxis & Brushing Habits',
          detail: 'Gentle polishing, kid-friendly hygiene instruction, and topical fluoride protection.',
        },
        {
          title: 'Protective Fissure Sealants',
          detail: 'Sealing deep grooves on primary and newly erupted permanent molars against decay.',
        },
        {
          title: 'Conservative Pediatric Restorations',
          detail: 'Gentle fillings and primary tooth care in a supportive, unhurried setting.',
        },
      ],
      fr: [
        {
          title: 'Visite de découverte et bilan doux',
          detail: 'Accueil rassurant de l’enfant et suivi de l’éruption des dents temporaires et permanentes.',
        },
        {
          title: 'Prophylaxie enfant et apprentissage du brossage',
          detail: 'Polissage doux, conseils ludiques d’hygiène et fluoration si indiquée.',
        },
        {
          title: 'Scellement préventif des sillons',
          detail: 'Protection des molaires nouvellement apparues contre les caries.',
        },
        {
          title: 'Soins conservateurs adaptés aux enfants',
          detail: 'Obturations douces et suivi attentif de la denture mixte.',
        },
      ],
    },
    indications: {
      ro: [
        'Prima vizită de acomodare și controale periodice la 6 luni;',
        'Sigilarea molarilor permanenți la 6–7 ani și a premolarilor/molarilor de 12 ani;',
        'Tratamentul cariilor pe dinți de lapte sau dinți permanenți tineri.',
      ],
      en: [
        'First dental introduction visits and regular 6-month checkups;',
        'Fissure sealing of permanent molars around age 6–7 and 12;',
        'Treatment of cavities on primary or young permanent teeth.',
      ],
      fr: [
        'Première visite de découverte et contrôles semestriels ;',
        'Scellement des sillons des molaires permanentes vers 6–7 ans et 12 ans ;',
        'Traitement des caries sur dents de lait ou dents permanentes immatures.',
      ],
    },
    limitations: {
      ro: [
        'Succesul prevenției depinde de periajul zilnic supravegheat de părinți și de limitarea gustărilor dulci;',
        'Anomaliile de aliniere sau mușcătură sunt evaluate împreună cu medicul ortodont.',
      ],
      en: [
        'Long-term cavity prevention depends on parent-supervised daily brushing and balanced nutrition;',
        'Bite or alignment concerns are coordinated early with our orthodontic specialists.',
      ],
      fr: [
        'La prévention repose sur un brossage quotidien supervisé par les parents et une alimentation équilibrée ;',
        'Les anomalies d’alignement sont évaluées conjointement avec nos orthodontistes.',
      ],
    },
    faqs: {
      ro: [
        {
          q: 'La ce vârstă este recomandată prima vizită la stomatolog pentru copil?',
          a: 'Ideal în jurul vârstei de 2–3 ani sau la apariția primilor dinți, pentru o acomodare blândă, fără durere.',
        },
      ],
      en: [
        {
          q: 'When should a child have their first dental checkup?',
          a: 'Ideally around age 2–3 for a gentle, positive introduction before any dental pain occurs.',
        },
      ],
      fr: [
        {
          q: 'À quel âge prévoir la première visite dentaire de l’enfant ?',
          a: 'Idéalement vers 2 à 3 ans pour une découverte sereine du cabinet avant tout soin curatif.',
        },
      ],
    },
  },
]

export function getSpecialtyBySlug(slug: string): SpecialtyItem | undefined {
  return SPECIALTIES.find((s) => s.slug === slug)
}
