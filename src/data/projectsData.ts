import { Project } from '../types';

export const FLAGSHIP_PROJECTS: Project[] = [
  {
    id: 'safevision-cctv',
    title: 'SafeVision AI & CCTV Control',
    subtitle: 'Système Centralisé de Vidéosurveillance & Contrôle d\'Accès Biométrique',
    category: 'Security & IoT',
    categoryLabel: 'Réseaux & Sécurité Electronique',
    badge: 'Projet Majeur #1',
    clientOrOrg: 'Radio Télévision RTUS & Établissements Privés',
    summary: 'Conception, câblage, configuration NVR/DVR et déploiement d\'une infrastructure de surveillance IP multi-zones avec contrôle d\'accès biométrique et alertes d\'intrusion automatiques.',
    problem: 'Absence de traçabilité des accès physiques, zones critiques non surveillées et incapacité à réagir en temps réel lors d\'incidents de sécurité sur les sites informatiques et médias.',
    solution: 'Architecture unifiée comprenant 32 caméras IP haute définition, un enregistreur NVR centralisé sous protocole SADP/iVMS-4200, des serrures biométriques pour le contrôle d\'accès, et des règles d\'alerte automatisées.',
    impactMetrics: [
      { label: 'Sûreté des Sites', value: '100%', detail: 'Traçabilité totale des entrées / sorties' },
      { label: 'Temps de Réaction', value: '< 5 sec', detail: 'Alertes instantanées en cas d\'intrusion' },
      { label: 'Uptime Caméras', value: '99.9%', detail: 'Fonctionnement continu 24h/7j avec secours' }
    ],
    techStack: ['CCTV IP Cameras', 'NVR / DVR Hikvision', 'SADP Tool', 'iVMS-4200', 'Contrôle d\'Accès Biométrique', 'Réseau IP & Subnetting', 'Câblage Structuré RJ45'],
    architectureSteps: [
      { step: '1', title: 'Audit & Planification de Zone', description: 'Étude topologique des bâtiments, identification des angles morts et dimensionnement de la bande passante réseau.' },
      { step: '2', title: 'Installation Physique & Câblage', description: 'Pose des caméras Dôme et Tube IP, câblage blindé Cat6, switches PoE et alimentation secourue UPS.' },
      { step: '3', title: 'Configuration NVR & Logiciel iVMS', description: 'Attribution des adresses IP fixes via SADP, définition des zones de détection et masquage de confidentialité.' },
      { step: '4', title: 'Intégration Contrôle d\'Accès & Alertes', description: 'Installation des lecteurs de cartes et empreintes biométriques connectés au serveur de contrôle.' }
    ],
    demoType: 'cctv',
    featuredImage: 'https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'enterprise-si-erp',
    title: 'Enterprise SI-ERP',
    subtitle: 'Système d\'Information Intégré & Gestion d\'Entreprise sur Mesure',
    category: 'Information Systems',
    categoryLabel: 'Conception SI & Base de Données',
    badge: 'Projet Majeur #2',
    clientOrOrg: 'Imprimerie J-Graphic Design & PME Partenaires',
    summary: 'Système d\'information complet conçu de A à Z (Modélisation MERISE/UML, base de données MySQL) pour automatiser la gestion des stocks de production, factures, paie du personnel et suivi des commandes.',
    problem: 'Gestion manuelle sur registre papier et fichiers Excel dispersés, provoquant des ruptures de stock fréquentes, des retards de livraison et des erreurs de facturation répétées.',
    solution: 'Conception d\'un SI centralisé basé sur une modélisation relationnelle rigoureuse en MySQL, une interface web/desktop ergonomique en PHP/HTML5, et des scripts d\'édition automatique de devis et factures.',
    impactMetrics: [
      { label: 'Gain de Productivité', value: '+45%', detail: 'Accélération du traitement des commandes' },
      { label: 'Précision du Stock', value: '100%', detail: 'Alerte automatique avant rupture de matière' },
      { label: 'Rapprochement Paie', value: '0 Erreur', detail: 'Calcul automatisé selon les heures de travail' }
    ],
    techStack: ['MySQL Workbench', 'Modélisation MERISE / UML', 'PHP 8 / HTML5 / CSS3', 'WampServer / XAMPP', 'SQL Queries & Triggers', 'Reporting Excel / PDF'],
    architectureSteps: [
      { step: '1', title: 'Analyse des Besoins & MCD/MLD', description: 'Élaboration du Modèle Conceptuel de Données (MCD) et du Modèle Logique de Données (MLD) validés par la direction.' },
      { step: '2', title: 'Normalisation Base de Données', description: 'Création de la base MySQL avec contraintes d\'intégrité référentielle, indexation et triggers de sécurité.' },
      { step: '3', title: 'Développement Modules Web', description: 'Codage des interfaces d\'administration : Gestion Produits, Clients, Fournisseurs, Commandes et Paie.' },
      { step: '4', title: 'Déploiement Local & Formations', description: 'Installation sur serveur local (WampServer), migration des données historiques et formation des équipes.' }
    ],
    demoType: 'erp',
    featuredImage: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'kobodata-analytics',
    title: 'KoboData Analytics Platform',
    subtitle: 'Plateforme de Collecte Terrain & Dashboards Décisionnels pour ONG',
    category: 'Data Analytics',
    categoryLabel: 'Data Analysis & Decision Intelligence',
    badge: 'Projet Majeur #3',
    clientOrOrg: 'ONG ASOD / CONGO & Projets Humanitaires',
    summary: 'Ingénierie de formulaires avancés sur KoboToolbox, nettoyage de données volumineuses via Power Query et création de tableaux de bord interactifs Power BI pour piloter les actions humanitaires.',
    problem: 'Collecte de données en zones enclavées ralentie par le papier, difficultés à consolider les informations de milliers de bénéficiaires et absence d\'indicateurs décisionnels visuels pour les bailleurs.',
    solution: 'Création de formulaires KoboToolbox géolocalisés et hors-ligne, automatisation du traitement des flux de données dans Power Query, et modélisation de métriques clés sur Power BI.',
    impactMetrics: [
      { label: 'Enquêtes Traitées', value: '50 000+', detail: 'Enregistrements terrain fiabilisés' },
      { label: 'Temps de Rapport', value: '-80%', detail: 'Rapports bailleurs générés en 1 clic' },
      { label: 'Fiabilité Données', value: '99.8%', detail: 'Contrôles de cohérence automatisés' }
    ],
    techStack: ['KoboToolbox Expert', 'Power BI Desktop', 'Power Query (M Language)', 'Excel Avancé / DAX', 'MySQL Integration', 'SIG / Géolocalisation GPS'],
    architectureSteps: [
      { step: '1', title: 'Conception Formulaire XLSForm', description: 'Rédaction du questionnaire structuré avec sauts logiques, contrôles de validité et géolocalisation GPS.' },
      { step: '2', title: 'Collecte Mobile Hors-Ligne', description: 'Synchronisation des téléphones enquêteurs sur le terrain avec téléversement automatique dès connexion.' },
      { step: '3', title: 'Nettoyage & Pipelines Power Query', description: 'Formatage automatique des données, suppression des doublons et calcul des métriques agrégées.' },
      { step: '4', title: 'Publication Dashboards Power BI', description: 'Conception de visuels dynamiques filtrables par province, genre, tranche d\'âge et niveau de vulnérabilité.' }
    ],
    demoType: 'analytics',
    featuredImage: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80'
  },
  {
    id: 'smartedu-mobile',
    title: 'SmartEdu Campus & Mobile Portal',
    subtitle: 'Application Mobile & Portail Web de Gestion Académique Universitaire',
    category: 'Mobile & Web',
    categoryLabel: 'Développement Web & Mobile (No-Code & Web)',
    badge: 'Projet Majeur #4',
    clientOrOrg: 'Établissements Universitaires & Étudiants',
    summary: 'Application mobile intuitive développée sur Adalo combinée à une API web PHP pour centraliser le suivi des cours, la consultation des notes, le calendrier des examens et la communication étudiants/profs.',
    problem: 'Engorgement des guichets administratifs pour l\'affichage des résultats, étudiants mal informés des retards ou changements de salles, et diffusion inefficace des supports de cours.',
    solution: 'Déploiement d\'une application mobile multi-plateforme interconnectée aux bases de données académiques avec notifications push en temps réel, téléchargement des PDF de cours et relevés de notes personnalisés.',
    impactMetrics: [
      { label: 'Étudiants Actifs', value: '2 500+', detail: 'Adhésion massive dès le premier trimestre' },
      { label: 'Affluence Guichets', value: '-75%', detail: 'Consultation autonome des documents' },
      { label: 'Note de Satisfaction', value: '4.9/5', detail: 'Avis enthousiastes des étudiants et enseignants' }
    ],
    techStack: ['Adalo No-Code Engine', 'PHP REST APIs', 'MySQL Database', 'Responsive Web Design', 'Notifications Push', 'Cloud File Storage (PDF/Docs)'],
    architectureSteps: [
      { step: '1', title: 'Design UX/UI & Prototypage', description: 'Création des maquettes de parcours étudiants, professeurs et administrateurs académiques.' },
      { step: '2', title: 'Structuration Base de Données', description: 'Organisation des collections Étudiants, Cours, Notes, Plannings et Présences.' },
      { step: '3', title: 'Connexion APIs & Notifications', description: 'Mise en place des fonctions d\'envoi de messages d\'urgence et génération dynamique des bulletins.' },
      { step: '4', title: 'Test Bêta & Déploiement', description: 'Campagne de test auprès de 100 étudiants pilotes, ajustement des performances et déploiement.' }
    ],
    demoType: 'mobile',
    featuredImage: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1200&q=80'
  }
];
