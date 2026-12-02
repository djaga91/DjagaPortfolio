import { User, Profile, Experience, Education, Project, Skill, Language, Certification, PortfolioConfig } from "../types";

export const djagaUserFR: User = {
  id: "user-djaga",
  email: "djaganadane16@gmail.com",
  first_name: "Djaganadane",
  last_name: "MOUROUGAYANE",
  full_name: "Djaganadane MOUROUGAYANE",
  username: "djaga",
  is_superuser: false,
  is_active: true,
  email_verified: true,
  tier: "free",
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const djagaProfileFR: Profile = {
  id: "profile-djaga",
  user_id: "user-djaga",
  bio: `Ingénieur en cybersécurité (Efrei Paris), je fais le lien entre les équipes techniques et les exigences de gouvernance, de risque et de conformité.

Trois ans d'alternance chez Thales LAS m'ont appris à aligner les exigences de sécurité du groupe avec les contraintes d'une équipe DevOps, des pipelines GitLab CI/CD aux analyses d'écarts ISO 27001.

J'aime piloter un projet de l'idée à la livraison et traduire des failles techniques en risques sur lesquels la direction peut arbitrer, comme sur l'audit de Portfolia.fr, le projet Mimirian ou la recherche sur la gouvernance de l'IA publiée à ICONI 2025.`,
  title: "Ingénieur en Cybersécurité",
  location: "Paris, France",
  phone: "",
  linkedin_url: "https://www.linkedin.com/in/djagam/",
  github_url: "https://github.com/djaga91",
  portfolio_url: "",
  profile_picture_url: "/images/profile.jpg",
  completeness: 100,
  created_at: new Date().toISOString(),
  updated_at: new Date().toISOString()
};

export const djagaExperiencesFR: Experience[] = [
  {
    id: "exp-1",
    user_id: "user-djaga",
    title: "Ingénieur Cybersécurité (Alternant)",
    company: "Thales LAS France",
    location: "Rungis, France",
    start_date: "2023-09-01",
    end_date: "2026-09-01",
    is_current: false,
    description: `Sécurité, Gouvernance et Conformité (GRC)

- Gap Analysis ISO 27001 (A.5 et A.8) : analyses d'écarts menées avec un ingénieur senior, avec entretiens techniques, évaluation sur échelle de maturité et collecte des preuves d'audit.

- Analyse de risques EBIOS RM / MITRE ATT&CK : modélisation des scénarios d'attaque sur les outils de l'équipe dans Agile Risk Manager.

- Hardening Linux automatisé : durcissement de machines virtuelles avec OpenSCAP et Ansible selon des référentiels stricts comme le DISA STIG.

- Flux d'authentification SSO / Active Directory : modélisation sur les schémas d'architecture de Confluence et SonarQube pour appuyer leur validation par la DSI.


DevSecOps et Sécurisation des Pipelines

- Faulty Projects : pipeline GitLab CI/CD de contrôle qualité qui vérifie la fiabilité des scanners de sécurité (Semgrep, SonarQube, Grype, GitLab DepScan, ClamAV) et limite les faux positifs et faux négatifs.

- Secure Runner isolé sur Kubernetes : exécution sans risque de code vulnérable (Python et Java) classé sur trois niveaux de gravité (clean, normal, élevé), avec envoi des rapports vers DefectDojo.

- DefectDojo : déploiement en binôme via GitLab CI/CD pour centraliser les alertes de sécurité et aider les équipes DevOps et Cyber à prioriser les failles critiques et élevées.


Cloud, Automatisation et Revue d'accès

- Inventaire Azure à la demande : pipeline Python (API Azure ARM et MS Graph) qui génère un tableau de bord GitLab Pages (ressources Cloud, coûts FinOps) et fournit les preuves d'inventaire aux audits ISO.

- Revue des accès GitLab : script Python qui exporte la centaine de tokens d'accès de l'équipe vers Excel (créateur, groupe d'origine, dates de validité) pour faciliter les revues d'habilitations et supprimer les accès inutilisés.


Gestion de projet Agile

- Pilotage de bout en bout : Faulty Projects et inventaire Azure menés en sprints de deux semaines, selon le rythme Agile de l'équipe.

- Documentation : Epics et User Stories rédigés sur Jira, documentation technique tenue à jour sur Confluence.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/thales.png",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-ukm",
    user_id: "user-djaga",
    title: "Assistant de recherche en intelligence artificielle",
    company: "Universiti Kebangsaan Malaysia (UKM)",
    location: "Bangi, Malaisie",
    start_date: "2025-07-01",
    end_date: "2025-10-31",
    is_current: false,
    description: `- Cadre d'évaluation de 12 critères : co-rédaction d'un cadre théorique pour évaluer la qualité, la sécurité et la fiabilité du futur modèle de langage malaisien Al Warisan.

- Grille en quatre axes : capacités de base, sécurité et alignement, transparence, performance opérationnelle, appuyée sur les normes ISO 42001 et NIST AI RMF.

- Tests de sécurité : Red Teaming, résistance aux injections de prompts et audit des API, définis en anglais avec une équipe de chercheurs locaux.

- Publication : co-auteur dans les actes de la conférence internationale ICONI 2025 (Okinawa, Japon).`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/ukm.png",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-2",
    user_id: "user-djaga",
    title: "Gérant de boutique",
    company: "Pallavi",
    location: "Saint-Denis, La Réunion",
    start_date: "2023-06-01",
    end_date: "2023-08-31",
    is_current: false,
    description: `- Gestion de la boutique au quotidien : suivi du chiffre d'affaires, caisse, plannings d'équipe et stocks pour limiter les ruptures, avec surveillance de l'espace de vente.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/pallavi.webp",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-3",
    user_id: "user-djaga",
    title: "Assistant administratif et RH",
    company: "Mutex",
    location: "Châtillon, France",
    start_date: "2022-06-01",
    end_date: "2022-09-30",
    is_current: false,
    description: `- Contrôle de conformité documentaire sur plus de 1 000 dossiers d'assurance : vérification des signatures, des dates et des pièces justificatives, avec relance des clients pour régulariser les dossiers.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/mutex.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-4",
    user_id: "user-djaga",
    title: "Coordinateur d'événements et animateur",
    company: "Centre Social l'Amandier",
    location: "Vigneux-sur-Seine, France",
    start_date: "2020-06-01",
    end_date: "2021-08-31",
    is_current: false,
    description: `- Organisation d'événements municipaux pour enfants : logistique, coordination des intervenants, respect du budget alloué et animation d'ateliers thématiques.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/amandier.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaEducationsFR: Education[] = [
  {
    id: "edu-1",
    user_id: "user-djaga",
    degree: "Diplôme d'ingénieur (Bac+5) — Spécialité Réseaux et Sécurité",
    school: "Efrei Paris",
    field_of_study: "Réseaux et Sécurité",
    start_date: "2023-09-01",
    end_date: "2026-06-30",
    is_current: false,
    location: "Villejuif, France",
    description: `Cybersécurité et conformité : audit et gestion des risques ISO, architecture sécurisée, pentest, sécurité cloud et réseau.

Systèmes et cloud : AWS, architectures d'entreprise (DNS, LDAP, DHCP), Linux et Windows, Docker et Kubernetes.

DevOps et business : pipelines CI/CD (Jenkins, GitLab), gestion de projet, négociation, marketing, anglais professionnel.`,
    grade: null,
    logo_url: "images/logos/efrei.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "edu-2",
    user_id: "user-djaga",
    degree: "Licence MIASHS (Mathématiques et Informatique appliquées aux sciences humaines et sociales)",
    school: "Université Paris 1 Panthéon-Sorbonne",
    field_of_study: "Mathématiques, Informatique et Sciences sociales",
    start_date: "2020-09-01",
    end_date: "2022-06-30",
    is_current: false,
    location: "Paris, France",
    description: `Deux années validées de licence MIASHS avant l'intégration du cycle ingénieur de l'Efrei Paris en septembre 2023.

Mathématiques appliquées (cryptographie, probabilités, statistiques), algèbre et calcul numérique, économie et analyse des dynamiques de marché.`,
    grade: null,
    logo_url: "images/logos/paris1.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaProjectsFR: Project[] = [
  {
    id: "proj-faulty-thales",
    user_id: "user-djaga",
    name: "Initiative DevSecOps - Faulty Projects (Thales) · Janvier - Août 2026",
    description: `→ Pilotage de bout en bout en méthode Agile (Jira, sprints de 2 semaines) d'un pipeline de test conçu pour valider la fiabilité des scanners de sécurité de l'équipe.
→ Isolation des analyses dans un Secure Runner dédié sur Kubernetes pour tester du code Python et Java classé sur trois niveaux de vulnérabilité (clean, normal, élevé).
→ Exécution simultanée des scanners (Semgrep, SonarQube, Grype, GitLab DepScan, ClamAV) avec centralisation des rapports sur DefectDojo afin d'éviter les faux positifs et les faux négatifs.`,
    url_demo: null,
    url_github: null,
    url_image: null,
    project_icon: "ShieldAlert",
    order: 1,
    technologies: ["DevSecOps", "Agile", "Kubernetes", "GitLab CI"],
    features: ["Automatisation des scans", "Orchestration", "Environnement isolé"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-portfolia",
    user_id: "user-djaga",
    name: "Auditeur Fonctionnel et GRC - Projet Portfolia.fr · Janvier - Mars 2026",
    description: `→ Coordination d'une équipe de 5 personnes pour réaliser l'audit de sécurité de la plateforme SaaS Portfolia.fr selon les référentiels ISO 27017 et OWASP ASVS.
→ Conduite des entretiens avec la direction, vérification des preuves de conformité et consolidation des 20 vulnérabilités identifiées (dont 8 critiques).
→ Restitution des résultats aux dirigeants en traduisant les failles techniques (absence de MFA, stockage non sécurisé des tokens JWT) en risques juridiques et financiers concrets.`,
    url_demo: "https://portfolia.fr",
    url_github: null,
    url_image: null,
    project_icon: "ClipboardCheck",
    order: 2,
    technologies: ["GRC", "Audit de Sécurité", "ISO 27017", "OWASP ASVS"],
    features: ["Cartographie des risques", "Audit fonctionnel", "Recommandations infra"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-mimirian",
    user_id: "user-djaga",
    name: "Chef de Projet - Plateforme Mimirian · Octobre 2025 - Février 2026",
    description: `→ Pilotage de la conception de Mimirian, une plateforme destinée à centraliser les données des services d'enquête comme alternative française à Palantir.
→ Définition du besoin produit autour des enjeux de souveraineté numérique (protection des données sensibles face aux lois extraterritoriales), stratégie de lancement et recherche de partenaires.`,
    url_demo: null,
    url_github: null,
    url_image: null,
    project_icon: "Shield",
    order: 3,
    technologies: ["Management", "Stratégie", "Souveraineté Numérique"],
    features: ["Gestion de projet", "Conception Blind Alert", "Stratégie de lancement"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-al-warisan",
    user_id: "user-djaga",
    name: "Co-auteur et Assistant de Recherche - Projet IA « Al Warisan » · Juillet - Octobre 2025",
    description: `→ Conception d'un cadre théorique de 12 critères pour encadrer le développement d'un modèle d'IA souverain commandité par l'État malaisien, basé sur les normes ISO 42001 et NIST AI RMF.
→ Définition des tests de robustesse et de cybersécurité (Red Teaming, injections de prompts) et publication de l'article scientifique lors de la conférence ICONI 2025.`,
    url_demo: "https://iconi.org/program_book",
    url_github: "/docs/projects/iconi2025-program.pdf",
    url_image: null,
    project_icon: "Brain",
    order: 4,
    technologies: ["IA", "Recherche", "Gouvernance", "ISO 42001"],
    features: ["Rédaction scientifique", "Collaboration internationale", "Présentation ICONI 2025"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-entrepreneuriat",
    user_id: "user-djaga",
    name: "Entrepreneuriat & Commerce Digital · 2019 & 2022",
    description: `→ Création et gestion autonome de deux activités commerciales : une boutique de bijoux en ligne (500 € de chiffre d'affaires) et le service de restauration à la demande Vel Express (1 000 € de chiffre d'affaires).
→ Ce que j'en retiens : suivre un budget, gérer approvisionnements et logistique, tenir la relation client.`,
    url_demo: "/docs/projects/menu-vel-express.pdf",
    url_github: null,
    url_image: null,
    project_icon: "Briefcase",
    order: 5,
    technologies: ["Gestion Opérationnelle", "Marketing", "Budget"],
    features: ["Création d'activité", "Gestion commerciale", "Marketing digital"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const djagaSkillsFR: Skill[] = [
  // 🛡️ Cybersécurité et Gouvernance
  { id: "skill-1", user_id: "user-djaga", name: "Gouvernance, Risques et Conformité (GRC)", category: "Cybersécurité et Gouvernance" },
  { id: "skill-3", user_id: "user-djaga", name: "ISO 27001 / 27017", category: "Cybersécurité et Gouvernance" },
  { id: "skill-4", user_id: "user-djaga", name: "OWASP ASVS", category: "Cybersécurité et Gouvernance" },
  { id: "skill-5", user_id: "user-djaga", name: "MITRE ATT&CK", category: "Cybersécurité et Gouvernance" },
  { id: "skill-6", user_id: "user-djaga", name: "Cyber Kill Chain", category: "Cybersécurité et Gouvernance" },
  { id: "skill-7", user_id: "user-djaga", name: "Threat Modeling", category: "Cybersécurité et Gouvernance" },
  { id: "skill-8", user_id: "user-djaga", name: "Hardening Linux (OpenSCAP)", category: "Cybersécurité et Gouvernance" },
  { id: "skill-9", user_id: "user-djaga", name: "Analyse de malware (sandbox)", category: "Cybersécurité et Gouvernance" },

  // ⚙️ DevSecOps et Pipelines
  { id: "skill-11", user_id: "user-djaga", name: "GitLab CI/CD", category: "DevSecOps et Pipelines" },
  { id: "skill-12", user_id: "user-djaga", name: "DefectDojo", category: "DevSecOps et Pipelines" },
  { id: "skill-13", user_id: "user-djaga", name: "Semgrep", category: "DevSecOps et Pipelines" },
  { id: "skill-14", user_id: "user-djaga", name: "SonarQube", category: "DevSecOps et Pipelines" },
  { id: "skill-15", user_id: "user-djaga", name: "Grype", category: "DevSecOps et Pipelines" },
  { id: "skill-16", user_id: "user-djaga", name: "GitLab DepScan", category: "DevSecOps et Pipelines" },
  { id: "skill-17", user_id: "user-djaga", name: "ClamAV", category: "DevSecOps et Pipelines" },

  // ☁️ Cloud et Infrastructure
  { id: "skill-18", user_id: "user-djaga", name: "AWS", category: "Cloud et Infrastructure" },
  { id: "skill-19", user_id: "user-djaga", name: "Azure", category: "Cloud et Infrastructure" },
  { id: "skill-21", user_id: "user-djaga", name: "Kubernetes", category: "Cloud et Infrastructure" },
  { id: "skill-22", user_id: "user-djaga", name: "Réseaux", category: "Cloud et Infrastructure" },
  { id: "skill-23", user_id: "user-djaga", name: "Asset Management", category: "Cloud et Infrastructure" },

  // 💻 Développement et Data
  { id: "skill-24", user_id: "user-djaga", name: "Python", category: "Développement et Data" },
  { id: "skill-25", user_id: "user-djaga", name: "Bash", category: "Développement et Data" },
  { id: "skill-26", user_id: "user-djaga", name: "YAML", category: "Développement et Data" },
  { id: "skill-28", user_id: "user-djaga", name: "Notions IA et Machine Learning", category: "Développement et Data" },
  { id: "skill-29", user_id: "user-djaga", name: "Prompt Engineering et IA appliquée au développement", category: "Développement et Data" },

  // 🗂️ Agile & Gestion de projet
  { id: "skill-pm-1", user_id: "user-djaga", name: "Agile / Scrum", category: "Agile & Gestion de projet" },
  { id: "skill-pm-2", user_id: "user-djaga", name: "Jira", category: "Agile & Gestion de projet" },
  { id: "skill-pm-3", user_id: "user-djaga", name: "Sprint Planning & Gestion du backlog", category: "Agile & Gestion de projet" },
  { id: "skill-pm-4", user_id: "user-djaga", name: "Rédaction de User Stories & Epics", category: "Agile & Gestion de projet" },
  { id: "skill-pm-7", user_id: "user-djaga", name: "Confluence (Documentation)", category: "Agile & Gestion de projet" },

  // 🎯 Soft Skills
  { id: "skill-32", user_id: "user-djaga", name: "Vulgarisation technique", category: "Pilotage et Soft Skills" },
  { id: "skill-33", user_id: "user-djaga", name: "Intelligence relationnelle", category: "Pilotage et Soft Skills" },
  { id: "skill-34", user_id: "user-djaga", name: "Adaptabilité interculturelle", category: "Pilotage et Soft Skills" },
  { id: "skill-38", user_id: "user-djaga", name: "Marketing et stratégie commerciale", category: "Pilotage et Soft Skills" },
];


export const djagaLanguagesFR: Language[] = [
  { id: "l1", user_id: "user-djaga", name: "Français", level: "Natif", code: "fr", created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "l2", user_id: "user-djaga", name: "Anglais", level: "Courant", code: "en", created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "l3", user_id: "user-djaga", name: "Tamoul", level: "Langue Maternelle", code: "ta", created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "l4", user_id: "user-djaga", name: "Espagnol", level: "Débutant (Compréhension)", code: "es", created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
];

export const djagaCertificationsFR: Certification[] = [
  {
    id: "cert-1",
    user_id: "user-djaga",
    name: "Certification Stormshield",
    issuer: "Stormshield",
    date_obtained: "2024",
    url: "/docs/certifications/Certification Stormshield.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cert-2",
    user_id: "user-djaga",
    name: "TOEIC Listening and Reading (870/990)",
    issuer: "ETS",
    date_obtained: "2024",
    url: "/docs/certifications/TOEIC-2024.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cert-3",
    user_id: "user-djaga",
    name: "MOOC GdP - Gestion de Projet",
    issuer: "MOOC GdP",
    date_obtained: "2023",
    url: "/docs/certifications/Attestation de réussite MOOC GdP-Djaganadane.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cert-4",
    user_id: "user-djaga",
    name: "Prévention Sup",
    issuer: "Prévention Sup",
    date_obtained: "2023",
    url: "/docs/certifications/Certification_Prevention_Sup.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaInterestsFR = [
  {
    id: "int-1",
    user_id: "user-djaga",
    icon: "🌍",
    name: "Histoire, géographie et géopolitique",
    description: "Une vraie obsession. J'aime tirer le fil. Apprendre que l'Alaska est passé de la Russie aux États-Unis pour 7,2 millions de dollars, et c'est parti pour deux heures de lecture sur les recompositions territoriales du XIXe siècle. Cette curiosité nourrit ma façon d'aborder n'importe quel sujet : remonter aux causes avant de juger les effets.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-2",
    user_id: "user-djaga",
    icon: "✈️",
    name: "Voyages et découverte culturelle",
    description: "Plus d'une vingtaine de pays au compteur, et un objectif clair : poser le pied sur chaque continent. Voyager, c'est ma façon préférée d'apprendre. Comprendre une culture de l'intérieur, par les conversations, la nourriture, les odeurs. Bien plus parlant qu'un livre.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-3",
    user_id: "user-djaga",
    icon: "🚀",
    name: "Entrepreneuriat et marketing digital",
    description: "J'aime créer des choses, monter des projets, voir si ça prend. Deux ventures déjà lancées (boutique en ligne, restauration à la demande), avec leurs réussites et leurs galères. Aujourd'hui je me forme au marketing digital pour bâtir un projet plus solide la prochaine fois.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-4",
    user_id: "user-djaga",
    icon: "⚽",
    name: "Football",
    description: "Capitaine d'une équipe en 5 contre 5, je joue chaque semaine. C'est mon moment à moi, mais c'est aussi là que je travaille des trucs très concrets : organiser, motiver, prendre une décision en deux secondes quand tout va vite. Ce qui fonctionne sur le terrain fonctionne souvent au bureau.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-5",
    user_id: "user-djaga",
    icon: "🚗",
    name: "Automobile et parfumerie",
    description: "Deux univers que je découvre par leur esthétique. Le design d'une voiture, ses lignes, la manière dont elle occupe l'espace. Le flacon d'un parfum, sa composition olfactive, l'équilibre d'une note de tête et d'un fond. Ce sont des univers où la beauté se construit avec une vraie exigence, et c'est ça qui m'attire.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaConfigFR: PortfolioConfig = {
  template: "template1",
  colorMode: "dark",
  theme: {
    primaryColor: "#3B82F6",
    fontFamily: "Inter"
  },
  layout: [
    { id: "hero", type: "hero", visible: true, order: 0 },
    { id: "about", type: "about", visible: true, order: 1 },
    { id: "experiences", type: "experiences", visible: true, order: 2 },
    { id: "education", type: "education", visible: true, order: 3 },
    { id: "projects", type: "projects", visible: true, order: 4 },
    { id: "skills", type: "skills", visible: true, order: 5 },
    { id: "languages", type: "languages", visible: true, order: 6 },
    { id: "certifications", type: "certifications", visible: true, order: 7 },
    { id: "interests", type: "interests", visible: true, order: 8 },
    { id: "contact", type: "contact", visible: true, order: 9 }
  ],
  metadata: { version: 1 },
  templateOverrides: {
    hero_bio: "DevSecOps, GRC et pilotage de projet. Je traduis les risques techniques en décisions business.",
    hero_badge_visible: true,
    hero_badge_text: "Disponible pour un CDI · Conseil GRC & avant-vente",
    about_headline: "Là où la sécurité technique rencontre la décision business",
    hero_stats: [
      { value: "3", label: "Ans en alternance", sublabel: "Thales LAS" },
      { value: "20", label: "Failles identifiées" }
    ]
  }
};
