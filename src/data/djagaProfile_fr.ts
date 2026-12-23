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
  bio: `Ingénieur en cybersécurité (Efrei Paris), j'aime les problèmes où la technique et l'organisation se rencontrent : comprendre ce qui bloque une équipe, puis construire ce qui la débloque.

Pendant trois ans d'alternance chez Thales LAS, j'ai pris en charge la sécurité d'une équipe DevOps : des pipelines qui testent les scanners de sécurité, un inventaire Azure à la demande, des alertes de supervision, le durcissement des machines. Je faisais le lien entre les développeurs, l'architecte et la division Cybersécurité.

En dehors de l'entreprise, j'ai participé à l'audit de la plateforme Portfolia.fr comme auditeur fonctionnel, piloté la conception de Mimirian, une alternative française à Palantir, et co-signé une publication à la conférence ICONI 2025 après un stage de recherche en gouvernance de l'IA en Malaisie. Je cherche un CDI où continuer à construire, sécuriser et coordonner.`,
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
    description: `Sécurité de l'environnement de l'équipe

- Assuré la sécurité de l'équipe DevOps, dont les alertes de supervision, la sécurisation des pipelines et tout sujet qui touchait de près ou de loin à la sécurité, et accompagné l'équipe lors de l'homologation de sécurité de l'environnement complet, obtenue, en collectant les preuves demandées et en répondant aux questions des personnes chargées de la validation.


DevSecOps et pipelines de sécurité

- Conçu « Faulty Projects », un pipeline GitLab CI/CD qui vérifie la fiabilité des scanners de sécurité de l'équipe (Semgrep, SonarQube, Grype, DepScan, ClamAV). Il lance les 5 scanners en parallèle sur 30 projets volontairement vulnérables (6 par scanner, en Python et Java), classés en trois niveaux (clean, normal, élevé), pour voir s'ils laissent passer de vraies failles ou lèvent de fausses alertes. Il s'exécute sur un runner GitLab dédié sur Kubernetes, séparé des autres pipelines de l'équipe, que j'ai déployé dans Azure avec Terraform à partir d'un modèle existant, en récupérant les images depuis Artifactory.

- Déployé DefectDojo en binôme via GitLab CI/CD. Chaque analyse y est enregistrée avec son nom et sa date, et des centaines de projets GitLab y envoient leurs résultats. La division Cyber s'en sert pour contrôler la sécurité, et les équipes DevOps et les développeurs corrigent d'abord les failles critiques et élevées.

- Automatisé l'analyse antivirus d'un dépôt Artifactory avec un pipeline GitLab qui liste et télécharge les fichiers, les scanne avec ClamAV, puis envoie le rapport dans DefectDojo.


Cloud et revue d'accès

- Conçu un pipeline GitLab CI/CD en YAML, lancé à la demande, qui exécute des scripts Python interrogeant Azure (API ARM et MS Graph) et publie sur GitLab Pages un inventaire de milliers de ressources (utilisateurs, groupes, bases de données DBaaS, clusters et landing zones), généré en 5 minutes contre plusieurs jours auparavant. J'ai déployé avec Terraform l'infrastructure qui héberge ce pipeline, et les images utilisées sont récupérées depuis Artifactory. L'inventaire sert à la sécurité et au suivi des coûts (FinOps), et fournit les preuves d'inventaire aux audits de sécurité.

- Conçu un pipeline GitLab CI/CD en YAML qui exécute un script Python recensant la centaine de tokens d'accès GitLab de l'équipe et les exporte vers Excel (créateur, groupe d'origine, dates de création et de péremption), pour savoir d'où ils viennent et s'ils servent encore.


Sécurité et conformité

- Mené des analyses d'écarts ISO 27001 sur 6 mesures des catégories A.5 (organisationnelles) et A.8 (technologiques) avec un ingénieur senior. Conduit 5 entretiens techniques avec les équipes, noté chaque mesure sur une échelle de maturité et collecté les preuves d'audit.

- Modélisé une dizaine de scénarios d'attaque par outil de l'équipe dans Agile Risk Manager, avec la méthode EBIOS RM et le référentiel MITRE ATT&CK pour décrire les techniques des attaquants.

- Durci une dizaine de machines virtuelles Linux avec OpenSCAP. J'ai choisi un profil du référentiel DISA STIG, mesuré l'écart avec la configuration réelle, puis appliqué automatiquement les corrections avec Ansible.

- Représenté les flux d'authentification SSO / Active Directory (utilisateur, application, annuaire) sur 2 schémas d'architecture, un par application (Confluence et SonarQube). L'architecte s'en est servi pour faire valider les accès par la DSI.

- Configuré des alertes Grafana par e-mail sur les sauvegardes Velero des 12 clusters Kubernetes de l'équipe dans Azure (contrôleur arrêté, sauvegardes en échec ou partielles), pour répondre à une exigence ISO 27001.


Pilotage de projet et analyse du besoin

- Cadré, conçu et mis en service seul deux outils répondant à un besoin exprimé par l'équipe : un banc d'essai des scanners de sécurité (Faulty Projects) et un inventaire des ressources du cloud Microsoft Azure. Pour le recensement des tokens GitLab, j'ai défini ce qu'il fallait collecter à partir du livrable attendu (l'export Excel).

- Testé et comparé plusieurs solutions possibles avant de choisir, pour limiter les risques avant la mise en production, puis, en méthode Agile pendant les 3 ans, découpé chaque mission en Epics et User Stories dans Jira, suivies au rythme des sprints de l'équipe, avec la documentation dans Confluence.

- Présenté les résultats de chaque projet à mon tuteur, à la division Cyber et à l'équipe, lors de 4 à 5 présentations devant 3 à 5 personnes, avec des points d'avancement réguliers, et obtenu la validation de mon supérieur. J'ai notamment expliqué le travail d'analyse d'écarts ISO 27001 pour qu'il soit compris et validé.`,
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
    description: `- Co-rédigé un cadre théorique de 12 critères pour évaluer la qualité, la sécurité et la fiabilité du futur modèle de langage malaisien Al Warisan, organisé en quatre axes (capacités de base, sécurité et alignement, transparence, performance opérationnelle) et appuyé sur les normes ISO 42001 et NIST AI RMF.

- Défini en anglais, avec une équipe de chercheurs locaux, les tests de sécurité du modèle (Red Teaming, résistance aux injections de prompts, audit des API).

- Co-signé un article d'une vingtaine de pages dans les actes de la conférence internationale ICONI 2025 (Okinawa, Japon).`,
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
    description: `- Géré la boutique au quotidien en suivant le chiffre d'affaires, la caisse, les plannings d'équipe et les stocks pour limiter les ruptures, avec surveillance de l'espace de vente.`,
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
    description: `- Contrôlé la conformité documentaire de plus de 1 000 dossiers d'assurance (signatures, dates, pièces justificatives) et relancé les clients pour régulariser les dossiers.`,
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
    description: `- Organisé des événements municipaux pour enfants en assurant la logistique, la coordination des intervenants et le respect du budget alloué, et animé des ateliers thématiques.`,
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
    description: `→ Conçu un pipeline GitLab qui lance en parallèle les 5 scanners de sécurité de l'équipe (Semgrep, SonarQube, Grype, DepScan, ClamAV) sur 30 projets volontairement vulnérables (6 par scanner, en Python et Java), classés en trois niveaux (clean, normal, élevé), pour vérifier qu'ils détectent les vraies failles sans fausses alertes.
→ Mis en place un runner Kubernetes dédié, déployé dans Azure avec Terraform, pour exécuter ce code sans risque, séparé des autres pipelines ; les images sont récupérées depuis Artifactory.
→ Centralisé les rapports dans DefectDojo, avec le nom et la date de chaque analyse, à l'usage des équipes Cyber et DevOps.`,
    url_demo: null,
    url_github: null,
    url_image: null,
    project_icon: "ShieldAlert",
    order: 1,
    technologies: ["DevSecOps", "Agile", "Kubernetes", "Terraform", "Artifactory", "GitLab CI"],
    features: ["Automatisation des scans", "Orchestration", "Environnement isolé"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-portfolia",
    user_id: "user-djaga",
    name: "Auditeur Fonctionnel - Projet Portfolia.fr · Janvier - Mars 2026",
    description: `→ Audité la plateforme SaaS Portfolia.fr en équipe de 5 étudiants, sur 11 points de contrôle (ISO 27017 et OWASP ASVS).
→ Mené les entretiens avec le responsable de la plateforme et formulé les constats de terrain, en tant qu'auditeur fonctionnel.
→ Relevé en équipe 3 vulnérabilités critiques (pas de MFA sur les accès administrateur, jetons JWT dans le localStorage, pas de limitation des tentatives de connexion) et 3 élevées (pipeline CI/CD sans scan de sécurité, dépendances obsolètes, journaux non centralisés).`,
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
    description: `→ Piloté la conception de Mimirian, une plateforme qui centralise les enquêtes dans un seul outil, comme alternative française à Palantir. Le projet a réussi à centraliser 2 à 3 enquêtes.
→ Défini le besoin autour de la souveraineté des données sensibles (lois extraterritoriales), préparé la stratégie de lancement et démarché des partenaires institutionnels jusqu'à la soutenance.`,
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
    description: `→ Création et gestion autonome de deux activités commerciales : une boutique de bijoux en ligne et le service de restauration à la demande Vel Express (environ 850 € de chiffre d'affaires cumulé).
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
  // Cloud et conteneurs
  { id: "skill-n1", user_id: "user-djaga", name: "Azure", category: "Cloud et conteneurs" },
  { id: "skill-n2", user_id: "user-djaga", name: "AWS", category: "Cloud et conteneurs" },
  { id: "skill-n94", user_id: "user-djaga", name: "Docker", category: "Cloud et conteneurs" },
  { id: "skill-n95", user_id: "user-djaga", name: "Terraform", category: "Cloud et conteneurs" },
  { id: "skill-n4", user_id: "user-djaga", name: "Kubernetes", category: "Cloud et conteneurs" },

  // Systèmes et virtualisation
  { id: "skill-n3", user_id: "user-djaga", name: "Linux", category: "Systèmes et virtualisation" },
  { id: "skill-n100", user_id: "user-djaga", name: "Ubuntu Server", category: "Systèmes et virtualisation" },
  { id: "skill-n101", user_id: "user-djaga", name: "Debian", category: "Systèmes et virtualisation" },
  { id: "skill-n102", user_id: "user-djaga", name: "Apache", category: "Systèmes et virtualisation" },
  { id: "skill-n92", user_id: "user-djaga", name: "VMware", category: "Systèmes et virtualisation" },
  { id: "skill-n93", user_id: "user-djaga", name: "VirtualBox", category: "Systèmes et virtualisation" },

  // Pipelines CI/CD
  { id: "skill-n6", user_id: "user-djaga", name: "GitLab CI/CD", category: "Pipelines CI/CD" },
  { id: "skill-n96", user_id: "user-djaga", name: "Artifactory", category: "Pipelines CI/CD" },

  // Outils de sécurité applicative
  { id: "skill-n7", user_id: "user-djaga", name: "DefectDojo", category: "Outils de sécurité applicative" },
  { id: "skill-n8", user_id: "user-djaga", name: "SonarQube", category: "Outils de sécurité applicative" },
  { id: "skill-n9", user_id: "user-djaga", name: "Semgrep", category: "Outils de sécurité applicative" },
  { id: "skill-n10", user_id: "user-djaga", name: "Grype", category: "Outils de sécurité applicative" },
  { id: "skill-n11", user_id: "user-djaga", name: "GitLab Dependency Scanning", category: "Outils de sécurité applicative" },
  { id: "skill-n12", user_id: "user-djaga", name: "ClamAV", category: "Outils de sécurité applicative" },
  { id: "skill-n110", user_id: "user-djaga", name: "Burp Suite", category: "Outils de sécurité applicative" },

  // Normes et analyse de risques
  { id: "skill-n13", user_id: "user-djaga", name: "ISO 27001", category: "Normes et analyse de risques" },
  { id: "skill-n15", user_id: "user-djaga", name: "EBIOS RM", category: "Normes et analyse de risques" },
  { id: "skill-n16", user_id: "user-djaga", name: "MITRE ATT&CK", category: "Normes et analyse de risques" },
  { id: "skill-n17", user_id: "user-djaga", name: "Threat Modeling", category: "Normes et analyse de risques" },
  { id: "skill-n18", user_id: "user-djaga", name: "OWASP ASVS", category: "Normes et analyse de risques" },

  // Sécurité des systèmes
  { id: "skill-n19", user_id: "user-djaga", name: "Hardening OpenSCAP", category: "Sécurité des systèmes" },
  { id: "skill-n21", user_id: "user-djaga", name: "Analyse de malware (sandbox)", category: "Sécurité des systèmes" },

  // Scripts et automatisation
  { id: "skill-n22", user_id: "user-djaga", name: "Python", category: "Scripts et automatisation" },
  { id: "skill-n23", user_id: "user-djaga", name: "Bash", category: "Scripts et automatisation" },
  { id: "skill-n24", user_id: "user-djaga", name: "Ansible", category: "Scripts et automatisation" },

  // Monitoring
  { id: "skill-n92", user_id: "user-djaga", name: "Grafana", category: "Monitoring" },

  // IA
  { id: "skill-n25", user_id: "user-djaga", name: "Machine Learning", category: "IA" },
  { id: "skill-n26", user_id: "user-djaga", name: "Prompt engineering", category: "IA" },
  { id: "skill-n91", user_id: "user-djaga", name: "Recherche scientifique", category: "IA" },

  // Agile et gestion de projet
  { id: "skill-n27", user_id: "user-djaga", name: "Agile / Scrum", category: "Agile et gestion de projet" },
  { id: "skill-n28", user_id: "user-djaga", name: "Jira", category: "Agile et gestion de projet" },
  { id: "skill-n29", user_id: "user-djaga", name: "Confluence", category: "Agile et gestion de projet" },

  // Soft skills
  { id: "skill-n30", user_id: "user-djaga", name: "Vulgarisation technique", category: "Soft skills" },
  { id: "skill-n31", user_id: "user-djaga", name: "Coordination d'équipe", category: "Soft skills" },
  { id: "skill-n32", user_id: "user-djaga", name: "Adaptabilité interculturelle", category: "Soft skills" },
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
    date_obtained: "2024",
    url: "/docs/certifications/Attestation de réussite MOOC GdP-Djaganadane.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cert-4",
    user_id: "user-djaga",
    name: "Prévention Sup",
    issuer: "Prévention Sup",
    date_obtained: "2024",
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
    description: "Une vraie obsession. J'aime tirer le fil : apprendre que l'Alaska est passé de la Russie aux États-Unis pour 7,2 millions de dollars, et c'est parti pour deux heures de lecture. Ça m'a appris à remonter aux causes avant de juger les effets.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-2",
    user_id: "user-djaga",
    icon: "✈️",
    name: "Voyages et découverte culturelle",
    description: "Plus d'une vingtaine de pays au compteur, et l'objectif de poser le pied sur chaque continent. Voyager est ma façon préférée d'apprendre : comprendre une culture de l'intérieur, par les conversations et la nourriture.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-3",
    user_id: "user-djaga",
    icon: "🚀",
    name: "Entrepreneuriat et marketing digital",
    description: "J'aime monter des projets et voir si ça prend. Deux ventures lancées (boutique en ligne, restauration à la demande), avec leurs réussites et leurs galères. Je me forme aujourd'hui au marketing digital.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-4",
    user_id: "user-djaga",
    icon: "⚽",
    name: "Football",
    description: "Capitaine d'une équipe de foot à 5, je joue chaque semaine. C'est là que je travaille organiser, motiver et décider vite. Ce qui marche sur le terrain marche souvent au bureau.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-5",
    user_id: "user-djaga",
    icon: "🚗",
    name: "Automobile et parfumerie",
    description: "Deux univers que j'aborde par leur esthétique : les lignes d'une voiture, l'équilibre d'une note de tête et d'un fond dans un parfum. La beauté y demande une vraie exigence, et c'est ce qui m'attire.",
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
    { id: "projects", type: "projects", visible: true, order: 2 },
    { id: "experiences", type: "experiences", visible: true, order: 3 },
    { id: "education", type: "education", visible: true, order: 4 },
    { id: "skills", type: "skills", visible: true, order: 5 },
    { id: "languages", type: "languages", visible: true, order: 6 },
    { id: "certifications", type: "certifications", visible: true, order: 7 },
    { id: "interests", type: "interests", visible: true, order: 8 },
    { id: "contact", type: "contact", visible: true, order: 9 }
  ],
  metadata: { version: 1 },
  templateOverrides: {
    cv_url: "/docs/cv/CV_Djaganadane_Mourougayane_FR.pdf",
    hero_bio: "Je pilote des projets techniques du cadrage à la mise en service, avec une base solide en cloud et en sécurité.",
    hero_badge_visible: true,
    hero_badge_text: "Disponible pour un CDI",
    about_headline: "Je transforme un besoin en solution technique, testée et livrée",
    hero_stats: [
      { value: "3", label: "Ans chez Thales LAS", sublabel: "Alternance" },
      { value: "1", label: "Publication internationale", sublabel: "ICONI 2025" }
    ]
  }
};
