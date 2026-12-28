import type { Locale } from '@/lib/i18n'

export type ProcurementStatus = 'operational' | 'in_procurement' | 'mixed'

export interface TechnologyItem {
  slug: string
  procurementStatus: ProcurementStatus
  imageSrc: string
  isIllustrativeImage: boolean
  relatedSpecialtySlugs: string[]
  title: Record<Locale, string>
  shortLabel: Record<Locale, string>
  summary: Record<Locale, string>
  whatItIs: Record<Locale, string>
  patientBenefits: Record<Locale, string[]>
  clinicalApplications: Record<Locale, string[]>
  activeEquipment?: Record<Locale, string>
  projectEquipment?: Record<Locale, string>
  procurementNote?: Record<Locale, string>
}

export const PROCUREMENT_BADGE: Record<Locale, Record<ProcurementStatus, string>> = {
  ro: {
    operational: 'Dotare activă în clinică',
    in_procurement: 'În curs de achiziție prin proiect',
    mixed: 'Dotare activă + achiziție prin proiect',
  },
  en: {
    operational: 'Active in clinic',
    in_procurement: 'Under procurement via EU project',
    mixed: 'Active equipment + EU project procurement',
  },
  fr: {
    operational: 'Équipement actif en clinique',
    in_procurement: 'En cours d’acquisition via le projet UE',
    mixed: 'Équipement actif + acquisition projet UE',
  },
}

export const ILLUSTRATIVE_IMAGE_CAPTION: Record<Locale, string> = {
  ro: 'Imagine ilustrativă cu rol explicativ pentru pacienți.',
  en: 'Illustrative visual for patient education.',
  fr: 'Visuel illustratif à visée pédagogique.',
}

export const REAL_CLINIC_IMAGE_CAPTION: Record<Locale, string> = {
  ro: 'Fotografie reală din cadrul Clinicii Stomatologice Opran.',
  en: 'Actual photograph from Opran Dental Clinic, Bucharest.',
  fr: 'Photographie réelle de la Clinique Dentaire Opran à Bucarest.',
}

export const TECHNOLOGIES: TechnologyItem[] = [
  {
    slug: 'scanare-intraorala-3d',
    procurementStatus: 'operational',
    imageSrc: '/images/technologies/scanare-intraorala.webp',
    isIllustrativeImage: true,
    relatedSpecialtySlugs: ['protetica-dentara', 'implantologie', 'estetica-dentara', 'ortodontie'],
    title: {
      ro: 'Scanare intraorală 3D (amprentare optică digitală)',
      en: '3D Intraoral Scanning (Digital Optical Impressions)',
      fr: 'Scanner intra-oral 3D (empreinte optique numérique)',
    },
    shortLabel: {
      ro: 'Scanare intraorală 3D',
      en: '3D Intraoral Scanning',
      fr: 'Scan intra-oral 3D',
    },
    summary: {
      ro: 'Scanare intraorală 3D realizată direct în clinică și transmisă instant către laboratorul propriu, fără disconfortul materialelor clasice.',
      en: 'In-clinic 3D intraoral scanning sent directly to our dental laboratory, replacing conventional impression trays with high-precision digital models.',
      fr: 'Scan intra-oral 3D réalisé directement en clinique et transmis au laboratoire intégré, sans inconfort des pâtes traditionnelles.',
    },
    whatItIs: {
      ro: 'Scanarea intraorală 3D realizată în clinică înlocuiește amprentele tradiționale cu pastă printr-un senzor optic compact care captează mii de imagini pe secundă, construind un model digital tridimensional transmis direct către laboratorul nostru dentar. Dotarea clinicii este extinsă prin proiectul european cu două unități suplimentare de scanare (un scaner fără fir și unul cu fir).',
      en: 'In-clinic 3D intraoral scanning replaces conventional impression trays with a compact optical sensor that captures a detailed 3D digital model sent straight to our dental lab. Our modernization project adds two additional intraoral scanning units (one wireless and one wired) for flexible chairside use.',
      fr: 'Le scan intra-oral 3D réalisé en clinique remplace les pâtes d’empreinte classiques par un capteur optique créant un modèle numérique transmis directement à notre laboratoire. Le projet de modernisation ajoute deux scanners intra-oraux supplémentaires (un modèle sans fil et un filaire).',
    },
    patientBenefits: {
      ro: [
        'Elimină senzația de disconfort sau reflexul de vomă asociat amprentelor clasice;',
        'Vizualizare imediată pe ecran a situației dentare și comunicare clară a planului de tratament;',
        'Transmitere digitală rapidă către laboratorul dentar propriu, optimizând timpul pacienților internaționali.',
      ],
      en: [
        'Eliminates gagging and discomfort associated with conventional impression paste;',
        'Instant chairside 3D visualization to help you clearly understand your treatment plan;',
        'Direct digital transfer to our dental laboratory, reducing turnaround time for international patients.',
      ],
      fr: [
        'Supprime l’inconfort et le réflexe nauséeux des empreintes traditionnelles ;',
        'Visualisation 3D immédiate à l’écran pour comprendre clairement votre plan de traitement ;',
        'Transmission numérique directe vers notre laboratoire intégré, optimisant les délais de séjour.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Coroane din zirconiu și ceramică, punți și lucrări pe implanturi;',
        'Fațete ceramice și planificarea estetică a zâmbetului;',
        'Planificarea tratamentelor ortodontice cu alignere transparente.',
      ],
      en: [
        'Zirconia and all-ceramic crowns, bridges, and implant restorations;',
        'Ceramic veneers and aesthetic smile design;',
        'Orthodontic treatment planning with clear aligners.',
      ],
      fr: [
        'Couronnes en zircone ou céramique et prothèses sur implants ;',
        'Facettes céramiques et planification esthétique ;',
        'Planification orthodontique pour aligneurs transparents.',
      ],
    },
    procurementNote: {
      ro: 'Scanarea intraorală este activă în clinică și transmisă direct la laborator; două scanere suplimentare sunt în curs de achiziție prin proiectul MySMIS 339392.',
      en: 'In-clinic intraoral scanning is active and transmitted directly to our lab; two additional scanner units are under procurement via EU project MySMIS 339392.',
      fr: 'Le scan intra-oral est actif en clinique avec envoi direct au laboratoire ; deux unités supplémentaires sont en cours d’acquisition via le projet UE MySMIS 339392.',
    },
  },
  {
    slug: 'microscop-dentar-endodontie',
    procurementStatus: 'mixed',
    imageSrc: '/images/videos/endodontie-microscop-step2.png',
    isIllustrativeImage: true,
    relatedSpecialtySlugs: ['endodontie', 'protetica-dentara'],
    activeEquipment: {
      ro: 'Motor endodontic & sistem gutapercă la cald',
      en: 'Endodontic motor & warm gutta-percha system',
      fr: 'Moteur endodontique & gutta-percha à chaud',
    },
    projectEquipment: {
      ro: 'Microscop dentar & echipamente endo suplimentare (MySMIS 339392)',
      en: 'Dental microscope & additional endo units (MySMIS 339392)',
      fr: 'Microscope dentaire & unités endo supplémentaires (MySMIS 339392)',
    },
    title: {
      ro: 'Endodonție de precizie: motor endodontic, gutapercă la cald și microscop dentar',
      en: 'Precision Endodontics: Endodontic Motor, Warm Gutta-Percha & Dental Microscope',
      fr: 'Endodontie de précision : moteur endodontique, gutta-percha à chaud et microscope',
    },
    shortLabel: {
      ro: 'Motor endo & gutapercă la cald',
      en: 'Endo Motor & Warm Gutta-Percha',
      fr: 'Moteur endo & gutta-percha à chaud',
    },
    summary: {
      ro: 'Motor endodontic și sistem de injectare a gutapercii la cald active în clinică pentru sigilarea tridimensională a canalelor, completate prin proiect cu microscop dentar.',
      en: 'Active in-clinic endodontic motor and warm gutta-percha injection system for 3D root canal sealing, soon expanded with an operating dental microscope via the EU project.',
      fr: 'Moteur endodontique et système d’injection de gutta-percha à chaud actifs en clinique pour l’obturation 3D, complétés prochainement par un microscope via le projet UE.',
    },
    whatItIs: {
      ro: 'Clinica dispune de motor endodontic și sistem de injectare a gutapercii la cald pentru prepararea precisă și sigilarea tridimensională etanșă a canalelor radiculare. Prin proiectul de modernizare europeană, dotarea este completată cu microscop dentar cu iluminare coaxială fără umbre și echipamente endodontice suplimentare.',
      en: 'Our clinic utilizes a dedicated endodontic motor and warm gutta-percha injection system for precise shaping and dense 3D root canal sealing. Through our EU modernization project, this workflow is being expanded with an operating dental microscope and additional endodontic units.',
      fr: 'La clinique dispose d’un moteur endodontique et d’un système d’injection de gutta-percha à chaud assurant la mise en forme précise et l’obturation 3D étanche des canaux. Le projet UE complète cet équipement par un microscope opératoire dentaire.',
    },
    patientBenefits: {
      ro: [
        'Identificarea canalelor suplimentare, a calcifierilor sau a microfisurilor greu vizibile cu ochiul liber;',
        'Tratament conservator care urmărește salvarea dintelui natural pe termen lung;',
        'Sigilare tridimensională etanșă a sistemului canalar cu gutapercă.',
      ],
      en: [
        'Detection of accessory canals, calcifications, or micro-fractures invisible to the naked eye;',
        'Conservative approach aimed at preserving your natural tooth long term;',
        'Dense 3D root canal sealing with warm gutta-percha.',
      ],
      fr: [
        'Repérage des canaux accessoires, calcifications ou microfissures invisibles à l’œil nu ;',
        'Approche conservatrice visant à préserver la dent naturelle sur le long terme ;',
        'Obturation tridimensionnelle étanche à la gutta-percha.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Tratamente endodontice primare la molari și premolari;',
        'Retratamente endodontice complexe;',
        'Pregătirea corectă a dinților înainte de aplicarea coroanelor protetice.',
      ],
      en: [
        'Primary root canal treatments on molars and premolars;',
        'Complex endodontic retreatments;',
        'Reliable tooth foundation prior to prosthetic crowns.',
      ],
      fr: [
        'Traitements endodontiques primaires sur molaires et prémolaires ;',
        'Retraitements endodontiques complexes ;',
        'Préparation fiable des dents avant pose de couronnes prothétiques.',
      ],
    },
    procurementNote: {
      ro: 'Motorul endodontic și sistemul de injectare a gutapercii la cald sunt active în clinică; microscopul dentar și unitățile suplimentare sunt în curs de achiziție prin proiectul MySMIS 339392.',
      en: 'Endodontic motor and warm gutta-percha injection system are active in the clinic; the dental microscope and additional units are under procurement via EU project MySMIS 339392.',
      fr: 'Le moteur endodontique et le système d’injection de gutta-percha à chaud sont actifs en clinique ; le microscope dentaire est en cours d’acquisition via le projet UE MySMIS 339392.',
    },
  },
  {
    slug: 'piezochirurgie',
    procurementStatus: 'operational',
    imageSrc: '/images/technologies/piezochirurgie.webp',
    isIllustrativeImage: true,
    relatedSpecialtySlugs: ['chirurgie-orala', 'implantologie'],
    title: {
      ro: 'Piezochirurgie ultrasonică (Piezotom)',
      en: 'Ultrasonic Piezosurgery (Piezotome)',
      fr: 'Piézochirurgie ultrasonique (Piézotome)',
    },
    shortLabel: {
      ro: 'Piezotom / Piezochirurgie',
      en: 'Piezotome / Piezosurgery',
      fr: 'Piézotome / Piézochirurgie',
    },
    summary: {
      ro: 'Intervenții osoase de înaltă precizie cu micro-vibrații ultrasonice, concepute pentru a proteja țesuturile moi din vecinătate.',
      en: 'High-precision ultrasonic bone surgery engineered to preserve adjacent delicate soft tissues.',
      fr: 'Chirurgie osseuse de haute précision par micro-vibrations ultrasonores préservant les tissus mous voisins.',
    },
    whatItIs: {
      ro: 'Piezochirurgia utilizează micro-vibrații ultrasonice controlate care acționează selectiv asupra țesutului osos mineralizat, reducând riscul de lezare a membranelor, vaselor de sânge și nervilor din apropiere. Este un instrument valoros în chirurgia orală și preimplantară.',
      en: 'Piezosurgery uses controlled ultrasonic micro-vibrations that cut mineralized bone selectively while sparing adjacent delicate soft tissues, membranes, nerves, and blood vessels during oral and pre-implant surgery.',
      fr: 'La piézochirurgie emploie des micro-vibrations ultrasonores sélectives pour le tissu osseux minéralisé, protégeant les membranes sinusiennes, vaisseaux et nerfs lors des interventions pré-implantaires.',
    },
    patientBenefits: {
      ro: [
        'Precizie crescută în intervențiile osoase din zone anatomice sensibile;',
        'Traumă chirurgicală redusă și vindecare postoperatorie mai confortabilă;',
        'Vizibilitate operatorie mai bună datorită irigării sterile integrate.',
      ],
      en: [
        'Enhanced precision in anatomically sensitive bone areas;',
        'Reduced surgical trauma supporting smoother post-operative recovery;',
        'Clear surgical field assisted by sterile integrated irrigation.',
      ],
      fr: [
        'Précision accrue dans les zones osseuses anatomiquement sensibles ;',
        'Traumatisme chirurgical limité favorisant une récupération plus confortable ;',
        'Champ opératoire net grâce à l’irrigation stérile intégrée.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Elevarea membranei sinusale (sinus lift) înainte de implanturi;',
        'Extracții chirurgicale atraumatice și pregătirea crestei osoase;',
        'Intervenții de adiție osoasă și chirurgie preimplantară.',
      ],
      en: [
        'Sinus lift membrane elevation prior to implant placement;',
        'Atraumatic surgical extractions and ridge preparation;',
        'Bone grafting and pre-implant oral surgery.',
      ],
      fr: [
        'Élévation sinusienne (sinus lift) pré-implantaire ;',
        'Extractions chirurgicales atraumatiques et aménagement osseux ;',
        'Greffes osseuses et chirurgie pré-implantaire.',
      ],
    },
    procurementNote: {
      ro: 'Piezotomul este activ în clinică; un aparat suplimentar de piezochirurgie este inclus în modernizarea prin proiectul MySMIS 339392.',
      en: 'A piezotome unit is active in the clinic; an additional piezosurgery unit is under procurement via EU project MySMIS 339392.',
      fr: 'Un piézotome est actif en clinique ; une unité supplémentaire est en cours d’acquisition via le projet UE MySMIS 339392.',
    },
  },
  {
    slug: 'laser-dentar-tesuturi-moi',
    procurementStatus: 'in_procurement',
    imageSrc: '/images/videos/laser-parodontal-step2.png',
    isIllustrativeImage: true,
    relatedSpecialtySlugs: ['parodontologie', 'estetica-dentara', 'chirurgie-orala'],
    title: {
      ro: 'Laser dentar pentru țesuturi moi',
      en: 'Soft-Tissue Dental Laser',
      fr: 'Laser dentaire pour tissus mous',
    },
    shortLabel: {
      ro: 'Laser dentar (țesuturi moi)',
      en: 'Soft-Tissue Laser',
      fr: 'Laser tissus mous',
    },
    summary: {
      ro: 'Tehnologie laser dedicată procedurilor la nivelul țesuturilor moi (gingie, mucoasă), utilizată conform indicației clinice în parodontologie și mică chirurgie.',
      en: 'Dedicated soft-tissue laser technology supporting periodontal decontamination and gentle gingival contouring when clinically indicated.',
      fr: 'Technologie laser dédiée aux tissus mous (gencive, muqueuse), utilisée selon l’indication clinique en parodontologie et chirurgie mineure.',
    },
    whatItIs: {
      ro: 'Laserul dentar pentru țesuturi moi emite o energie luminoasă focalizată prin fibră optică fină, utilizată exclusiv pentru proceduri la nivelul gingiei și mucoasei orale. Se aplică doar în situațiile în care medicul stabilește o indicație medicală clară.',
      en: 'A soft-tissue dental laser delivers focused light energy through a fine optical fiber for gingival and mucosal procedures. It is applied strictly where clinically indicated as part of an individualized treatment plan.',
      fr: 'Le laser dentaire pour tissus mous délivre une énergie lumineuse ciblée via une fibre optique fine pour des actes sur la gencive et la muqueuse, uniquement lorsque l’indication clinique est posée.',
    },
    patientBenefits: {
      ro: [
        'Sângerare redusă și confort sporit în intervențiile asupra țesuturilor moi;',
        'Sprijin în decontaminarea pungilor parodontale alături de igienizarea mecanică;',
        'Recuperare gingivală blândă în procedurile de remodelare gingivală.',
      ],
      en: [
        'Minimal bleeding and greater comfort during soft-tissue procedures;',
        'Supports periodontal pocket decontamination alongside mechanical scaling;',
        'Gentle gingival recovery following soft-tissue contouring.',
      ],
      fr: [
        'Saignement réduit et confort amélioré lors des actes sur les tissus mous ;',
        'Aide à la décontamination des poches parodontales en complément du surfaçage ;',
        'Cicatrisation gingivale douce lors de l’harmonisation des contours gingivaux.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Terapie parodontală asistată de laser pentru țesuturi moi;',
        'Frenectomii și mici remodelări ale conturului gingival;',
        'Descoperirea minim invazivă a implanturilor în etapa protetică.',
      ],
      en: [
        'Soft-tissue laser-assisted periodontal therapy;',
        'Frenectomies and minor gingival margin contouring;',
        'Gentle second-stage implant exposure.',
      ],
      fr: [
        'Thérapie parodontale assistée par laser pour tissus mous ;',
        'Frénectomies et remodelage gingival mineur ;',
        'Dégagement doux des implants avant la phase prothétique.',
      ],
    },
    procurementNote: {
      ro: 'Laserul dentar pentru țesuturi moi este în curs de achiziție prin proiectul MySMIS 339392.',
      en: 'Soft-tissue dental laser under procurement via EU project MySMIS 339392.',
      fr: 'Laser dentaire pour tissus mous en cours d’acquisition via le projet UE MySMIS 339392.',
    },
  },
  {
    slug: 'diagnostic-digital',
    procurementStatus: 'mixed',
    imageSrc: '/images/clinic/gallery/radiologie-1.jpg',
    isIllustrativeImage: false,
    relatedSpecialtySlugs: ['implantologie', 'endodontie', 'chirurgie-orala', 'ortodontie'],
    activeEquipment: {
      ro: 'Radiologie digitală în clinică',
      en: 'In-clinic digital radiology',
      fr: 'Radiologie numérique en clinique',
    },
    projectEquipment: {
      ro: 'Imagistică intraorală cu senzori & cameră intraorală cu monitor (MySMIS 339392)',
      en: 'Intraoral imaging sensors & chairside camera with monitor (MySMIS 339392)',
      fr: 'Capteurs d’imagerie intra-orale & caméra avec écran (MySMIS 339392)',
    },
    title: {
      ro: 'Diagnostic digital: radiologie, imagistică intraorală și cameră cu monitor',
      en: 'Digital Diagnostics: Radiology, Intraoral Imaging & Chairside Camera',
      fr: 'Diagnostic numérique : radiologie, imagerie intra-orale et caméra',
    },
    shortLabel: {
      ro: 'Diagnostic digital & radiologie',
      en: 'Digital Diagnostics',
      fr: 'Diagnostic numérique',
    },
    summary: {
      ro: 'Radiologie digitală integrată în clinică, completată prin proiect de sisteme moderne de imagistică intraorală cu senzori și cameră intraorală cu monitor.',
      en: 'In-clinic digital radiology integrated on-site, complemented via the EU project by new intraoral imaging sensors and a chairside intraoral camera.',
      fr: 'Radiologie numérique intégrée sur place, complétée par le projet UE avec capteurs d’imagerie intra-orale et caméra avec écran.',
    },
    whatItIs: {
      ro: 'Unul dintre avantajele majore ale Clinicii Stomatologice Opran este integrarea departamentului de radiologie în aceeași locație cu cabinetele de tratament. Pacientul nu pierde timp cu deplasări între centre diferite. Prin proiectul de modernizare, dotarea existentă de radiologie este completată cu aparat de imagistică intraorală cu senzori digitali și cameră intraorală cu monitor pentru comunicare vizuală directă.',
      en: 'A core advantage of Opran Dental Clinic is having digital radiology inside the same facility as the treatment suites—saving time for both local and international patients. Through our EU project, existing radiology is being expanded with new digital intraoral imaging sensors and a monitor-equipped intraoral camera.',
      fr: 'L’un des atouts majeurs de la Clinique Dentaire Opran est l’intégration du pôle radiologie au sein même de la clinique, évitant tout déplacement externe. Le projet de modernisation complète cet équipement par un système d’imagerie intra-orale numérique et une caméra intra-orale avec moniteur.',
    },
    patientBenefits: {
      ro: [
        'Diagnostic rapid și tratament coordonat în aceeași locație (conceptul 3 în 1);',
        'Imagini digitale instantanee cu doză optimizată de expunere;',
        'Înțelegere vizuală clară a diagnosticului direct pe monitor alături de medic.',
      ],
      en: [
        'Same-visit diagnostics and coordinated treatment planning under one roof;',
        'Instant digital radiographs with optimized low radiation dose;',
        'Clear visual explanation on screen during your consultation.',
      ],
      fr: [
        'Diagnostic rapide et plan de traitement coordonné sur un même site (concept 3-en-1) ;',
        'Clichés numériques instantanés à dose d’exposition maîtrisée ;',
        'Explication visuelle claire sur écran directement au fauteuil.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Evaluare preimplantară, ortodontică și parodontală;',
        'Controlul endodontic al lungimii și sigilării canalelor;',
        'Documentarea vizuală a cariilor, fisurilor și restaurărilor vechi.',
      ],
      en: [
        'Pre-implant, orthodontic, and periodontal bone evaluation;',
        'Endodontic working-length and obturation checks;',
        'Visual documentation of cavities, micro-fractures, and existing fillings.',
      ],
      fr: [
        'Bilan pré-implantaire, orthodontique et parodontal ;',
        'Contrôle endodontique de la longueur et de l’obturation des canaux ;',
        'Documentation visuelle des caries, fêlures et anciennes restaurations.',
      ],
    },
    procurementNote: {
      ro: 'Radiologia clinicii este activă; aparatul de imagistică intraorală cu senzori și camera intraorală cu monitor sunt în curs de achiziție prin proiectul MySMIS 339392.',
      en: 'Clinic radiology is active; additional intraoral sensor imaging and monitor camera units are under procurement via MySMIS 339392.',
      fr: 'La radiologie de la clinique est active ; le capteur d’imagerie intra-orale et la caméra avec écran sont en cours d’acquisition via MySMIS 339392.',
    },
  },
  {
    slug: 'profilaxie-profesionala',
    procurementStatus: 'operational',
    imageSrc: '/images/clinic/gallery/servicii-1.jpg',
    isIllustrativeImage: false,
    relatedSpecialtySlugs: ['profilaxie', 'pedodontie', 'parodontologie'],
    title: {
      ro: 'Profilaxie profesională: ultrasunete și Airflow (jet de pulbere pentru pete)',
      en: 'Professional Prophylaxis: Ultrasonic Scaling & Airflow Powder-Jet',
      fr: 'Prophylaxie professionnelle : ultrasons et Airflow (jet de poudre)',
    },
    shortLabel: {
      ro: 'Airflow & profilaxie',
      en: 'Airflow & Prophylaxis',
      fr: 'Airflow & prophylaxie',
    },
    summary: {
      ro: 'Igienizare cu ultrasunete și sistem Airflow (aparatul cu pulbere fină pentru îndepărtarea petelor și biofilmului), active în clinică pentru o curățare blândă și eficientă.',
      en: 'Active in-clinic ultrasonic scaling and Airflow powder-jet system for gentle removal of tartar, bacterial biofilm, and surface stains.',
      fr: 'Détartrage ultrasonore et aéropolisseur Airflow (jet de poudre anti-taches) actifs en clinique pour un nettoyage doux et complet.',
    },
    whatItIs: {
      ro: 'Igienizarea profesională periodică în cadrul profilaxiei combină detartrajul cu ultrasunete pentru îndepărtarea depozitelor mineralizate cu sistemul Airflow — aparatul cu jet fin de pulbere și apă pentru eliminarea blândă a petelor (cafea, ceai, tutun) și a biofilmului bacterian, urmată de periaj profesional și instruire personalizată.',
      en: 'Periodic professional dental hygiene pairs gentle ultrasonic scaling to clear tartar with our Airflow powder-jet system to lift bacterial biofilm and surface stains safely around natural teeth, veneers, and implants.',
      fr: 'L’hygiène professionnelle régulière associe détartrage ultrasonore et système Airflow à jet de poudre fine pour éliminer en douceur le biofilm bactérien et les colorations superficielles autour des dents naturelles, facettes et implants.',
    },
    patientBenefits: {
      ro: [
        'Curățare eficientă în zonele greu accesibile periajului zilnic;',
        'Protejarea gingiilor, a lucrărilor ceramice și a implanturilor dentare;',
        'Prevenirea cariilor și a inflamației gingivale prin controale regulate.',
      ],
      en: [
        'Thorough cleaning of interdental and subgingival areas missed by brushing;',
        'Safe maintenance around veneers, ceramic crowns, and dental implants;',
        'Prevents caries and gum inflammation through structured recall visits.',
      ],
      fr: [
        'Nettoyage complet des zones difficiles d’accès au brossage quotidien ;',
        'Entretien sûr autour des facettes, couronnes et implants dentaires ;',
        'Prévention des caries et des gingivites grâce au suivi régulier.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Igienizare periodică la 6 luni pentru adulți și adolescenți;',
        'Pregătirea dinților înainte de albire sau tratamente estetice;',
        'Întreținere parodontală și mentenanța implanturilor dentare.',
      ],
      en: [
        'Routine 6-month hygiene maintenance for adults and teens;',
        'Pre-whitening and pre-restorative tooth surface preparation;',
        'Periodontal and dental implant maintenance.',
      ],
      fr: [
        'Prophylaxie semestrielle pour adultes et adolescents ;',
        'Préparation avant éclaircissement ou soins esthétiques ;',
        'Maintenance parodontale et suivi des implants dentaires.',
      ],
    },
    procurementNote: {
      ro: 'Sistemul Airflow și igienizarea ultrasonică sunt active în clinică; dotări suplimentare de profilaxie sunt în curs de achiziție prin proiectul MySMIS 339392.',
      en: 'Airflow and ultrasonic hygiene systems are active in the clinic; upgraded powder-jet units under MySMIS 339392 are in procurement.',
      fr: 'L’Airflow et le détartrage ultrasonore sont actifs en clinique ; des équipements complémentaires sont en cours d’acquisition via MySMIS 339392.',
    },
  },
  {
    slug: 'lupe-magnificare-unituri-dentare',
    procurementStatus: 'in_procurement',
    imageSrc: '/images/clinic/gallery/cabinet-1.jpg',
    isIllustrativeImage: false,
    relatedSpecialtySlugs: ['estetica-dentara', 'protetica-dentara', 'implantologie'],
    title: {
      ro: 'Lupe de magnificare și unituri dentare moderne',
      en: 'Magnification Loupes & Modern Dental Units',
      fr: 'Loupes de grossissement et fauteuils dentaires modernes',
    },
    shortLabel: {
      ro: 'Lupe & unituri dentare',
      en: 'Loupes & Dental Units',
      fr: 'Loupes & fauteuils',
    },
    summary: {
      ro: 'Modernizarea celor 3 cabinete ale clinicii cu două unituri dentare noi, sisteme LED eficiente energetic și lupe medicale de magnificare pentru precizie clinică.',
      en: 'Modernization of our 3 active treatment suites with two new ergonomic dental units, energy-efficient LED lighting, and clinical magnification loupes.',
      fr: 'Modernisation de nos 3 salles de soins avec deux nouveaux fauteuils dentaires ergonomiques, éclairage LED et loupes de grossissement.',
    },
    whatItIs: {
      ro: 'Clinica dispune de 3 cabinete stomatologice funcționale. Proiectul de modernizare prevede înlocuirea și completarea dotărilor cu două unituri dentare ergonomice de nouă generație, compresor, sisteme de aspirație, fiziodispenser, lămpi de fotopolimerizare, iluminat LED eficient energetic și lupe de magnificare pentru medicul curant.',
      en: 'Opran Dental Clinic operates 3 active treatment suites. Our modernization project adds two new ergonomic dental units, dental compressor, suction systems, implant physiodispenser, curing lights, energy-efficient LED room lighting, and optical magnification loupes.',
      fr: 'La clinique dispose de 3 salles de soins actives. Le projet de modernisation prévoit l’intégration de deux nouveaux fauteuils dentaires ergonomiques, systèmes d’aspiration, physiodispenser, éclairage LED basse consommation et loupes optiques.',
    },
    patientBenefits: {
      ro: [
        'Confort ergonomic sporit pe durata ședințelor de tratament;',
        'Precizie îmbunătățită în prepararea fină a dinților pentru fațete și coroane;',
        'Reducerea consumului de energie și funcționare clinică silențioasă.',
      ],
      en: [
        'Enhanced patient seating comfort during longer aesthetic or implant appointments;',
        'Greater visual precision during fine restorative and veneer preparation;',
        'Quiet operation with energy-efficient clinical lighting.',
      ],
      fr: [
        'Confort ergonomique accru lors des séances de soins prolongées ;',
        'Précision visuelle renforcée lors des préparations prothétiques et esthétiques ;',
        'Fonctionnement silencieux et éclairage clinique basse consommation.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Preparări minim invazive pentru fațete ceramice și coroane;',
        'Obturații estetice stratificate;',
        'Chirurgie implantară asistată de fiziodispenser.',
      ],
      en: [
        'Minimally invasive preparations for ceramic veneers and crowns;',
        'Layered aesthetic composite restorations;',
        'Physiodispenser-controlled implant placement.',
      ],
      fr: [
        'Préparations mini-invasives pour facettes et couronnes céramiques ;',
        'Restaurations esthétiques stratifiées en composite ;',
        'Chirurgie implantaire assistée par physiodispenser.',
      ],
    },
    procurementNote: {
      ro: 'Două unituri dentare noi, lupele de magnificare și echipamentele conexe sunt în curs de achiziție prin proiectul MySMIS 339392 (fotografia prezintă unul dintre cabinetele actuale ale clinicii).',
      en: 'Two new dental units, magnification loupes, and auxiliary systems are under procurement via MySMIS 339392 (photograph shows an existing treatment suite).',
      fr: 'Deux nouveaux fauteuils, les loupes et les équipements annexes sont en cours d’acquisition via MySMIS 339392 (la photo montre une salle de soins actuelle).',
    },
  },
  {
    slug: 'laborator-dentar-propriu',
    procurementStatus: 'operational',
    imageSrc: '/images/technologies/laborator-dentar.webp',
    isIllustrativeImage: true,
    relatedSpecialtySlugs: ['protetica-dentara', 'estetica-dentara', 'reabilitare-all-on-4'],
    title: {
      ro: 'Laborator de tehnică dentară propriu',
      en: 'In-House Dental Laboratory',
      fr: 'Laboratoire de prothèse dentaire intégré',
    },
    shortLabel: {
      ro: 'Laborator dentar propriu',
      en: 'In-House Dental Lab',
      fr: 'Laboratoire intégré',
    },
    summary: {
      ro: 'Colaborare directă în aceeași clădire între medic și tehnicianul dentar pentru ajustări cromatice și morfologice rapide și precise.',
      en: 'Direct same-building collaboration between dentist and master dental technician for precise shade matching and faster turnarounds.',
      fr: 'Collaboration directe sur place entre le praticien et le prothésiste dentaire pour des ajustements chromatiques et morphologiques rapides.',
    },
    whatItIs: {
      ro: 'Laboratorul propriu de tehnică dentară face parte din conceptul integrat al Clinicii Stomatologice Opran încă de la înființare. Comunicarea nemijlocită între medic, tehnician și pacient, susținută de scanarea intraorală digitală trimisă direct la laborator, permite verificarea culorii, translucidității și adaptării ocluzale fără întârzierile transmiterii către laboratoare externe.',
      en: 'Our in-house dental laboratory is a core pillar of Opran Dental Clinic’s 3-in-1 concept. Direct chairside communication between clinician, dental technician, and patient—paired with in-clinic 3D digital scanning sent straight to the lab—allows real-time shade verification without external courier delays.',
      fr: 'Le laboratoire dentaire intégré fait partie de l’identité de la Clinique Dentaire Opran depuis sa création. La présence du prothésiste sur place, reliée au scan intra-oral numérique, facilite le choix de teinte en direct et les ajustements précis sans délais d’envoi externe.',
    },
    patientBenefits: {
      ro: [
        'Adaptare estetică și cromatică personalizată chiar în prezența pacientului;',
        'Timp de execuție optimizat — esențial pentru pacienții din diaspora sau din Franța;',
        'Control riguros al calității fiecărei coroane, fațete sau lucrări pe implanturi.',
      ],
      en: [
        'Custom shade and morphology verification with the technician present when needed;',
        'Shorter turnaround times — crucial for international patients visiting Bucharest;',
        'Consistent quality control across every crown, veneer, and implant bridge.',
      ],
      fr: [
        'Validation personnalisée de la teinte et de la morphologie en direct avec le prothésiste ;',
        'Délais de réalisation optimisés — un atout décisif pour les patients venant de France ;',
        'Contrôle qualité continu sur chaque couronne, facette ou bridge sur implants.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Fațete ceramice și coroane estetice frontale;',
        'Coroane din zirconiu și ceramică integrală;',
        'Lucrări protetice complexe pe implanturi și reabilitări All-on-4 / All-on-6.',
      ],
      en: [
        'Anterior ceramic veneers and aesthetic crowns;',
        'Full-contour zirconia and all-ceramic restorations;',
        'Implant-supported bridges and All-on-4 / All-on-6 prosthetics.',
      ],
      fr: [
        'Facettes céramiques et couronnes antérieures haute esthétique ;',
        'Couronnes tout-zircone et tout-céramique ;',
        'Bridges sur implants et réhabilitations All-on-4 / All-on-6.',
      ],
    },
  },
  {
    slug: 'sterilizare',
    procurementStatus: 'mixed',
    imageSrc: '/images/clinic/gallery/calitate-1.jpg',
    isIllustrativeImage: false,
    relatedSpecialtySlugs: ['chirurgie-orala', 'implantologie', 'endodontie', 'profilaxie', 'pedodontie'],
    activeEquipment: {
      ro: 'Protocol activ de sterilizare & autoclav existent',
      en: 'Active sterilization workflow & existing autoclave',
      fr: 'Protocole actif de stérilisation & autoclave existant',
    },
    projectEquipment: {
      ro: 'Autoclav nou & baie cu ultrasunete (MySMIS 339392)',
      en: 'New autoclave & ultrasonic bath (MySMIS 339392)',
      fr: 'Nouvel autoclave & bain ultrasonore (MySMIS 339392)',
    },
    title: {
      ro: 'Sterilizare: autoclav, baie cu ultrasunete și sigilarea instrumentarului',
      en: 'Sterilization: Autoclave, Ultrasonic Bath & Instrument Sealing',
      fr: 'Stérilisation : autoclave, bain ultrasonore et mise sous sachet scellé',
    },
    shortLabel: {
      ro: 'Sterilizare & control infecții',
      en: 'Sterilization & Safety',
      fr: 'Stérilisation & hygiène',
    },
    summary: {
      ro: 'Protocoale stricte de decontaminare, curățare ultrasonică, sigilare individuală și sterilizare la autoclav cu trasabilitate pentru siguranța fiecărui pacient.',
      en: 'Strict decontamination, ultrasonic cleaning, individual pouch sealing, and autoclave sterilization protocols with batch traceability.',
      fr: 'Protocoles rigoureux de décontamination, nettoyage ultrasonore, mise sous sachet scellé individuel et stérilisation en autoclave.',
    },
    whatItIs: {
      ro: 'Siguranța actului medical începe cu un circuit riguros de sterilizare: pre-decontaminare enzimatică, curățare în baie cu ultrasunete, uscare, ambalare în pungi sigilate individual cu indicatori chimici și sterilizare la autoclav, completată prin modernizarea echipamentelor din proiect.',
      en: 'Clinical safety relies on a disciplined sterilization workflow: enzymatic pre-soak, ultrasonic bath cleaning, drying, individual sealed pouches with chemical indicators, and vacuum autoclave cycles—further reinforced through new sterilization equipment in our EU modernization project.',
      fr: 'La sécurité des soins repose sur une chaîne de stérilisation stricte : pré-désinfection enzymatique, bain ultrasonore, séchage, mise sous sachet scellé avec témoin chimique et cycle d’autoclave, renforcée par les équipements du projet UE.',
    },
    patientBenefits: {
      ro: [
        'Instrumentar steril, sigilat individual și deschis exclusiv în fața pacientului;',
        'Trasabilitatea ciclurilor de sterilizare conform normelor sanitare în vigoare;',
        'Standardizare aliniată cu sistemul de management al calității ISO 9001.',
      ],
      en: [
        'Individually sealed sterile instruments opened strictly chairside in front of you;',
        'Full cycle traceability compliant with Romanian and European hygiene regulations;',
        'Aligned with our clinic’s ISO 9001 quality management standards.',
      ],
      fr: [
        'Instruments stériles en sachets scellés ouverts devant chaque patient ;',
        'Traçabilité complète des cycles conforme aux normes sanitaires européennes ;',
        'Démarche qualité alignée avec la certification ISO 9001.',
      ],
    },
    clinicalApplications: {
      ro: [
        'Toate intervențiile chirurgicale și de implantologie;',
        'Instrumentar endodontic și parodontal de înaltă precizie;',
        'Consultații curente, profilaxie și tratamente pentru copii.',
      ],
      en: [
        'All oral surgery and implantology procedures;',
        'Precision endodontic and periodontal instruments;',
        'Routine checkups, hygiene care, and pediatric dentistry.',
      ],
      fr: [
        'Tous les actes de chirurgie orale et d’implantologie ;',
        'Instrumentation endodontique et parodontale ;',
        'Consultations courantes, prophylaxie et soins pédiatriques.',
      ],
    },
    procurementNote: {
      ro: 'Protocolul de sterilizare este permanent activ în clinică; autoclavul nou și baia cu ultrasunete prevăzute în proiectul MySMIS 339392 sunt în curs de achiziție.',
      en: 'Sterilization protocols are continuously active in-clinic; the additional autoclave and ultrasonic bath under MySMIS 339392 are in procurement.',
      fr: 'La chaîne de stérilisation est active en permanence ; le nouvel autoclave et le bain ultrasonore du projet MySMIS 339392 sont en cours d’acquisition.',
    },
  },
]

export function getTechnologyBySlug(slug: string): TechnologyItem | undefined {
  return TECHNOLOGIES.find((t) => t.slug === slug)
}
