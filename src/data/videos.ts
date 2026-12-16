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
      ro: '01. Reabilitarea All-on-4 / All-on-6: de la diagnostic la lucrarea definitivă',
      en: '01. All-on-4 / All-on-6 Full-Arch Rehabilitation: From Diagnostics to Final Bridge',
      fr: '01. Réhabilitation All-on-4 / All-on-6 : du diagnostic au bridge définitif',
    },
    subtitle: {
      ro: 'Etapele refacerii complete a unei arcade dentare pe 4 sau 6 implanturi.',
      en: 'Step-by-step overview of restoring an entire dental arch on 4 or 6 implants.',
      fr: 'Les étapes de la restauration complète d’une arcade sur 4 ou 6 implants.',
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
          text: 'Analiza volumului osos și stabilirea axelor optime pentru cele 4 sau 6 implanturi.',
        },
        {
          stage: 'Etapa 2 — Inserarea implanturilor și a bonturilor',
          text: 'Plasarea implanturilor anterioare și posterioare poziționate strategic pentru stabilitate maximă.',
        },
        {
          stage: 'Etapa 3 — Lucrarea protetică fixă',
          text: 'Adaptarea lucrării provizorii și, după integrarea osoasă, montarea punții definitive personalizate.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — 3D Evaluation & Planning',
          text: 'Assessment of jawbone anatomy and precise axis planning for 4 or 6 strategic implant positions.',
        },
        {
          stage: 'Step 2 — Implant & Multi-Unit Abutment Placement',
          text: 'Strategic anterior and posterior implants maximize existing bone support for fixed stability.',
        },
        {
          stage: 'Step 3 — Fixed Full-Arch Prosthesis',
          text: 'Delivery of a provisional fixed bridge followed by the custom final ceramic-zirconia restoration after healing.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Bilan et planification 3D',
          text: 'Évaluation du volume osseux et définition des axes optimaux pour les 4 ou 6 implants.',
        },
        {
          stage: 'Étape 2 — Pose des implants et des piliers',
          text: 'Pose d’implants antérieurs et postérieurs positionnés stratégiquement pour une stabilité optimale.',
        },
        {
          stage: 'Étape 3 — Prothèse fixe complète',
          text: 'Pose d’un bridge provisoire fixe, puis réalisation du bridge définitif sur mesure après ostéointégration.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Reabilitarea All-on-4 / All-on-6 permite refacerea completă a unei arcade dentare cu ajutorul a patru sau șase implanturi poziționate strategic. În prima etapă se realizează diagnosticul clinic și imagistic și planificarea poziției implanturilor. În a doua etapă se inserează implanturile în zona anterioară și posterioară, cu bonturile protetice aferente. În a treia etapă, după perioada de vindecare și integrare osoasă, lucrarea protetică definitivă este fixată pe implanturi, redând funcționalitatea masticației și estetica zâmbetului.',
      en: 'Text transcript: All-on-4 / All-on-6 rehabilitation restores a full dental arch using 4 or 6 strategically positioned implants. First, clinical and imaging diagnostics determine the bone structure and implant axes. Second, anterior and posterior implants are placed along with precision abutments. Third, following osseointegration, the custom fixed full-arch bridge is secured onto the implants, restoring chewing function and natural smile aesthetics.',
      fr: 'Transcription texte : La réhabilitation All-on-4 / All-on-6 permet de restaurer une arcade complète à l’aide de 4 ou 6 implants positionnés de manière stratégique. La première phase comprend le bilan clinique et radiologique ainsi que la planification. La deuxième phase consiste à poser les implants antérieurs et postérieurs munis de leurs piliers. Enfin, après la cicatrisation osseuse, le bridge définitif sur mesure est fixé sur les implants, rétablissant confort masticatoire et harmonie du sourire.',
    },
  },
  {
    id: 'fatete-ceramice',
    priority: 2,
    specialtySlug: 'estetica-dentara',
    videoSrc: '/videos/procedures/fatete-ceramice.mp4?v=2',
    posterSrc: '/images/videos/fatete-ceramice-poster.jpg?v=2',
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
      ro: '03. Tratamentul de canal: motor endodontic și injectare gutapercă la cald',
      en: '03. Root Canal Treatment: Endodontic Motor & Warm Gutta-Percha Obturation',
      fr: '03. Traitement endodontique : moteur endodontique et gutta-percha à chaud',
    },
    subtitle: {
      ro: 'Curățarea cu motor endodontic, dezinfectarea și sigilarea tridimensională cu gutapercă la cald.',
      en: 'Precision canal shaping, disinfection, and 3D warm gutta-percha obturation.',
      fr: 'Mise en forme au moteur endodontique, désinfection et obturation 3D à la gutta-percha à chaud.',
    },
    illustrativeLabel: {
      ro: 'Material ilustrativ cu rol explicativ',
      en: 'Illustrative patient-education animation',
      fr: 'Animation illustrative à visée pédagogique',
    },
    steps: {
      ro: [
        {
          stage: 'Etapa 1 — Diagnostic și acces la camera pulpară',
          text: 'Identificarea țesutului pulpar inflamat și localizarea tuturor canalelor radiculare.',
        },
        {
          stage: 'Etapa 2 — Instrumentare cu motor endodontic și irigare',
          text: 'Curățarea mecanică precisă a canalelor și dezinfectarea completă a sistemului radicular.',
        },
        {
          stage: 'Etapa 3 — Injectare gutapercă la cald și refacere coronară',
          text: 'Sigilarea etanșă tridimensională a canalelor cu gutapercă la cald și restaurarea dintelui.',
        },
      ],
      en: [
        {
          stage: 'Step 1 — Diagnosis & Pulp Access',
          text: 'Locating inflamed pulp tissue and mapping every root canal pathway.',
        },
        {
          stage: 'Step 2 — Endodontic Motor Shaping & Irrigation',
          text: 'Precision rotary cleaning inside the root canals and thorough antiseptic disinfection.',
        },
        {
          stage: 'Step 3 — Warm Gutta-Percha Injection & Restoration',
          text: 'Hermetic 3D obturation with warm gutta-percha followed by protective tooth restoration.',
        },
      ],
      fr: [
        {
          stage: 'Étape 1 — Diagnostic et accès pulpaire',
          text: 'Identification de l’inflammation pulpaire et repérage des canaux radiculaires.',
        },
        {
          stage: 'Étape 2 — Mise en forme au moteur endodontique',
          text: 'Nettoyage mécanique précis des canaux et irrigation antiseptique complète.',
        },
        {
          stage: 'Étape 3 — Injection de gutta-percha à chaud et restauration',
          text: 'Obturation 3D étanche à la gutta-percha à chaud puis reconstitution protectrice de la dent.',
        },
      ],
    },
    transcript: {
      ro: 'Transcriere text: Tratamentul endodontic urmărește salvarea dintelui natural atunci când pulpa dentară este inflamată sau infectată. După izolarea dintelui și accesul în camera pulpară, canalele radiculare sunt instrumentate cu motorul endodontic și dezinfectate în profunzime. În etapa finală, sistemul de injectare a gutapercii la cald sigilează tridimensional și etanș canalele pentru a preveni reinfectarea, iar dintele este refăcut coronar.',
      en: 'Text transcript: Endodontic therapy preserves a natural tooth when the pulp is inflamed or infected. After opening the pulp chamber, the root canals are shaped precisely with a rotary endodontic motor and thoroughly disinfected. Finally, a warm gutta-percha injection system seals the root canals in 3D to prevent reinfection, and the crown is restored.',
      fr: 'Transcription texte : Le traitement endodontique vise à conserver la dent naturelle lorsque la pulpe est enflammée ou infectée. Après ouverture de la chambre pulpaire, les canaux sont préparés avec précision au moteur endodontique et désinfectés. Enfin, le système d’injection de gutta-percha à chaud assure une obturation tridimensionnelle étanche avant la reconstitution de la dent.',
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
    videoSrc: '/videos/procedures/ortodontie-alignere.mp4?v=2',
    posterSrc: '/images/videos/ortodontie-alignere-poster.jpg?v=2',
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
          stage: 'Etapa 1 — Diagnostic ortodontic și scanare 3D',
          text: 'Analiza înghesuirilor sau spațierilor dentare prin scanare intraorală digitală și planificarea deplasărilor secvențiale.',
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
