import { RecruiterRoleMatch } from '../types';

export const RECRUITER_ROLES_MATCH: RecruiterRoleMatch[] = [
  {
    id: 'si-architect',
    roleTitle: 'Ingénieur Système d\'Information & Architecte Logiciel',
    matchScore: 98,
    tagline: 'Diplômé Licence BAC+5 spécialisé en Conception de Système d\'Information (Université William Booth)',
    topCapabilities: [
      'Modélisation SI rigoureuse (MERISE / UML)',
      'Conception & Administration de bases de données MySQL complexes',
      'Analyse fonctionnelle, rédaction de CDC et cahier des charges',
      'Intégration d\'architectures logicielles évolutives pour PME & Grandes structures'
    ],
    matchedProjects: ['Enterprise SI-ERP', 'SmartEdu Campus Portal', 'KoboData Analytics Platform'],
    whyHireArgument: 'Théophile possède un diplôme de Licence (BAC+5) spécifiquement centré sur la Conception de Système d\'Information. Il ne se contente pas de coder : il modélise, structure et sécurise la donnée de bout en bout avec une vision holistique métier.',
    recommendedNextStep: 'Proposer un entretien technique sur la modélisation de système d\'information ou la gestion de projet informatique.'
  },
  {
    id: 'web-mobile-dev',
    roleTitle: 'Développeur Web & Mobile (Full-Stack / No-Code)',
    matchScore: 95,
    tagline: 'Expert en création de sites web professionnels, applications PHP/MySQL, CMS WordPress et No-Code Adalo',
    topCapabilities: [
      'Développement Web (PHP, HTML5, CSS3, JavaScript, SQL)',
      'Création d\'applications mobiles rapides avec Adalo & REST APIs',
      'Déploiement sur hébergeurs Web (LWS, InfinityFree, GitHub, CPanel)',
      'Responsive Design, UX/UI propre et intégration multimédia'
    ],
    matchedProjects: ['SmartEdu Campus & Mobile Portal', 'Enterprise SI-ERP'],
    whyHireArgument: 'Sa maîtrise à la fois du code traditionnel (PHP, MySQL, HTML5/CSS3) et des technologies No-Code modernes (Adalo, CMS) lui permet de délivrer des produits web et mobiles fonctionnels 3 fois plus vite que la moyenne.',
    recommendedNextStep: 'Planifier une démonstration en direct de ses applications web ou mobiles.'
  },
  {
    id: 'network-cctv-admin',
    roleTitle: 'Administrateur Réseau, CCTV & Sécurité Électronique',
    matchScore: 97,
    tagline: 'Expert certifié de terrain : Vidéosurveillance IP, NVR/DVR, Contrôle d\'accès et administration réseaux',
    topCapabilities: [
      'Installation et configuration complète de caméras CCTV (NVR/DVR)',
      'Maîtrise experte des suites logicielles SADP Tool & iVMS-4200',
      'Systèmes de contrôle d\'accès biométriques et badges',
      'Câblage réseau, adressage IP, switchs, routeurs et maintenance informatique'
    ],
    matchedProjects: ['SafeVision AI & CCTV Control'],
    whyHireArgument: 'Théophile possède une expérience avérée sur le terrain en installation, paramétrage et maintenance de réseaux informatiques et systèmes de vidéosurveillance CCTV pour des radios, télévisions et cybercafés.',
    recommendedNextStep: 'Valider ses disponibilités pour l\'audit ou le déploiement de votre infrastructure physique & réseau.'
  },
  {
    id: 'data-analyst-kobo',
    roleTitle: 'Data Analyst & Expert KoboToolbox / Power BI',
    matchScore: 96,
    tagline: 'Specialiste en collecte de données terrain, traitement Power Query et tableaux de bord décisionnels Power BI',
    topCapabilities: [
      'Expertise avancée sur KoboToolbox (XLSForm, formulaires complexes, GPS)',
      'Nettoyage et transformation de données massives dans Power Query & Excel',
      'Création de tableaux de bord Power BI interactifs pour ONG & Entreprises',
      'Analyse statistique, reporting bailleurs et traitement de bases MySQL'
    ],
    matchedProjects: ['KoboData Analytics Platform', 'Enterprise SI-ERP'],
    whyHireArgument: 'Ayant travaillé comme Scribe & Analyste pour l\'ONG ASOD/CONGO, Théophile transforme des milliers de données brutes collectées sur le terrain en graphiques décisionnels exploitables par les décideurs.',
    recommendedNextStep: 'Demander à voir ses modèles de rapports Power BI et questionnaires KoboToolbox.'
  },
  {
    id: 'tech-director-pm',
    roleTitle: 'Directeur Technique, Chef de Projet & Polyvalent IT',
    matchScore: 99,
    tagline: 'Leader technique avec expérience avérée en imprimerie, régie TV, graphisme, vidéo et gestion d\'équipe IT',
    topCapabilities: [
      'Direction technique d\'imprimeries (J-Graphic Design, Rehoboth Lajoie)',
      'Régie TV numérique, streaming (OBS Studio, VMix) et montage vidéo',
      'Design graphique professionnel (Adobe Photoshop, Illustrator, Premiere)',
      'Gestion de projets informatiques, formation d\'équipes et assistance technique'
    ],
    matchedProjects: ['Enterprise SI-ERP', 'SafeVision AI & CCTV Control', 'SmartEdu Campus Portal', 'KoboData Analytics Platform'],
    whyHireArgument: 'Sa polyvalence hors du commun (Informatique, Réseau, BDD, Design, Montage Vidéo, Régie TV) en fait le profil "Couteau Suisse" idéal capable de diriger un département technique et de résoudre n\'importe quel défi.',
    recommendedNextStep: 'Planifier un entretien de recrutement pour poste de responsabilité ou direction technique.'
  }
];
