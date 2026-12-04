import type { Locale } from '@/lib/i18n'

export interface ProcedureVideo {
  id: string
  priority: number
  specialtySlug: string
  videoSrc: string
  posterSrc: string
  durationLabel: string
  title: Record<Locale, string>
  subtitle: Record<Locale, string>
  illustrativeLabel: Record<Locale, string>
  steps: Record<Locale, { stage: string; text: string }[]>
  transcript: Record<Locale, string>
}

export const PROCEDURE_VIDEOS: ProcedureVideo[] = [
  {
    id: 'all-on-4',
    priority: 1,
    specialtySlug: 'reabilitare-all-on-4',
    videoSrc: '/videos/procedures/all-on-4.mp4',
    posterSrc: '/images/videos/all-on-4-poster.jpg',
    durationLabel: '0:20',
    title: {
      ro: '01. Reabilitarea All-on-4: de la diagnostic la lucrarea definitivă',
      en: '01. All-on-4 Full-Arch Rehabilitation: From Diagnostics to Final Bridge',
      fr: '01. Réhabilitation All-on-4 : du diagnostic au bridge définitif',
    },
    subtitle: {
      ro: 'Etapele refacerii complete a unei arcade dentare pe 4 implanturi.',
      en: 'Step-by-step overview of restoring an entire dental arch on four implants.',
      fr: 'Les étapes de la restauration complète d’une arcade sur quatre implants.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Evaluare și planificare 3D',
          text: 'Analiza volumului osos și stabilirea axelor optime pentru cele patru implanturi.',
        },
        {
          stage: 'Etapa 2 — Inserarea implanturilor și a bonturilor',
          text: 'Plasarea a două implanturi anterioare drepte și a două posterioare înclinate pentru stabilitate maximă.',
        },
        {
          stage: 'Etapa 3 — Lucrarea protetică fixă',
          text: 'Adaptarea lucrării provizorii și, după integrarea osoasă, montarea punții definitive personalizate.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — 3D Evaluation & Planning',
          text: 'Assessment of jawbone anatomy and precise axis planning for four strategic implant positions.',
        },
        {
          stage: 'Step 2 — Implant & Multi-Unit Abutment Placement',
          text: 'Two straight anterior implants and two tilted posterior implants maximize existing bone support.',
        },
        {
          stage: 'Step 3 — Fixed Full-Arch Prosthesis',
          text: 'Delivery of a provisional fixed bridge followed by the custom final ceramic-zirconia restoration after healing.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Bilan et planification 3D',
          text: 'Évaluation du volume osseux et définition des axes optimaux pour les quatre implants.',
        },
        {
          stage: 'Étape 2 — Pose des implants et des piliers',
          text: 'Deux implants antérieurs droits et deux implants postérieurs inclinés optimisent l’ancrage osseux.',
        },
        {
          stage: 'Étape 3 — Prothèse fixe complète',
          text: 'Pose d’un bridge provisoire fixe, puis réalisation du bridge définitif sur mesure après ostéointégration.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Reabilitarea All-on-4 permite refacerea completă a unei arcade dentare cu ajutorul a patru implanturi poziționate strategic. În prima etapă se realizează diagnosticul clinic și imagistic și planificarea poziției implanturilor. În a doua etapă se inserează două implanturi în zona anterioară și două implanturi înclinate în zona posterioară, cu bonturile protetice aferente. În a treia etapă, după perioada de vindecare și integrare osoasă, lucrarea protetică definitivă este fixată pe implanturi, redând funcționalitatea masticației și estetica zâmbetului.',
      en: 'Text transcript: All-on-4 rehabilitation restores a full dental arch using four strategically positioned implants. First, clinical and imaging diagnostics determine the bone structure and implant axes. Second, two straight anterior implants and two tilted posterior implants are placed along with precision abutments. Third, following osseointegration, the custom fixed full-arch bridge is secured onto the implants, restoring chewing function and natural smile aesthetics.',
      fr: 'Transcription texte : La réhabilitation All-on-4 permet de restaurer une arcade complète à l’aide de quatre implants positionnés de manière stratégique. La première phase comprend le bilan clinique et radiologique ainsi que la planification. La deuxième phase consiste à poser deux implants antérieurs droits et deux implants postérieurs inclinés munis de leurs piliers. Enfin, après la cicatrisation osseuse, le bridge définitif sur mesure est fixé sur les implants, rétablissant confort masticatoire et harmonie du sourire.',
    },
  },
  {
    id: 'fatete-ceramice',
    priority: 2,
    specialtySlug: 'estetica-dentara',
    videoSrc: '/videos/procedures/fatete-ceramice.mp4',
    posterSrc: '/images/videos/fatete-ceramice-poster.jpg',
    durationLabel: '0:20',
    title: {
      ro: '02. Fațetele ceramice: etapele restaurării estetice',
      en: '02. Ceramic Veneers: Stages of Aesthetic Smile Restoration',
      fr: '02. Facettes céramiques : étapes de la restauration esthétique',
    },
    subtitle: {
      ro: 'Cum transformă foițele fine de ceramică forma, culoarea și armonia zâmbetului.',
      en: 'How ultra-thin ceramic veneers refine tooth shape, shade, and smile harmony.',
      fr: 'Comment de fines pellicules de céramique subliment la forme et la teinte du sourire.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Analiza estetică inițială',
          text: 'Evaluarea smalțului, a proporțiilor dentare și stabilirea formei și nuanței dorite.',
        },
        {
          stage: 'Etapa 2 — Preparare minim invazivă și realizare în laborator',
          text: 'Pregătirea fină a suprafeței dentare și realizarea fațetelor ceramice individualizate.',
        },
        {
          stage: 'Etapa 3 — Cimentare adezivă și finisare',
          text: 'Fixarea precisă a fațetelor și verificarea ocluziei pentru un aspect natural.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — Aesthetic Smile Analysis',
          text: 'Evaluating tooth proportions, enamel condition, and selecting the natural target shade.',
        },
        {
          stage: 'Step 2 — Minimally Invasive Preparation & Lab Crafting',
          text: 'Conservative enamel preparation followed by custom fabrication of translucent ceramic veneers.',
        },
        {
          stage: 'Step 3 — Adhesive Bonding & Finishing',
          text: 'Precision adhesive bonding and occlusal verification for natural light reflection and comfort.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Analyse esthétique du sourire',
          text: 'Évaluation de l’émail, des proportions dentaires et choix d’une teinte naturelle harmonieuse.',
        },
        {
          stage: 'Étape 2 — Préparation conservatrice et confection sur mesure',
          text: 'Préparation minutieuse de l’émail et réalisation des facettes en céramique au laboratoire.',
        },
        {
          stage: 'Étape 3 — Collage adhésif et finitions',
          text: 'Collage de précision sous contrôle rigoureux et ajustement de l’occlusion.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Restaurarea prin fațete ceramice începe cu analiza proporțiilor zâmbetului și a smalțului dentar. Medicul pregătește conservator suprafața vestibulară a dinților și transmite informațiile către laboratorul dentar propriu pentru realizarea fațetelor ceramice personalizate. În etapa finală, fațetele sunt cimentate adeziv cu precizie, corectând forma, micile spațieri sau discromiile, cu păstrarea unui aspect natural.',
      en: 'Text transcript: Ceramic veneer treatment begins with a detailed evaluation of tooth proportions and enamel health. The dentist performs a conservative enamel preparation and works closely with the dental laboratory to craft custom translucent ceramic veneers. Finally, the veneers are adhesively bonded to refine tooth shape, alignment, and shade while preserving a natural appearance.',
      fr: 'Transcription texte : La pose de facettes céramiques débute par l’analyse de l’harmonie du sourire et de l’état de l’émail. Le praticien réalise une préparation fine et conservatrice, puis le laboratoire élabore des facettes céramiques sur mesure. Lors de la dernière séance, les facettes sont collées avec précision pour corriger teinte, forme ou légers espacements tout en conservant un rendu naturel.',
    },
  },
  {
    id: 'endodontie-microscop',
    priority: 3,
    specialtySlug: 'endodontie',
    videoSrc: '/videos/procedures/endodontie-microscop.mp4',
    posterSrc: '/images/videos/endodontie-microscop-poster.jpg',
    durationLabel: '0:20',
    title: {
      ro: '03. Tratamentul de canal la microscop',
      en: '03. Microscope-Assisted Root Canal Treatment',
      fr: '03. Traitement endodontique sous microscope',
    },
    subtitle: {
      ro: 'Curățarea, dezinfectarea și sigilarea tridimensională a canalelor radiculare.',
      en: 'Cleaning, disinfection, and 3D sealing of the root canal system.',
      fr: 'Nettoyage, désinfection et obturation tridimensionnelle des canaux radiculaires.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Identificarea anatomiei canalelor',
          text: 'Localizarea tuturor canalelor radiculare și a ramificațiilor fine sub magnificare.',
        },
        {
          stage: 'Etapa 2 — Instrumentare și irigare controlată',
          text: 'Îndepărtarea țesutului inflamat sau infectat și dezinfectarea completă a sistemului canalar.',
        },
        {
          stage: 'Etapa 3 — Obturare tridimensională și refacere coronară',
          text: 'Sigilarea etanșă a canalelor cu gutapercă și protejarea dintelui prin obturație sau coroană.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — Magnified Canal Localization',
          text: 'Identifying fine root canals and anatomical variations under high magnification and coaxial light.',
        },
        {
          stage: 'Step 2 — Precision Shaping & Disinfection',
          text: 'Removing inflamed or infected pulp tissue and thoroughly disinfecting the canal network.',
        },
        {
          stage: 'Step 3 — 3D Sealing & Coronal Restoration',
          text: 'Hermetic 3D obturation with warm gutta-percha and protective coronal restoration of the tooth.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Repérage canalaire sous grossissement',
          text: 'Identification précise des canaux radiculaires et de leurs ramifications.',
        },
        {
          stage: 'Étape 2 — Mise en forme et désinfection',
          text: 'Élimination du tissu pulpaire infecté et irrigation désinfectante complète.',
        },
        {
          stage: 'Étape 3 — Obturation 3D et reconstitution',
          text: 'Scellement tridimensionnel à la gutta-percha et protection coronaire durable de la dent.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Tratamentul endodontic urmărește salvarea dintelui natural atunci când pulpa dentară este afectată. Utilizarea magnificării permite vizualizarea detaliilor anatomice fine ale canalelor radiculare. După curățarea mecanică și dezinfectarea în profunzime, canalele sunt obturate tridimensional cu gutapercă pentru a preveni reinfectarea, iar dintele este refăcut coronar.',
      en: 'Text transcript: Endodontic therapy aims to save a natural tooth when the dental pulp becomes inflamed or infected. High magnification allows the specialist to locate fine canal anatomy. After precision shaping and thorough disinfection, the canals are hermetically sealed in 3D with gutta-percha and the tooth crown is restored.',
      fr: 'Transcription texte : Le traitement endodontique vise à conserver la dent naturelle lorsque la pulpe est atteinte. Le travail sous grossissement permet d’identifier l’anatomie canalaire fine. Après mise en forme et désinfection, les canaux sont obturés en trois dimensions à la gutta-percha puis la dent est reconstituée.',
    },
  },
  {
    id: 'implant-dentar',
    priority: 4,
    specialtySlug: 'implantologie',
    videoSrc: '/videos/procedures/implant-dentar.mp4',
    posterSrc: '/images/videos/implant-dentar-poster.jpg',
    durationLabel: '0:20',
    title: {
      ro: '04. Implantul dentar: implant, bont protetic și coroană',
      en: '04. Single Dental Implant: Fixture, Abutment & Crown',
      fr: '04. Implant dentaire unitaire : implant, pilier et couronne',
    },
    subtitle: {
      ro: 'Înlocuirea unui dinte lipsă fără a șlefui dinții vecini sănătoși.',
      en: 'Replacing a missing tooth independently without grinding adjacent healthy teeth.',
      fr: 'Remplacer une dent manquante sans tailler les dents voisines saines.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Evaluarea spațiului și a osului',
          text: 'Analiza zonei edentate și a calității osoase, menținând dinții vecini neatinși.',
        },
        {
          stage: 'Etapa 2 — Implantul și bontul protetic',
          text: 'Inserarea implantului din titan în os și, după integrare, atașarea bontului de legătură.',
        },
        {
          stage: 'Etapa 3 — Coroana dentară definitivă',
          text: 'Montarea coroanei ceramice sau din zirconiu, adaptată cromatic și funcțional.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — Site & Bone Assessment',
          text: 'Evaluating the missing-tooth gap and underlying bone volume while leaving neighboring teeth intact.',
        },
        {
          stage: 'Step 2 — Implant & Abutment Connection',
          text: 'Placing the biocompatible titanium implant into the jawbone, followed by the prosthetic abutment after healing.',
        },
        {
          stage: 'Step 3 — Custom Final Crown',
          text: 'Attaching the custom ceramic or zirconia crown matched in shade and bite to adjacent teeth.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Bilan osseux et clinique',
          text: 'Analyse de la zone édentée et du volume osseux tout en préservant les dents voisines.',
        },
        {
          stage: 'Étape 2 — Implant et pilier prothétique',
          text: 'Mise en place de l’implant en titane puis connexion du pilier prothétique après cicatrisation.',
        },
        {
          stage: 'Étape 3 — Couronne sur mesure',
          text: 'Pose de la couronne en céramique ou zircone harmonisée avec la denture naturelle.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Un implant dentar înlocuiește rădăcina unui dinte pierdut fără a afecta dinții alăturați. După evaluarea imagistică a osului, implantul este inserat în osul maxilar. Odată finalizată perioada de osteointegrare, se atașează bontul protetic și se fixează coroana dentară definitivă, redând aspectul și funcția unui dinte natural.',
      en: 'Text transcript: A dental implant replaces a missing tooth root without altering neighboring teeth. Following imaging evaluation, the titanium implant is placed into the jawbone. Once osseointegration is complete, a precision abutment connects the implant to a custom ceramic crown that restores natural aesthetics and chewing comfort.',
      fr: 'Transcription texte : Un implant dentaire remplace la racine d’une dent absente sans altérer les dents adjacentes. Après bilan radiologique, l’implant est inséré dans l’os. Une fois l’ostéointégration acquise, un pilier prothétique relie l’implant à une couronne sur mesure offrant l’aspect et la fonction d’une dent naturelle.',
    },
  },
  {
    id: 'ortodontie-alignere',
    priority: 5,
    specialtySlug: 'ortodontie',
    videoSrc: '/videos/procedures/ortodontie-alignere.mp4',
    posterSrc: '/images/videos/ortodontie-alignere-poster.jpg',
    durationLabel: '0:20',
    title: {
      ro: '05. Ortodonție digitală: tratamentul cu alignere transparente',
      en: '05. Digital Orthodontics: Clear Aligner Therapy',
      fr: '05. Orthodontie numérique : traitement par aligneurs transparents',
    },
    subtitle: {
      ro: 'Alinierea progresivă a dinților prin gutiere transparente detașabile.',
      en: 'Progressive tooth alignment using removable, transparent custom trays.',
      fr: 'Alignement progressif des dents grâce à des gouttières transparentes amovibles.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Diagnostic ortodontic și amprentare',
          text: 'Analiza înghesuirilor sau spațierilor dentare și planificarea deplasărilor secvențiale.',
        },
        {
          stage: 'Etapa 2 — Purtarea seriei de alignere',
          text: 'Fiecare set de gutiere transparente aplică forțe blânde și controlate conform planului clinic.',
        },
        {
          stage: 'Etapa 3 — Aliniere finală și contenție',
          text: 'Obținerea unei mușcături echilibrate și menținerea rezultatului cu ajutorul contenției.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — Orthodontic Assessment & Digital Planning',
          text: 'Mapping crowding or spacing and sequencing gentle, controlled tooth movements.',
        },
        {
          stage: 'Step 2 — Progressive Clear Aligner Stages',
          text: 'Wearing each custom transparent tray in sequence for discreet, removable alignment.',
        },
        {
          stage: 'Step 3 — Final Alignment & Retention',
          text: 'Achieving balanced occlusion followed by retention to stabilize the new tooth positions.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Bilan orthodontique et planification',
          text: 'Analyse des encombrements ou espacements et programmation des déplacements dentaires.',
        },
        {
          stage: 'Étape 2 — Port progressif des aligneurs',
          text: 'Chaque gouttière transparente exerce des forces douces et ciblées tout en restant amovible.',
        },
        {
          stage: 'Étape 3 — Alignement final et contention',
          text: 'Stabilisation d’une occlusion équilibrée à l’aide d’un dispositif de contention.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Tratamentul ortodontic cu alignere utilizează o serie de gutiere transparente detașabile, realizate pe baza planului stabilit de medicul ortodont. Fiecare gutieră deplasează treptat dinții către poziția planificată, facilitând igiena orală zilnică. La finalul tratamentului, purtarea contenției păstrează alinierea obținută.',
      en: 'Text transcript: Clear aligner orthodontics uses a custom series of transparent, removable trays designed according to the orthodontist’s treatment plan. Each aligner guides the teeth incrementally toward balanced alignment while allowing normal brushing and flossing. Retainers preserve the final result.',
      fr: 'Transcription texte : L’orthodontie par aligneurs repose sur une série de gouttières transparentes amovibles conçues selon le plan du spécialiste. Chaque gouttière déplace progressivement les dents tout en facilitant l’hygiène quotidienne. En fin de traitement, la contention consolide l’alignement obtenu.',
    },
  },
  {
    id: 'laser-parodontal',
    priority: 6,
    specialtySlug: 'parodontologie',
    videoSrc: '/videos/procedures/laser-parodontal.mp4',
    posterSrc: '/images/videos/laser-parodontal-poster.jpg',
    durationLabel: '0:20',
    title: {
      ro: '06. Tratamentul parodontal asistat de laser (țesuturi moi)',
      en: '06. Soft-Tissue Laser-Assisted Periodontal Therapy',
      fr: '06. Traitement parodontal assisté par laser (tissus mous)',
    },
    subtitle: {
      ro: 'Susținerea decontaminării pungilor parodontale și a vindecării gingivale.',
      en: 'Supporting periodontal pocket decontamination and gentle gingival healing.',
      fr: 'Accompagnement de la décontamination des poches parodontales et cicatrisation gingivale.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Diagnostic parodontal',
          text: 'Măsurarea pungilor parodontale și evaluarea inflamației gingivale.',
        },
        {
          stage: 'Etapa 2 — Terapie parodontală asistată de laser',
          text: 'După igienizarea mecanică, fibra laser acționează blând la nivelul țesuturilor moi conform indicației.',
        },
        {
          stage: 'Etapa 3 — Reducerea inflamației și monitorizare',
          text: 'Sprijinirea vindecării gingivale și menținerea rezultatelor prin controale periodice.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — Periodontal Charting & Diagnosis',
          text: 'Measuring pocket depths and evaluating gum inflammation around each tooth.',
        },
        {
          stage: 'Step 2 — Soft-Tissue Laser Adjunct Care',
          text: 'Following mechanical debridement, a fine laser fiber gently treats soft tissues when clinically indicated.',
        },
        {
          stage: 'Step 3 — Gingival Recovery & Maintenance',
          text: 'Supporting calm tissue adaptation and long-term stability through scheduled periodontal follow-ups.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Bilan parodontal',
          text: 'Mesure des poches parodontales et évaluation de l’inflammation gingivale.',
        },
        {
          stage: 'Étape 2 — Soin complémentaire au laser tissus mous',
          text: 'Après le détartrage et surfaçage, la fibre laser agit en douceur sur les tissus mous selon l’indication.',
        },
        {
          stage: 'Étape 3 — Cicatrisation et suivi parodontal',
          text: 'Favoriser le retour à une gencive saine et assurer la stabilité grâce aux contrôles réguliers.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Tratamentul parodontal începe cu evaluarea clinică a gingiei și a pungilor parodontale. În completarea igienizării și a chiuretajului subgingival, tehnologia laser pentru țesuturi moi poate fi utilizată, atunci când există indicație medicală, pentru reducerea încărcăturii bacteriene și susținerea confortului și a vindecării gingivale.',
      en: 'Text transcript: Periodontal care begins with detailed charting of the gums and periodontal pockets. Alongside professional mechanical cleaning, soft-tissue laser therapy may be used where clinically indicated to assist bacterial reduction and promote gentle gingival healing.',
      fr: 'Transcription texte : Le traitement parodontal débute par un bilan complet de la gencive et des poches parodontales. En complément du nettoyage mécanique et du surfaçage, le laser pour tissus mous peut être utilisé sur indication médicale afin de réduire la charge bactérienne et favoriser la cicatrisation gingivale.',
    },
  },
]
