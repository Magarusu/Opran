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
    doctorNames: ['Dr. Adriana-Ioana Sterie', 'Dr. Radu-Eremia Opran', 'Dr. Virginia Pungaru'],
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
      fr: 'Facettes céramiques, blanchiment professionnel et esthétique du sourire à la Clinique Opran à Bucarest, avec laboratoire dentaire intégré.',
    },
    overview: {
      ro: [
        'Estetica dentară la Clinica Opran urmărește un zâmbet natural, echilibrat cu trăsăturile feței și sănătatea gingiilor, fără aspect artificial.',
        'Lucrăm integrat cu laboratorul propriu de tehnică dentară pentru realizarea fațetelor ceramice și a restaurărilor estetice, astfel încât culoarea, transluciditatea și textura să poată fi ajustate precis împreună cu pacientul.',
      ],
      en: [
        'Aesthetic dentistry at Opran Dental Clinic focuses on natural harmony—matching tooth proportions, enamel translucency, and gum aesthetics to your facial features without an artificial look.',
        'Because our dental laboratory operates inside the clinic, Dr. Adriana-Ioana Sterie and our technicians fine-tune ceramic veneer shades and morphology directly chairside, saving valuable time for international visitors.',
      ],
      fr: [
        'L’esthétique dentaire à la Clinique Opran privilégie un sourire naturel et harmonieux, respectueux de votre morphologie faciale et de vos gencives.',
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
          title: 'Previzualizare și preparare conservatoare',
          detail: 'Preparăm minim invaziv smalțul și realizăm amprentarea pentru laboratorul dentar.',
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
          title: 'Conservative Preparation & Impression',
          detail: 'Minimally invasive enamel preparation and accurate impressions for our in-house laboratory.',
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
          title: 'Préparation mini-invasive et empreinte',
          detail: 'Préparation conservatrice de l’émail et transmission directe au laboratoire intégré.',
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
    doctorNames: ['Dr. Radu-Eremia Opran', 'Dr. Virginia Pungaru', 'Dr. George Stuparu'],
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
      ro: 'Implanturi dentare, sinus lift și adiție osoasă la Clinica Opran București. Echipă coordonată de Dr. Radu-Eremia Opran, cu experiență clinică în România și Franța.',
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
          detail: 'Amprentarea, atașarea bontului protetic și montarea coroanei din zirconiu sau ceramică.',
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
          detail: 'Attaching the custom abutment and final ceramic or zirconia crown.',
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
          detail: 'Prise d’empreinte, pose du pilier et scellement ou vissage de la couronne sur mesure.',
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
    doctorNames: ['Dr. Radu-Eremia Opran', 'Dr. George Stuparu', 'Dr. Adriana-Ioana Sterie'],
    bookingSpecialtyId: 'implantology',
    cardImage: {
      src: '/images/specialties/reabilitare-all-on-4-card.webp',
      alt: {
        ro: 'Model ilustrativ de reabilitare dentară completă All-on-4 pe patru implanturi',
        en: 'Illustrative All-on-4 full-arch restoration model supported on four implants',
        fr: 'Modèle illustratif de réhabilitation complète All-on-4 sur quatre implants dentaires',
      },
      illustrative: true,
    },
    detailImage: {
      src: '/images/specialties/reabilitare-all-on-4-detail.webp',
      alt: {
        ro: 'Ilustrație a consultației pentru reabilitare completă All-on-4 cu model anatomic și imagistică 3D',
        en: 'Illustrative All-on-4 consultation reviewing an anatomical full-arch model and 3D plan',
        fr: 'Illustration d’une consultation All-on-4 présentant le modèle d’arcade complète et le bilan radiologique',
      },
      illustrative: true,
    },
    title: {
      ro: 'Reabilitare All-on-4',
      en: 'All-on-4 Full-Arch Rehabilitation',
      fr: 'Réhabilitation Complète All-on-4',
    },
    shortSubtitle: {
      ro: 'Reabilitări orale complete cu lucrări fixe pe implanturi',
      en: 'Full-arch fixed restorations supported on four implants',
      fr: 'Réhabilitations complètes fixes sur implants',
    },
    metaDescription: {
      ro: 'Reabilitare completă a arcadei prin sistemul All-on-4 la Clinica Opran București: dinți ficși pe 4 implanturi și laborator dentar integrat.',
      en: 'Full-arch All-on-4 dental implant restoration at Opran Dental Clinic in Bucharest with integrated radiology and in-house lab.',
      fr: 'Réhabilitation complète All-on-4 à Bucarest avec le Dr Radu-Eremia Opran : bridge fixe sur 4 implants et laboratoire intégré.',
    },
    overview: {
      ro: [
        'Reabilitarea de tip All-on-4 oferă pacienților cu edentație totală sau cu dinți irecuperabili posibilitatea de a recăpăta o dantură fixă pe o întreagă arcadă, sprijinită pe patru implanturi poziționate strategic.',
        'Conceptul clinică–radiologie–laborator propriu al Clinicii Opran este esențial în reabilitările complexe, permițând adaptarea precisă a lucrărilor provizorii și definitive într-un flux coordonat.',
      ],
      en: [
        'All-on-4 full-arch rehabilitation enables patients missing all teeth—or facing failing dentition—to transition to a fixed, non-removable full-arch bridge anchored on four strategically angled implants.',
        'Our 3-in-1 Bucharest setup (surgery suites, digital radiology, and in-house laboratory) streamlines complex full-arch reconstructions with close prosthetic supervision.',
      ],
      fr: [
        'La technique All-on-4 permet aux patients édentés complets ou présentant une denture non conservable de retrouver une arcade fixe sur quatre implants positionnés de manière stratégique.',
        'Notre organisation 3-en-1 (blocs de soins, radiologie et laboratoire dentaire intégré) sécurise chaque étape prothétique de ces réhabilitations globales.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Planificare chirurgicală și protetică completă',
          detail: 'Analiza tridimensională a oaselor maxilare, stabilirea zâmbetului și alegerea materialelor (infrastructură Titan sau Cr-Co și zirconiu).',
        },
        {
          title: 'Inserarea celor 4 implanturi',
          detail: 'Două implanturi anterioare verticale și două implanturi posterioare înclinate pentru valorificarea optimă a osului.',
        },
        {
          title: 'Lucrarea fixă provizorie',
          detail: 'Atunci când stabilitatea primară a implanturilor o permite, se aplică o lucrare provizorie fixă pe durata vindecării.',
        },
        {
          title: 'Lucrarea definitivă de înaltă rezistență',
          detail: 'După osteointegrare (4–6 luni), se realizează puntea definitivă personalizată în laboratorul clinicii.',
        },
      ],
      en: [
        {
          title: 'Comprehensive Surgical & Prosthetic Planning',
          detail: 'Full imaging evaluation and material selection (Titanium or Cr-Co bar with zirconia teeth).',
        },
        {
          title: 'Placement of Four Strategic Implants',
          detail: 'Two straight anterior implants and two tilted posterior implants maximize native bone anchorage.',
        },
        {
          title: 'Fixed Provisional Restoration',
          detail: 'When primary implant stability is achieved, a fixed provisional bridge supports function during healing.',
        },
        {
          title: 'Definitive Full-Arch Bridge',
          detail: 'After 4–6 months of osseointegration, the custom final bridge is crafted and fitted.',
        },
      ],
      fr: [
        {
          title: 'Planification chirurgicale et prothétique',
          detail: 'Bilan radiologique complet et choix de l’armature (Titane ou Cr-Co avec zircone).',
        },
        {
          title: 'Pose des quatre implants',
          detail: 'Deux implants antérieurs droits et deux implants postérieurs inclinés optimisant le capital osseux.',
        },
        {
          title: 'Bridge provisoire fixe',
          detail: 'Si la stabilité primaire le permet, une prothèse provisoire fixe accompagne la phase de cicatrisation.',
        },
        {
          title: 'Bridge définitif sur mesure',
          detail: 'Après 4 à 6 mois d’ostéointégration, pose de la prothèse définitive réalisée au laboratoire.',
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
          q: 'Cât timp trebuie să rămân în București la prima etapă?',
          a: 'Pentru etapa chirurgicală și protezarea provizorie, recomandăm în general un sejur de 5–7 zile lucrătoare.',
        },
      ],
      en: [
        {
          q: 'How long should international patients stay in Bucharest for Stage 1?',
          a: 'For surgery and provisional bridge delivery, a 5–7 working day stay is typically recommended.',
        },
        {
          q: 'Is All-on-4 removable by the patient?',
          a: 'No, it is a fixed screw-retained prosthesis that only the dentist removes during periodic maintenance.',
        },
      ],
      fr: [
        {
          q: 'Quelle durée de séjour prévoir pour la première phase ?',
          a: 'Pour la chirurgie et la prothèse provisoire, un séjour de 5 à 7 jours ouvrés est généralement recommandé.',
        },
        {
          q: 'Le bridge All-on-4 est-il amovible ?',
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
    doctorNames: ['Dr. Adriana-Ioana Sterie', 'Dr. Radu-Eremia Opran', 'Dr. Virginia Pungaru'],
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
      ro: 'Coroane din zirconiu, ceramică integrală și lucrări protetice pe implanturi realizate în colaborare cu laboratorul propriu al Clinicii Opran București.',
      en: 'Zirconia and all-ceramic crowns, bridges, and implant prosthetics crafted with our in-house dental laboratory in Bucharest.',
      fr: 'Couronnes zircone et céramique, bridges et prothèses sur implants avec notre laboratoire intégré à Bucarest.',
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
          title: 'Amprentare și alegerea culorii cu laboratorul',
          detail: 'Amprentare de precizie și stabilirea nuanței naturale în lumină clinică.',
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
          title: 'Impression & Shade Selection',
          detail: 'Accurate impressions paired with chairside shade matching alongside our dental lab.',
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
          title: 'Empreinte et prise de teinte',
          detail: 'Empreinte de précision et choix chromatique en collaboration directe avec le laboratoire.',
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
    doctorNames: ['Dr. Tudor Dogărescu', 'Dr. Adriana-Ioana Sterie'],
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
      ro: 'Tratamente și retratamente endodontice la Clinica Opran București: condensare la cald, magnificare și imagistică digitală pentru salvarea dinților naturali.',
      en: 'Precision root canal treatments and retreatments at Opran Dental Clinic Bucharest using warm obturation and digital imaging.',
      fr: 'Traitements et retraitements endodontiques à Bucarest : obturation 3D à chaud et imagerie numérique pour sauver vos dents.',
    },
    overview: {
      ro: [
        'Endodonția are ca obiectiv salvarea dinților naturali atunci când nervul dentar este inflamat sau infectat din cauza cariilor profunde ori a traumatismelor.',
        'La Clinica Opran, tratamentele endodontice sunt realizate de medic specialist endodont folosind condensarea tridimensională la cald cu gutapercă, iar dotările sunt în curs de extindere cu microscop dentar și motor endodontic dedicate prin proiectul european.',
      ],
      en: [
        'Endodontics preserves natural teeth affected by deep decay, pulp inflammation, or root infection, avoiding unnecessary extractions.',
        'At Opran Dental Clinic, our endodontic specialist performs warm vertical condensation root canal fillings, supported by digital imaging and upcoming microscope-assisted instrumentation.',
      ],
      fr: [
        'L’endodontie permet de conserver la dent naturelle lorsque le nerf est enflammé ou infecté à la suite d’une carie profonde ou d’un traumatisme.',
        'Nos traitements canalaires sont réalisés par un spécialiste avec obturation tridimensionnelle à chaud et s’appuient sur notre imagerie numérique ainsi que sur l’équipement endodontique sous microscope du projet de modernisation.',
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
    doctorNames: ['Dr. Ana Mindrican', 'Dr. Adriana-Ioana Sterie'],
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
      ro: 'Diagnostic și tratament parodontal în București la Clinica Opran: parodontometrie, chiuretaj subgingival, grefe gingivale și suport laser pentru țesuturi moi.',
      en: 'Periodontal charting, subgingival curettage, gum grafting, and soft-tissue laser-assisted care at Opran Dental Clinic Bucharest.',
      fr: 'Bilan parodontal, curetage sous-gingival, greffes gingivales et thérapie assistée par laser tissus mous à Bucarest.',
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
      ro: 'Ortodonție în București la Clinica Opran: aparate dentare fixe metalice sau fizionomice și tratamente discrete cu alignere transparente.',
      en: 'Orthodontic care in Bucharest at Opran Dental Clinic: fixed aesthetic/metal braces and discreet clear aligner therapy.',
      fr: 'Orthodontie à Bucarest : bagues fixes esthétiques ou métalliques et aligneurs transparents sur mesure.',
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
      ro: 'Chirurgie orală și maxilo-facială la Clinica Opran București: extracții molari de minte incluși, rezecții apicale, adiții osoase și chirurgie preimplantară.',
      en: 'Oral and maxillofacial surgery in Bucharest at Opran Dental Clinic: impacted wisdom teeth, apicoectomy, bone grafting, and pre-implant procedures.',
      fr: 'Chirurgie orale et maxillo-faciale à Bucarest : dents de sagesse incluses, résections apicales et chirurgie pré-implantaire.',
    },
    overview: {
      ro: [
        'Chirurgia orală acoperă intervențiile necesare atunci când un dinte nu mai poate fi salvat, când molarii de minte provoacă înghesuiri sau infecții ori când osul maxilar trebuie pregătit pentru viitoare implanturi.',
        'Intervențiile sunt efectuate de medic specialist chirurgie orală și maxilo-facială, în condiții stricte de asepsie, iar dotările clinicii se extind prin proiect cu tehnologie de piezochirurgie ultrasonică pentru precizie maximă în chirurgia osoasă.',
      ],
      en: [
        'Oral surgery addresses teeth beyond restoration, impacted wisdom teeth, periapical cysts, and pre-implant bone preparation.',
        'Procedures are performed by our oral and maxillofacial surgeon under strict sterilization protocols, complemented by upcoming ultrasonic piezosurgery equipment for gentle bone sculpting.',
      ],
      fr: [
        'La chirurgie orale regroupe les actes nécessaires pour les dents non conservables, les dents de sagesse incluses ou la préparation osseuse avant implant.',
        'Les interventions sont pratiquées par notre chirurgien maxillo-facial dans des conditions d’asepsie rigoureuses, renforcées par l’intégration prévue de la piézochirurgie ultrasonique.',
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
    slug: 'profilaxie-si-pedodontie',
    relatedTechnologySlugs: [
      'profilaxie-profesionala',
      'sterilizare',
      'diagnostic-digital',
    ],
    doctorNames: ['Dr. Virginia Pungaru', 'Dr. Adriana-Ioana Sterie', 'Dr. Radu-Eremia Opran'],
    bookingSpecialtyId: 'prevention',
    cardImage: {
      src: '/images/specialties/profilaxie-si-pedodontie-card.webp',
      alt: {
        ro: 'Imagine ilustrativă pentru profilaxie și pedodonție — copil învățând periajul dentar corect',
        en: 'Illustrative preventive and pediatric dentistry visual showing child brushing instruction',
        fr: 'Visuel illustratif de prophylaxie et pédodontie montrant un enfant apprenant le brossage',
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
      ro: 'Profilaxie și Pedodonție',
      en: 'Preventive & Pediatric Dentistry',
      fr: 'Prophylaxie et Pédodontie',
    },
    shortSubtitle: {
      ro: 'Igienizare profesională, prevenție și tratamente blânde pentru copii',
      en: 'Professional dental hygiene, prevention, and gentle care for children',
      fr: 'Hygiène professionnelle, prévention et soins doux pour les enfants',
    },
    metaDescription: {
      ro: 'Profilaxie dentară și pedodonție la Clinica Opran București: detartraj cu ultrasunete, igienizare profesională, sigilări dentare și îngrijire blândă pentru copii.',
      en: 'Preventive hygiene and pediatric dentistry in Bucharest at Opran Dental Clinic: ultrasonic scaling, fluoride, sealants, and gentle care for children.',
      fr: 'Prophylaxie et pédodontie à Bucarest : détartrage, aéropolissage, scellement des sillons et soins adaptés aux enfants.',
    },
    overview: {
      ro: [
        'Prevenția rămâne cel mai simplu și eficient tratament stomatologic. Igienizările profesionale periodice mențin sănătatea gingiilor și prelungesc durata de viață a obturațiilor, coroanelor și implanturilor.',
        'Pentru cei mici, oferim o abordare calmă și răbdătoare (pedodonție), axată pe acomodare, sigilări dentare și tratarea timpurie a dinților temporari și permanenți.',
      ],
      en: [
        'Preventive dentistry is the safest way to avoid complex dental procedures. Twice-yearly professional cleanings protect gums, preserve natural enamel, and maintain existing veneers, crowns, and implants.',
        'For younger patients, our team creates a calm, welcoming environment focused on positive early habits, fissure sealants, and gentle pediatric care.',
      ],
      fr: [
        'La prévention demeure le meilleur traitement dentaire. Un nettoyage professionnel tous les 6 mois protège les gencives et prolonge la durée de vie des restaurations et implants.',
        'Pour les enfants, notre équipe adopte une approche rassurante et progressive : découverte du cabinet, scellement des sillons et soins adaptés.',
      ],
    },
    stages: {
      ro: [
        {
          title: 'Control periodic și evaluare gingivală',
          detail: 'Verificarea dinților, a lucrărilor existente și a igienei orale.',
        },
        {
          title: 'Igienizare profesională completă',
          detail: 'Detartraj cu ultrasunete, îndepărtarea colorațiilor, periaj profesional și fluorizare.',
        },
        {
          title: 'Prevenție pediatrică (sigilări, fluorizări)',
          detail: 'Protejarea molarilor definitivi nou erupți împotriva cariilor de șanțuri și fosete.',
        },
        {
          title: 'Recomandări personalizate',
          detail: 'Alegerea tehnicii de periaj, a periuțelor interdentare și a programului de control.',
        },
      ],
      en: [
        {
          title: 'Routine Checkup & Screening',
          detail: 'Checking natural teeth, fillings, crowns, and gingival health.',
        },
        {
          title: 'Comprehensive Hygiene Session',
          detail: 'Ultrasonic scaling, stain removal, polishing, and topical fluoride when indicated.',
        },
        {
          title: 'Pediatric Prevention',
          detail: 'Protective fissure sealants on newly erupted permanent molars and gentle decay care.',
        },
        {
          title: 'Personalized Home-Care Plan',
          detail: 'Tailored guidance on brushing technique, interdental brushes, and recall frequency.',
        },
      ],
      fr: [
        {
          title: 'Contrôle périodique',
          detail: 'Examen des dents, restaurations et de la santé gingivale.',
        },
        {
          title: 'Prophylaxie complète',
          detail: 'Détartrage ultrasonore, élimination des colorations et polissage.',
        },
        {
          title: 'Prévention pédiatrique',
          detail: 'Scellement des sillons des molaires permanentes et soins en douceur.',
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
        'Întreținerea lucrărilor protetice și a implanturilor;',
        'Monitorizarea erupției dentare și protecția molarilor la copii și adolescenți.',
      ],
      en: [
        'Routine checkup and hygiene every 6 months;',
        'Maintenance of dental implants, veneers, and crowns;',
        'Monitoring tooth eruption and cavity prevention in children.',
      ],
      fr: [
        'Bilan et prophylaxie tous les 6 mois ;',
        'Maintenance des implants, facettes et couronnes ;',
        'Suivi de l’éruption dentaire et prévention carieuse chez l’enfant.',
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
