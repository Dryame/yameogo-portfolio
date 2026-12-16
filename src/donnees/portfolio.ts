/**
 * ============================================================================
 * DONNÉES DU PORTFOLIO — Idrissa Yaméogo
 * Centralise les types TypeScript et les contenus structurés de chaque section :
 * Profil, Projets, Compétences, Certifications et Parcours.
 * ============================================================================
 */

/* --------------------------------------------------------------------------
   1. Types et interfaces
   -------------------------------------------------------------------------- */

export type ProjectCategory = 'app' | 'sec' | 'data' | 'net';

export interface ProjectItem {
  id: string;
  category: ProjectCategory;
  title: string;
  type: string;
  featured?: boolean;
  image: string;
  imageFit?: 'cover' | 'contain';
  imagePosition?: string;
  imageBg?: string;
  link?: string;
  demoUrl?: string;
  text: string;
  details?: string[];
  stack: string[];
}

export interface SkillGroup {
  name: string;
  items: string[];
}

export interface TimelineEntry {
  id: string;
  kind: 'edu' | 'exp';
  date: string;
  title: string;
  org: string;
  logo?: string;
  tasks?: string[];
}

export interface CertificationItem {
  id: string;
  kind: 'Certificat' | 'Attestation';
  title: string;
  issuer: string;
  date: string;
  summary: string;
  previewImage?: string;
  documentUrl: string;
  documentType: 'image' | 'pdf';
}

export interface SchoolItem {
  id: string;
  shortName: string;
  fullName: string;
  degree: string;
  logo: string;
  alt: string;
}

export interface ProfileData {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  phoneHref: string;
  githubUrl: string;
  githubLabel: string;
  location: string;
  /** Déposez votre PDF dans public/medias/cv/ puis renseignez '/medias/cv/votre-cv.pdf' */
  cvUrl?: string;
  /** Optionnel : URL Formspree ou Web3Forms pour envoyer le formulaire sans client mail */
  contactEndpoint?: string;
  portraitImage: string;
  portraitAlt: string;
  speakingImage: string;
  speakingAlt: string;
  speakingTitle: string;
  speakingSubtitle: string;
  aboutParagraphs: string[];
  schools: SchoolItem[];
}

/* --------------------------------------------------------------------------
   2. Identité, coordonnées et présentation personnelle
   -------------------------------------------------------------------------- */

const GITHUB_URL = 'https://github.com/Dryame';
const repoUrl = (name: string) => `${GITHUB_URL}/${name}`;

export const PROFILE: ProfileData = {
  firstName: 'Idrissa',
  lastName: 'Yaméogo',
  email: 'yamidrissa@epo.gov.bf',
  phone: '+226 05 81 89 59',
  phoneHref: 'tel:+22605818959',
  githubUrl: GITHUB_URL,
  githubLabel: 'github.com/Dryame',
  location: 'Ouagadougou, Burkina Faso',
  portraitImage: '/medias/photos/portrait-accueil.jpg',
  portraitAlt: 'Idrissa Yaméogo prenant la parole lors d’une réunion',
  speakingImage: '/medias/photos/portrait-profil.jpg',
  speakingAlt: 'Idrissa Yaméogo en casque et gilet de chantier',
  speakingTitle: 'Ingénierie & Terrain',
  speakingSubtitle: 'Élève ingénieur en génie informatique · EPO',
  aboutParagraphs: [
    'Double formation en mathématiques appliquées, génie informatique et analyse de données (Python, R, SPSS, Stata) pour modéliser avant de coder.',
    'Expérience en pharmacie clinique et mandat de délégué de promotion (ULBO) alliant rigueur, sens des responsabilités et leadership.',
    'À la recherche d’un stage stimulant en développement logiciel, réseaux ou analyse de données.',
  ],
  schools: [
    {
      id: 'epo',
      shortName: 'EPO',
      fullName: 'École Polytechnique de Ouagadougou',
      degree: 'Ingéniorat, Génie informatique',
      logo: '/medias/logos/epo.png',
      alt: 'Logo de l’École Polytechnique de Ouagadougou',
    },
    {
      id: 'ulbo',
      shortName: 'ULBO',
      fullName: 'Université de Ouahigouya (ex ULBO)',
      degree: 'Licence, Mathématiques appliquées',
      logo: '/medias/logos/ulbo.png',
      alt: 'Logo de l’Université de Ouahigouya',
    },
  ],
};

/* --------------------------------------------------------------------------
   3. Projets techniques et catégories
   -------------------------------------------------------------------------- */

export const PROJECT_CATEGORIES: Record<ProjectCategory, string> = {
  app: 'Applications',
  sec: 'Sécurité',
  data: 'Données',
  net: 'Réseaux',
};

export const PROJECTS: ProjectItem[] = [
  {
    id: 'ycognicore-cloud',
    category: 'app',
    title: 'ycognicore-cloud',
    type: 'ERP SaaS',
    featured: true,
    image: '/medias/projets/ycognicore-cloud.jpg',
    imagePosition: 'center center',
    link: repoUrl('ycognicore-cloud'),
    text: 'Plateforme ERP SaaS multi-tenant : plusieurs entreprises sur une même application.',
    stack: ['ERP', 'SaaS', 'Multi-tenant'],
  },
  {
    id: 'fasohack',
    category: 'app',
    title: 'FasoHack',
    type: 'Plateforme web',
    image: '/medias/projets/fasohack.jpg',
    imageFit: 'contain',
    imagePosition: 'center center',
    imageBg: '#1C1D22',
    link: repoUrl('FasoHack'),
    text: 'Plateforme centrale de gestion des hackathons au Burkina Faso.',
    stack: ['Hackathons', 'Web'],
  },
  {
    id: 'diplochain',
    category: 'app',
    title: 'Diplochain',
    type: 'Application mobile',
    image: '/medias/projets/diplochain.jpg',
    imagePosition: 'center center',
    link: repoUrl('blockchain-burkina_faso'),
    text: 'Les recruteurs vérifient l’authenticité d’un diplôme en moins de 3 secondes.',
    stack: ['Blockchain', 'Mobile'],
  },
  {
    id: 'fasolock',
    category: 'sec',
    title: 'Fasolock',
    type: 'MVP',
    image: '/medias/projets/fasolock.jpg',
    imagePosition: '40% 45%',
    text: 'MVP fonctionnel centré sur la sécurité et le contrôle d’accès.',
    stack: ['Contrôle d’accès', 'MVP'],
  },
  {
    id: 'verrou-cryptographique',
    category: 'sec',
    title: 'Verrou cryptographique',
    type: 'Cryptographie',
    image: '/medias/projets/verrou-cryptographique.jpg',
    imagePosition: 'center center',
    link: repoUrl('verrou-cryptographique'),
    text: 'Chiffrer et déchiffrer des messages.',
    stack: ['Chiffrement', 'AES'],
  },
  {
    id: 'analyse-multi-sources',
    category: 'data',
    title: 'Analyse multi-sources',
    type: 'Analyse',
    image: '/medias/projets/analyse-multi-sources.jpg',
    imageFit: 'contain',
    imagePosition: 'center center',
    imageBg: '#07142C',
    link: repoUrl('analyse-comparative-multi-datasets'),
    text: 'Analyse comparative de trois jeux de données humanitaires.',
    stack: ['WFP', 'IDMC', 'FTS/OCHA'],
  },
  {
    id: 'file-d-attente',
    category: 'data',
    title: 'File d’attente',
    type: 'Simulation',
    image: '/medias/projets/file-attente.jpg',
    imageFit: 'contain',
    imagePosition: 'center center',
    imageBg: '#FFFFFF',
    link: repoUrl('projet-probat-file-attente'),
    text: 'Simulation probabiliste d’une file d’attente.',
    stack: ['Probabilités', 'Simulation'],
  },
  {
    id: 'portail-captif',
    category: 'net',
    title: 'Portail captif',
    type: 'Stage',
    image: '/medias/projets/portail-captif.jpg',
    imagePosition: 'center center',
    text: 'Authentification Wi-Fi avec pfSense et ALCASAR, déployée sur machine virtuelle.',
    stack: ['pfSense', 'ALCASAR', 'VM'],
  },
  {
    id: 'serveur-http-statique',
    category: 'net',
    title: 'Serveur HTTP statique',
    type: 'Protocole',
    image: '/medias/projets/serveur-http.jpg',
    imagePosition: '50% 38%',
    link: repoUrl('mini-serveur-http'),
    text: 'Serveur HTTP écrit pour comprendre le protocole de l’intérieur.',
    stack: ['HTTP', 'Sockets'],
  },
];

/* --------------------------------------------------------------------------
   4. Compétences regroupées par domaine
   -------------------------------------------------------------------------- */

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Langages',
    items: ['Python', 'Java', 'JavaScript', 'TypeScript', 'R', 'HTML', 'CSS'],
  },
  {
    name: 'Frameworks',
    items: ['Spring Boot', 'FastAPI', 'Django', 'Angular', 'React'],
  },
  {
    name: 'Bases de données',
    items: ['MySQL', 'PostgreSQL'],
  },
  {
    name: 'Outils',
    items: ['Git', 'GitHub', 'Docker'],
  },
  {
    name: 'Réseaux et sécurité',
    items: ['pfSense', 'ALCASAR', 'Portail captif'],
  },
  {
    name: 'Maths et données',
    items: [
      'NumPy',
      'Pandas',
      'Matplotlib',
      'Seaborn',
      'Plotly',
      'SPSS',
      'Stata',
      'Machine Learning',
      'Probabilités',
      'Simulation',
    ],
  },
];

/* --------------------------------------------------------------------------
   5. Certificats et attestations officielles
   -------------------------------------------------------------------------- */

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-eureka-data',
    kind: 'Certificat',
    title: 'Analyse des données avec R, SPSS et Stata',
    issuer: 'Eurêka Services · Kinshasa',
    date: '03 juin 2026',
    summary:
      'Préparation, gestion, analyse statistique descriptive et avancée, visualisation des données et production de rapports analytiques d’aide à la décision.',
    documentUrl: '/medias/certificats/certificat-r-spss-stata.pdf',
    documentType: 'pdf',
  },
  {
    id: 'cert-reeso-python',
    kind: 'Certificat',
    title: 'Analyse de données avec Python',
    issuer: 'REESO · Ouagadougou',
    date: 'Janv. – avr. 2026',
    summary:
      'Formation intensive de 3 mois couvrant les fondamentaux de Python, le calcul scientifique, la manipulation de données, la visualisation et l’initiation au Machine Learning.',
    previewImage: '/medias/certificats/certificat-python.jpeg',
    documentUrl: '/medias/certificats/certificat-python.jpeg',
    documentType: 'image',
  },
  {
    id: 'att-ulbo-delegue',
    kind: 'Attestation',
    title: 'Délégué de promotion — Mathématiques Appliquées et Modélisation',
    issuer: 'Université Lédéa Bernard Ouédraogo (ULBO)',
    date: '2023 – 2024',
    summary:
      'Attestation de reconnaissance délivrée par la Vice-Présidence chargée des Enseignements et des Innovations Pédagogiques pour l’engagement et le leadership au sein de l’UFR Sciences et Technologies.',
    previewImage: '/medias/certificats/attestation-ulbo.jpeg',
    documentUrl: '/medias/certificats/attestation-ulbo.jpeg',
    documentType: 'image',
  },
];

/* --------------------------------------------------------------------------
   6. Étapes clés du parcours (expériences et formation)
   -------------------------------------------------------------------------- */

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'epo-ing-2',
    kind: 'edu',
    date: 'En cours',
    title: 'Ingéniorat 2 — Génie informatique',
    logo: '/medias/logos/epo.png',
    org: 'École Polytechnique de Ouagadougou',
    tasks: [
      'Architecture logicielle, systèmes réseau, cybersécurité et science des données.',
    ],
  },
  {
    id: 'sitcomint',
    kind: 'exp',
    date: 'Août – sept.',
    title: 'Stage réseaux et sécurité',
    logo: '/medias/logos/sitcomint.png',
    org: 'SITCOMint',
    tasks: [
      'Déploiement d’un portail captif pfSense & ALCASAR sur machine virtuelle.',
    ],
  },
  {
    id: 'pharmacie-ndp',
    kind: 'exp',
    date: 'Mars – oct. 2025',
    title: 'Agent de pharmacie (8 mois)',
    logo: '/medias/logos/polyclinique.png',
    org: 'Polyclinique Notre Dame de la Paix',
    tasks: [
      'Gestion des stocks, facturation patients et préparation des commandes cliniques.',
    ],
  },
  {
    id: 'epo-ing-1',
    kind: 'edu',
    date: '2025 – 2026',
    title: 'Ingéniorat 1 — Génie informatique',
    logo: '/medias/logos/epo.png',
    org: 'École Polytechnique de Ouagadougou',
    tasks: [
      'Génie logiciel, algorithmique avancée, bases de données et systèmes.',
    ],
  },
  {
    id: 'ulbo-delegue',
    kind: 'exp',
    date: '2023 – 2024',
    title: 'Délégué de promotion',
    logo: '/medias/logos/ulbo.png',
    org: 'ULBO · UFR Sciences et Technologies',
    tasks: [
      'Représentation étudiante et distinction officielle pour le leadership académique.',
    ],
  },
  {
    id: 'ulbo-licence',
    kind: 'edu',
    date: '2021 – 2024',
    title: 'Licence — Mathématiques appliquées',
    logo: '/medias/logos/ulbo.png',
    org: 'Université de Ouahigouya (ex ULBO)',
    tasks: [
      'Probabilités, statistiques, analyse numérique et modélisation.',
    ],
  },
];
