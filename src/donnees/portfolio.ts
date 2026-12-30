/* Données du portfolio d'Idrissa Yaméogo */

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
  text: string;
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
  degree: string;
  logo: string;
  alt: string;
}

const GITHUB_URL = 'https://github.com/Dryame';
const repoUrl = (name: string) => `${GITHUB_URL}/${name}`;
const mediaUrl = (relativePath: string) =>
  `${import.meta.env.BASE_URL}${relativePath.replace(/^\/+/, '')}`;

export const PROFILE = {
  firstName: 'Idrissa',
  lastName: 'Yaméogo',
  email: 'yamidrissa@epo.gov.bf',
  phone: '+226 05 81 89 59',
  phoneHref: 'tel:+22605818959',
  githubUrl: GITHUB_URL,
  githubLabel: 'github.com/Dryame',
  location: 'Ouagadougou, Burkina Faso',
  portraitImage: mediaUrl('medias/photos/portrait-accueil.jpg'),
  portraitAlt: 'Idrissa Yaméogo prenant la parole lors d’une réunion',
  speakingImage: mediaUrl('medias/photos/portrait-profil.jpg'),
  speakingAlt: 'Idrissa Yaméogo en casque et gilet de chantier',
  speakingTitle: 'Génie Informatique',
  speakingSubtitle: 'École Polytechnique de Ouagadougou',
  contactBgImage: mediaUrl('medias/photos/contact-bg.png'),
  heroBgImage: mediaUrl('medias/photos/hero-bg.png'),
  aboutParagraphs: [
    'Je suis élève ingénieur en génie informatique à l’École Polytechnique de Ouagadougou (EPO), après avoir obtenu une licence en mathématiques appliquées.',
    'Je me passionne pour la cybersécurité, domaine dans lequel je souhaite me spécialiser prochainement, en travaillant déjà sur le contrôle d’accès, le chiffrement et la sécurité des réseaux.',
    'Mon passage en pharmacie et mon rôle de délégué de promotion à l’ULBO m’ont habitué au travail rigoureux, à la coordination d’équipe et au sens des responsabilités.',
  ],
  schools: [
    {
      id: 'epo',
      shortName: 'EPO',
      degree: 'Ingéniorat en Génie informatique',
      logo: mediaUrl('medias/logos/epo.png'),
      alt: 'Logo de l’École Polytechnique de Ouagadougou',
    },
    {
      id: 'ulbo',
      shortName: 'ULBO',
      degree: 'Licence en Mathématiques appliquées',
      logo: mediaUrl('medias/logos/ulbo.png'),
      alt: 'Logo de l’Université de Ouahigouya',
    },
  ] as SchoolItem[],
};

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
    image: mediaUrl('medias/projets/ycognicore-cloud.jpg'),
    imagePosition: 'center center',
    link: repoUrl('ycognicore-cloud'),
    text: 'Gère les activités de plusieurs entreprises sur une même plateforme ERP SaaS multi-tenant.',
    stack: ['ERP', 'SaaS', 'Multi-tenant'],
  },
  {
    id: 'fasohack',
    category: 'app',
    title: 'FasoHack',
    type: 'Plateforme web',
    image: mediaUrl('medias/projets/fasohack.jpg'),
    imageFit: 'contain',
    imagePosition: 'center center',
    imageBg: '#1C1D22',
    link: repoUrl('FasoHack'),
    text: 'Centralise l’organisation, les inscriptions et le suivi des hackathons au Burkina Faso.',
    stack: ['Hackathons', 'Web'],
  },
  {
    id: 'diplochain',
    category: 'app',
    title: 'Diplochain',
    type: 'Application mobile',
    image: mediaUrl('medias/projets/diplochain.jpg'),
    imagePosition: 'center center',
    link: repoUrl('blockchain-burkina_faso'),
    text: 'Permet aux recruteurs de vérifier l’authenticité d’un diplôme en moins de 3 secondes.',
    stack: ['Blockchain', 'Mobile'],
  },
  {
    id: 'tp-cryptography',
    category: 'sec',
    title: 'TP-CRYPTOGRAPHY',
    type: 'Cryptographie & PKI',
    image: mediaUrl('medias/projets/tp-cryptography.png'),
    imageFit: 'cover',
    imagePosition: 'center center',
    imageBg: '#040B14',
    link: repoUrl('TP-CRYPTOGRAPHY'),
    text: 'Chiffre des fichiers (Argon2id, HKDF-SHA256, AES-GCM) et déploie une PKI OpenSSL complète avec canaux TLS/mTLS.',
    stack: ['Argon2id', 'AES-GCM', 'OpenSSL PKI', 'mTLS'],
  },
  {
    id: 'fasolock',
    category: 'sec',
    title: 'Fasolock',
    type: 'MVP',
    image: mediaUrl('medias/projets/portail-captif.jpg'),
    imageFit: 'cover',
    imagePosition: 'center center',
    text: 'Sécurise et contrôle les accès utilisateurs via une interface d’authentification dédiée.',
    stack: ['Contrôle d’accès', 'MVP'],
  },
  {
    id: 'verrou-cryptographique',
    category: 'sec',
    title: 'Verrou cryptographique',
    type: 'Cryptographie',
    image: mediaUrl('medias/projets/verrou-cryptographique.jpg'),
    imagePosition: 'center center',
    link: repoUrl('verrou-cryptographique'),
    text: 'Chiffre et déchiffre des messages sensibles grâce à l’algorithme AES.',
    stack: ['Chiffrement', 'AES'],
  },
  {
    id: 'analyse-multi-sources',
    category: 'data',
    title: 'Analyse multi-sources',
    type: 'Analyse',
    image: mediaUrl('medias/projets/analyse-multi-sources.jpg'),
    imagePosition: '50% 38%',
    link: repoUrl('analyse-comparative-multi-datasets'),
    text: 'Croise et compare trois jeux de données humanitaires pour en extraire des indicateurs clés.',
    stack: ['WFP', 'IDMC', 'FTS/OCHA'],
  },
  {
    id: 'file-d-attente',
    category: 'data',
    title: 'File d’attente',
    type: 'Simulation',
    image: mediaUrl('medias/projets/file-attente.jpg'),
    imageFit: 'contain',
    imagePosition: 'center center',
    imageBg: '#FFFFFF',
    link: repoUrl('projet-probat-file-attente'),
    text: 'Simule le comportement et les temps d’attente d’une file grâce aux lois de probabilités.',
    stack: ['Probabilités', 'Simulation'],
  },
  {
    id: 'portail-captif',
    category: 'net',
    title: 'Portail captif',
    type: 'Stage',
    image: mediaUrl('medias/projets/fasolock.png'),
    imageFit: 'cover',
    imagePosition: 'center center',
    imageBg: '#040B14',
    text: 'Contrôle et authentifie l’accès au réseau Wi-Fi avec pfSense et ALCASAR sur VM.',
    stack: ['pfSense', 'ALCASAR', 'VM'],
  },
  {
    id: 'serveur-http-statique',
    category: 'net',
    title: 'Serveur HTTP statique',
    type: 'Protocole',
    image: mediaUrl('medias/projets/serveur-http.jpg'),
    imagePosition: '50% 38%',
    link: repoUrl('mini-serveur-http'),
    text: 'Sert des pages web statiques via les sockets en implémentant le protocole HTTP.',
    stack: ['HTTP', 'Sockets'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    name: 'Cybersécurité & Cryptographie',
    items: [
      'Chiffrement authentifié (AES-GCM)',
      'Dérivation de clés (Argon2id, HKDF)',
      'PKI OpenSSL & mTLS',
      'Contrôle d’accès & Portail captif',
      'pfSense & ALCASAR',
      'Sécurité applicative',
    ],
  },
  {
    name: 'Développement logiciel & APIs',
    items: [
      'APIs REST & microservices',
      'Architectures multi-tenant',
      'Interfaces web réactives',
      'Programmation sockets & HTTP',
    ],
  },
  {
    name: 'Systèmes & Données',
    items: [
      'Modélisation relationnelle SQL',
      'Conteneurisation & virtualisation',
      'Gestion de versions collaborative',
    ],
  },
  {
    name: 'Mathématiques & Modélisation',
    items: [
      'Probabilités & simulation',
      'Statistiques appliquées',
      'Analyse multi-sources',
      'Machine Learning',
    ],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-reeso-python',
    kind: 'Certificat',
    title: 'Analyse de données avec Python',
    issuer: 'REESO, Ouagadougou',
    date: 'Janv. - avr. 2026',
    summary:
      'Formation intensive de 3 mois en Python, calcul scientifique, manipulation de données, visualisation et initiation au Machine Learning.',
    previewImage: mediaUrl('medias/certificats/certificat-python.jpeg'),
    documentUrl: mediaUrl('medias/certificats/certificat-python.jpeg'),
    documentType: 'image',
  },
  {
    id: 'att-ulbo-delegue',
    kind: 'Attestation',
    title: 'Délégué de promotion (Mathématiques Appliquées et Modélisation)',
    issuer: 'Université Lédéa Bernard Ouédraogo (ULBO)',
    date: '2023 - 2024',
    summary:
      'Attestation délivrée par la Vice-Présidence chargée des Enseignements pour l’engagement et le leadership au sein de l’UFR Sciences et Technologies.',
    previewImage: mediaUrl('medias/certificats/attestation-ulbo.jpeg'),
    documentUrl: mediaUrl('medias/certificats/attestation-ulbo.jpeg'),
    documentType: 'image',
  },
];

export const TIMELINE: TimelineEntry[] = [
  {
    id: 'epo-ing-2',
    kind: 'edu',
    date: 'En cours',
    title: 'Ingéniorat 2 : Génie informatique',
    logo: mediaUrl('medias/logos/epo.png'),
    org: 'École Polytechnique de Ouagadougou',
    tasks: [
      'Architecture logicielle, systèmes réseau, sécurité informatique et science des données.',
    ],
  },
  {
    id: 'sitcomint',
    kind: 'exp',
    date: 'Août - sept.',
    title: 'Stage réseaux et sécurité',
    logo: mediaUrl('medias/logos/sitcomint.png'),
    org: 'SITCOMint',
    tasks: [
      'Déploiement d’un portail captif pfSense et ALCASAR sur machine virtuelle.',
    ],
  },
  {
    id: 'pharmacie-ndp',
    kind: 'exp',
    date: 'Mars - oct. 2025',
    title: 'Agent de pharmacie (8 mois)',
    logo: mediaUrl('medias/logos/polyclinique.png'),
    org: 'Polyclinique Notre Dame de la Paix',
    tasks: [
      'Gestion des stocks, facturation patients et préparation des commandes cliniques.',
    ],
  },
  {
    id: 'epo-ing-1',
    kind: 'edu',
    date: '2025 - 2026',
    title: 'Ingéniorat 1 : Génie informatique',
    logo: mediaUrl('medias/logos/epo.png'),
    org: 'École Polytechnique de Ouagadougou',
    tasks: [
      'Génie logiciel, algorithmique avancée, bases de données et systèmes.',
    ],
  },
  {
    id: 'ulbo-delegue',
    kind: 'exp',
    date: '2023 - 2024',
    title: 'Délégué de promotion',
    logo: mediaUrl('medias/logos/ulbo.png'),
    org: 'ULBO, UFR Sciences et Technologies',
    tasks: [
      'Représentation étudiante et coordination académique de la promotion.',
    ],
  },
  {
    id: 'ulbo-licence',
    kind: 'edu',
    date: '2021 - 2024',
    title: 'Licence en Mathématiques appliquées',
    logo: mediaUrl('medias/logos/ulbo.png'),
    org: 'Université de Ouahigouya (ex ULBO)',
    tasks: [
      'Probabilités, statistiques, analyse numérique et modélisation.',
    ],
  },
];
