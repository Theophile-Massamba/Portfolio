import { EducationItem, ExperienceItem, SkillCategory } from '../types';

export const EDUCATION_LIST: EducationItem[] = [
  {
    period: '2023 – 2024',
    degree: 'Diplôme de Licence (BAC +5)',
    institution: 'Université William Booth (Kinshasa)',
    option: 'Sciences Informatiques & IA - Option Conception de Système d\'Information',
    description: 'Specialisation approfondie en ingénierie des systèmes d\'information, modélisation de bases de données relationnelles, architecture logicielle et intégration des intelligences artificielles.'
  },
  {
    period: '2021 – 2022',
    degree: 'Diplôme de Graduat (BAC +3)',
    institution: 'Université William Booth (Kinshasa)',
    option: 'Sciences Informatiques & IA - Option Analyse et Programmation',
    description: 'Apprentissage fondamental de l\'algorithmique, la programmation orientée objet, la gestion de bases de données SQL et le développement Web/Mobile.'
  },
  {
    period: '2018 – 2019',
    degree: 'Diplôme d\'État',
    institution: 'Complexe Scolaire Diyavanga',
    option: 'Section Littéraire - Option Latin-Philosophie',
    description: 'Formation axée sur la rigueur analytique, la rédaction, la logique formelle et la communication.'
  }
];

export const EXPERIENCE_LIST: ExperienceItem[] = [
  {
    period: 'Poste Récent',
    role: 'Administrateur de Base de Données',
    company: 'Église Armée du Salut (Paroisse Matete)',
    location: 'Kinshasa',
    highlights: [
      'Conception et maintenance de la base de données des membres et cotisations',
      'Optimisation des requêtes SQL et sauvegarde sécurisée des données',
      'Génération de rapports statistiques mensuels pour les responsables'
    ],
    tags: ['MySQL', 'SQL', 'Administration BDD', 'Sécurité']
  },
  {
    period: 'Expérience Clé',
    role: 'Directeur Technique, Coordinateur & Designer',
    company: 'Imprimerie J-Graphic Design / Rehoboth Lajoie',
    location: 'Kinshasa',
    highlights: [
      'Supervision globale de la production graphique et informatique de l\'imprimerie',
      'Conception de visuels haut de gamme sur Adobe Photoshop et Illustrator',
      'Mise en place d\'un logiciel de gestion interne des commandes et stocks'
    ],
    tags: ['Direction Technique', 'Design Graphique', 'Gestion SI', 'Photoshop']
  },
  {
    period: 'Média & Audio-visuel',
    role: 'Infographe, Monteur Vidéo & Prise de Vue',
    company: 'Radio Télévision Universitaire Salutiste (RTUS)',
    location: 'Kinshasa',
    highlights: [
      'Création des habillages antenne et visuels pour les émissions de télévision',
      'Montage vidéo sur Adobe Premiere Pro et gestion de la régie numérique (OBS/VMix)',
      'Assistance à l\'installation des équipements du studio de diffusion'
    ],
    tags: ['Montage Vidéo', 'Premiere Pro', 'Régie TV', 'OBS Studio', 'Streaming']
  },
  {
    period: 'Humanitaire & Data',
    role: 'Scribe Analyste & Expert KoboToolbox',
    company: 'ONG ASOD / CONGO',
    location: 'Kinshasa',
    highlights: [
      'Conception de questionnaires d\'enquêtes terrain sur KoboToolbox',
      'Traitement et analyse de données massives sur Power BI et Excel',
      'Rédaction de documents techniques et synthèses décisionnelles pour les partenaires'
    ],
    tags: ['KoboToolbox', 'Power BI', 'Power Query', 'Analyse de Données']
  },
  {
    period: 'Réseaux & Système',
    role: 'Technicien SI, Admin Réseau & Gérant',
    company: 'Cyber JK / Cyber KOT / Établissement DODO',
    location: 'Kinshasa',
    highlights: [
      'Administration du réseau local, adressage IP et partage de ressources',
      'Maintenance préventive et curative des ordinateurs et périphériques',
      'Installation et configuration des systèmes Windows et logiciels'
    ],
    tags: ['Administration Réseau', 'Maintenance', 'Windows', 'Systèmes']
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: 'Conception SI & Base de Données',
    iconName: 'Database',
    skills: [
      { name: 'Modélisation MERISE & UML', level: 95, highlight: true },
      { name: 'MySQL & MySQL Workbench', level: 92, highlight: true },
      { name: 'Langage SQL (Requêtes, Triggers, Views)', level: 90, highlight: true },
      { name: 'Administration de Base de Données', level: 88 }
    ]
  },
  {
    title: 'Développement Web & Mobile',
    iconName: 'Code',
    skills: [
      { name: 'PHP & HTML5 / CSS3', level: 90, highlight: true },
      { name: 'Adalo (Création App Mobile No-Code)', level: 88, highlight: true },
      { name: 'WordPress & CMS Web', level: 92 },
      { name: 'Hébergement Web (LWS, InfinityFree, GitHub)', level: 85 }
    ]
  },
  {
    title: 'Réseaux, CCTV & Sécurité',
    iconName: 'ShieldCheck',
    skills: [
      { name: 'Vidéosurveillance CCTV (IP & Coaxial)', level: 95, highlight: true },
      { name: 'NVR / DVR & SADP Tool / iVMS-4200', level: 92, highlight: true },
      { name: 'Système de Contrôle d\'Accès Biométrique', level: 90, highlight: true },
      { name: 'Administration Réseaux & Subnetting IP', level: 88 }
    ]
  },
  {
    title: 'Analyse de Données & ONG',
    iconName: 'BarChart3',
    skills: [
      { name: 'KoboToolbox (Formulaires XLSForm)', level: 96, highlight: true },
      { name: 'Power BI Desktop & Dashboards', level: 90, highlight: true },
      { name: 'Power Query & Excel Avancé', level: 92, highlight: true },
      { name: 'Rédaction de documents techniques', level: 88 }
    ]
  },
  {
    title: 'Intelligence Artificielle',
    iconName: 'Sparkles',
    skills: [
      { name: 'Prompt Engineering (ChatGPT, Gemini)', level: 92, highlight: true },
      { name: 'Google AI Studio', level: 88, highlight: true },
      { name: 'Génération d\'Images & Vidéos par IA', level: 90 },
      { name: 'Outillage IA pour Développeurs', level: 88 }
    ]
  },
  {
    title: 'Design Graphique & Audio-visuel',
    iconName: 'Video',
    skills: [
      { name: 'Adobe Photoshop & Illustrator', level: 90, highlight: true },
      { name: 'Adobe Premiere Pro & CapCut', level: 88, highlight: true },
      { name: 'Régie TV & Streaming (OBS Studio, VMix)', level: 85 }
    ]
  }
];

export const OTHER_FORMATIONS = [
  'Formation en Réseaux Informatiques',
  'Formation en Création de site Web Professionnel',
  'Formation en Création des Applications Mobiles',
  'Formation sur l\'Installation et Configuration de Système VidéoSurveillance (CCTV)',
  'Formation en Contrôle d\'Accès',
  'Formation en Création d\'Applications de Gestion',
  'Formation en Régie Télévision Numérique et Streaming',
  'Formation en Bureautique (Word, Excel, Powerpoint, Access, Publisher)'
];
