import { User, Profile, Experience, Education, Project, Skill, Language, Certification, PortfolioConfig } from "../types";

export const djagaUserEN: User = {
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

export const djagaProfileEN: Profile = {
  id: "profile-djaga",
  user_id: "user-djaga",
  bio: `I am a Cybersecurity Engineer graduated from Efrei Paris. I combine hands-on technical skills with structured project management.

During my three-year work-study program at Thales LAS, I joined a DevOps team. I took ownership of security topics and served as the main point of contact between developers, the solutions architect, and the Cybersecurity Division. This role allowed me to align corporate security policies with the team's daily operational needs.

I enjoy leading projects from the initial idea to final delivery. Alongside my role at Thales, I coordinated the functional security audit of the SaaS platform Portfolia.fr and led the product design of Mimirian, a sovereign digital investigation tool. I also completed an AI governance research internship in Malaysia, which resulted in a published paper at the ICONI 2025 conference.

Finally, managing a retail store and running my own small businesses taught me how to track budgets and understand core business priorities. Outside of work, captaining a 5-a-side football team improves my team coordination and quick decision-making.`,
  title: "Cybersecurity Engineer",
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

export const djagaExperiencesEN: Experience[] = [
  {
    id: "exp-1",
    user_id: "user-djaga",
    title: "Cybersecurity Engineer (Work-Study)",
    company: "Thales LAS France",
    location: "Rungis, France",
    start_date: "2023-09-01",
    end_date: "2026-09-01",
    is_current: false,
    description: `Governance, Risk, and Compliance (GRC)

- Conducted ISO 27001 gap analyses (Annex A.5 and A.8) alongside a senior engineer by interviewing technical staff, scoring maturity levels, and gathering audit evidence.

- Modeled attack scenarios for team tools in Agile Risk Manager using EBIOS RM and MITRE ATT&CK frameworks.

- Automated Linux virtual machine hardening with OpenSCAP and Ansible based on strict security baselines such as DISA STIG.

- Mapped authentication flows (SSO / Active Directory) on Confluence and SonarQube architecture diagrams to support security approval by Corporate IT.


DevSecOps & Pipeline Security

- Built "Faulty Projects," a quality-assurance GitLab CI/CD pipeline designed to test the reliability of security scanners (Semgrep, SonarQube, Grype, GitLab DepScan, ClamAV) and prevent false positives and false negatives.

- Deployed an isolated Secure Runner on Kubernetes to safely test intentionally vulnerable Python and Java code across three severity tiers (clean, standard, high), forwarding scan results to DefectDojo.

- Co-deployed DefectDojo via GitLab CI/CD to centralize security alerts, enabling DevOps and InfoSec teams to prioritize critical and high-severity vulnerabilities.


Cloud, Automation & Access Reviews

- Developed an on-demand Python pipeline (using Azure ARM and MS Graph APIs) that generates a GitLab Pages dashboard to inventory cloud assets, track FinOps costs, and provide audit evidence for ISO compliance.

- Created a Python script that exports the team's 100+ GitLab access tokens into an Excel report (listing owner, origin group, and expiration dates) to simplify access reviews and revoke unused credentials.


Agile Project Management

- Delivered end-to-end projects (Faulty Projects, Azure inventory) following the team's two-week Agile Scrum sprints.

- Wrote Epics and User Stories in Jira and maintained up-to-date technical documentation in Confluence.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/thales.png",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-ukm",
    user_id: "user-djaga",
    title: "AI Research Assistant",
    company: "Universiti Kebangsaan Malaysia (UKM)",
    location: "Bangi, Malaysia",
    start_date: "2025-07-01",
    end_date: "2025-10-31",
    is_current: false,
    description: `- Co-authored a 12-criterion theoretical framework to evaluate the quality, security, and reliability of AI-Warisan, a sovereign Malay large language model.

- Structured the evaluation grid across four core dimensions (Core Capabilities, Safety & Alignment, Transparency & Monitoring, and Operational Performance) using ISO/IEC 42001 and NIST AI RMF standards.

- Defined security testing methods—including Red Teaming, prompt injection resistance, and API security audits—while collaborating in English with local researchers.

- Published these findings as a co-author in the proceedings of the ICONI 2025 international conference in Okinawa, Japan.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/ukm.png",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-2",
    user_id: "user-djaga",
    title: "Store Manager",
    company: "Pallavi",
    location: "Saint-Denis, Réunion Island",
    start_date: "2023-06-01",
    end_date: "2023-08-31",
    is_current: false,
    description: `- Managed daily store operations, including revenue tracking, cash register reconciliation, and in-store promotions.

- Scheduled staff shifts and managed inventory levels to prevent stockouts.

- Monitored the sales floor and customer behavior to prevent security incidents and ensure smooth operations.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/pallavi.webp",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-3",
    user_id: "user-djaga",
    title: "Administrative and HR Assistant",
    company: "Mutex",
    location: "Châtillon, France",
    start_date: "2022-06-01",
    end_date: "2022-09-30",
    is_current: false,
    description: `- Audited over 1,000 insurance files for documentary compliance by systematically verifying signatures, dates, and supporting records.

- Followed up with policyholders via email and phone to collect missing documents and resolve non-compliant files.

- Supported daily HR administration and payroll operations in a strictly regulated environment.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/mutex.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "exp-4",
    user_id: "user-djaga",
    title: "Event Coordinator and Youth Leader",
    company: "Centre Social l'Amandier",
    location: "Vigneux-sur-Seine, France",
    start_date: "2020-06-01",
    end_date: "2021-08-31",
    is_current: false,
    description: `- Organized municipal events for children from end to end, managing logistics, vendor coordination, and allocated budgets.

- Designed and led educational workshops tailored to different age groups.`,
    achievements: null,
    technologies: null,
    logo_url: "images/logos/amandier.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaEducationsEN: Education[] = [
  {
    id: "edu-1",
    user_id: "user-djaga",
    degree: "Master's-level Engineering Degree — Specialization in Networks and Security",
    school: "Efrei Paris",
    field_of_study: "Networks and Security",
    start_date: "2023-09-01",
    end_date: "2026-06-30",
    is_current: false,
    location: "Villejuif, France",
    description: `Cybersecurity and compliance: ISO-based risk and audit management, secure architecture, vulnerability analysis, cyber defense and offense, cloud security, network security, pentesting, ethical hacking, and applied modern cryptography.

Systems, infrastructure and cloud: AWS deployment (subnets, multi-zone VLANs, S3), enterprise secure architectures (DNS, LDAP, Apache, DHCP), Linux and Windows administration, network supervision and quality of service, virtualization, databases, and container orchestration (Docker, Kubernetes).

DevOps and software development: complete CI/CD pipelines (Jenkins, GitLab), delivery management, multitasking programming, and development in C/C++ and web technologies.

Soft skills and business mindset: management, negotiation, interpersonal communication for project leaders, storytelling and rhetoric, innovation and marketing, political science, and professional English (Public Speaking, Business Communication, Debating).`,
    grade: null,
    logo_url: "images/logos/efrei.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "edu-2",
    user_id: "user-djaga",
    degree: "Bachelor's degree in Mathematics, Computer Science and Social Sciences (MIASHS)",
    school: "Université Paris 1 Panthéon-Sorbonne",
    field_of_study: "Mathematics, Computer Science and Social Sciences",
    start_date: "2020-09-01",
    end_date: "2023-06-30",
    is_current: false,
    location: "Paris, France",
    description: `Two completed years of the MIASHS Bachelor's program at Université Paris 1 Panthéon-Sorbonne, before joining the engineering program at Efrei Paris in September 2023.

Applied mathematics: mathematical cryptography, probability theory and statistics.

Algebra and numerical computation: data manipulation, vector calculus and resolution of complex systems.

Economics and analysis: macroeconomic theory (Keynes, Adam Smith) and written analyses of market dynamics.`,
    grade: null,
    logo_url: "images/logos/paris1.jpg",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaProjectsEN: Project[] = [
  {
    id: "proj-faulty-thales",
    user_id: "user-djaga",
    name: "DevSecOps Initiative - Faulty Projects (Thales) · January – August 2026",
    description: `→ Led an Agile test pipeline (Jira, two-week sprints) from end to end to verify the accuracy of the team's security scanners.
→ Isolated test runs inside a dedicated Kubernetes Secure Runner to evaluate Python and Java code across three vulnerability tiers (clean, standard, high).
→ Triggered parallel scans (Semgrep, SonarQube, Grype, GitLab DepScan, ClamAV) and centralized results in DefectDojo to eliminate false positives and false negatives.`,
    url_demo: null,
    url_github: null,
    url_image: null,
    project_icon: "ShieldAlert",
    order: 1,
    technologies: ["DevSecOps", "Agile", "Kubernetes", "GitLab CI"],
    features: ["Automated Scanning", "Orchestration", "Isolated Environment"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-portfolia",
    user_id: "user-djaga",
    name: "Functional & GRC Auditor - Portfolia.fr · January – March 2026",
    description: `→ Coordinated a five-person team to audit the SaaS platform Portfolia.fr against ISO 27017 and OWASP ASVS standards.
→ Led executive interviews, verified compliance evidence, and consolidated 20 security findings, including 8 critical vulnerabilities.
→ Delivered an executive readout to leadership, translating technical flaws (such as missing MFA and insecure JWT storage) into concrete legal and financial business risks.`,
    url_demo: "https://portfolia.fr",
    url_github: null,
    url_image: null,
    project_icon: "ClipboardCheck",
    order: 2,
    technologies: ["GRC", "Security Audit", "ISO 27017", "OWASP ASVS"],
    features: ["Risk Mapping", "Functional Audit", "Infra Recommendations"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-mimirian",
    user_id: "user-djaga",
    name: "Project Manager - Mimirian Platform · October 2025 – February 2026",
    description: `→ Led the product design of Mimirian, a platform built to centralize investigation data for law enforcement as a French alternative to Palantir.
→ Defined the product roadmap around digital sovereignty (protecting sensitive data from extraterritorial laws), go-to-market strategy, and institutional partnerships.`,
    url_demo: null,
    url_github: null,
    url_image: null,
    project_icon: "Shield",
    order: 3,
    technologies: ["Management", "Strategy", "Digital Sovereignty"],
    features: ["Project Management", "Blind Alert Design", "Launch Strategy"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-al-warisan",
    user_id: "user-djaga",
    name: "Co-Author and Research Assistant - \"AI-Warisan\" Project · July – October 2025",
    description: `→ Designed a 12-criterion evaluation framework for a sovereign Malaysian LLM using ISO/IEC 42001 and NIST AI RMF standards.
→ Defined robustness and cybersecurity testing protocols (Red Teaming, prompt injection) and co-published the research paper at the ICONI 2025 conference.`,
    url_demo: "https://iconi.org/program_book",
    url_github: "/docs/projects/iconi2025-program.pdf",
    url_image: null,
    project_icon: "Brain",
    order: 4,
    technologies: ["AI", "Research", "Governance", "ISO 42001"],
    features: ["Scientific Writing", "International Collaboration", "ICONI 2025 Presentation"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-entrepreneuriat",
    user_id: "user-djaga",
    name: "Entrepreneurship & Digital Commerce · 2019 & 2022",
    description: `→ Launched and managed two independent businesses: an online jewelry store (€500 revenue) and Vel Express, an on-demand food delivery service (€1,000 revenue).
→ Handled budgeting, supply sourcing, daily logistics, and customer relations from end to end.`,
    url_demo: "/docs/projects/menu-vel-express.pdf",
    url_github: null,
    url_image: null,
    project_icon: "Briefcase",
    order: 5,
    technologies: ["Operations", "Marketing", "Budgeting"],
    features: ["Business Creation", "Sales Management", "Digital Marketing"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
];

export const djagaSkillsEN: Skill[] = [
  // 🛡️ Cybersecurity and Governance
  { id: "skill-1", user_id: "user-djaga", name: "Governance, Risk and Compliance (GRC)", category: "Cybersecurity and Governance" },
  { id: "skill-2", user_id: "user-djaga", name: "Cybersecurity", category: "Cybersecurity and Governance" },
  { id: "skill-3", user_id: "user-djaga", name: "ISO 27001 / 27017", category: "Cybersecurity and Governance" },
  { id: "skill-4", user_id: "user-djaga", name: "OWASP ASVS", category: "Cybersecurity and Governance" },
  { id: "skill-5", user_id: "user-djaga", name: "MITRE ATT&CK", category: "Cybersecurity and Governance" },
  { id: "skill-6", user_id: "user-djaga", name: "Cyber Kill Chain", category: "Cybersecurity and Governance" },
  { id: "skill-7", user_id: "user-djaga", name: "Threat Modeling", category: "Cybersecurity and Governance" },
  { id: "skill-8", user_id: "user-djaga", name: "Linux Hardening (OpenSCAP)", category: "Cybersecurity and Governance" },
  { id: "skill-9", user_id: "user-djaga", name: "Malware Analysis (Sandbox)", category: "Cybersecurity and Governance" },

  // ⚙️ DevSecOps and Pipelines
  { id: "skill-10", user_id: "user-djaga", name: "DevSecOps", category: "DevSecOps and Pipelines" },
  { id: "skill-11", user_id: "user-djaga", name: "GitLab CI/CD", category: "DevSecOps and Pipelines" },
  { id: "skill-12", user_id: "user-djaga", name: "DefectDojo", category: "DevSecOps and Pipelines" },
  { id: "skill-13", user_id: "user-djaga", name: "Semgrep", category: "DevSecOps and Pipelines" },
  { id: "skill-14", user_id: "user-djaga", name: "SonarQube", category: "DevSecOps and Pipelines" },
  { id: "skill-15", user_id: "user-djaga", name: "Grype", category: "DevSecOps and Pipelines" },
  { id: "skill-16", user_id: "user-djaga", name: "GitLab DepScan", category: "DevSecOps and Pipelines" },
  { id: "skill-17", user_id: "user-djaga", name: "ClamAV", category: "DevSecOps and Pipelines" },

  // ☁️ Cloud and Infrastructure
  { id: "skill-18", user_id: "user-djaga", name: "AWS", category: "Cloud and Infrastructure" },
  { id: "skill-19", user_id: "user-djaga", name: "Azure", category: "Cloud and Infrastructure" },
  { id: "skill-21", user_id: "user-djaga", name: "Kubernetes", category: "Cloud and Infrastructure" },
  { id: "skill-22", user_id: "user-djaga", name: "Networking", category: "Cloud and Infrastructure" },
  { id: "skill-23", user_id: "user-djaga", name: "Asset Management", category: "Cloud and Infrastructure" },

  // 💻 Development and Data
  { id: "skill-24", user_id: "user-djaga", name: "Python", category: "Development and Data" },
  { id: "skill-25", user_id: "user-djaga", name: "Bash", category: "Development and Data" },
  { id: "skill-26", user_id: "user-djaga", name: "YAML", category: "Development and Data" },
  { id: "skill-28", user_id: "user-djaga", name: "AI and Machine Learning Foundations", category: "Development and Data" },
  { id: "skill-29", user_id: "user-djaga", name: "Prompt Engineering and AI-augmented Development", category: "Development and Data" },

  // 🗂️ Agile & Project Management
  { id: "skill-pm-1", user_id: "user-djaga", name: "Agile / Scrum", category: "Agile & Project Management" },
  { id: "skill-pm-2", user_id: "user-djaga", name: "Jira", category: "Agile & Project Management" },
  { id: "skill-pm-3", user_id: "user-djaga", name: "Sprint Planning & Backlog Management", category: "Agile & Project Management" },
  { id: "skill-pm-4", user_id: "user-djaga", name: "User Stories & Epics Authoring", category: "Agile & Project Management" },
  { id: "skill-pm-5", user_id: "user-djaga", name: "Milestone-driven Delivery", category: "Agile & Project Management" },
  { id: "skill-pm-6", user_id: "user-djaga", name: "Deadline & Scope Management", category: "Agile & Project Management" },
  { id: "skill-pm-7", user_id: "user-djaga", name: "Confluence (Documentation)", category: "Agile & Project Management" },

  // 🎯 Soft Skills
  { id: "skill-30", user_id: "user-djaga", name: "Project Management", category: "Management & Soft Skills" },
  { id: "skill-32", user_id: "user-djaga", name: "Technical Popularization", category: "Management & Soft Skills" },
  { id: "skill-33", user_id: "user-djaga", name: "Interpersonal Intelligence", category: "Management & Soft Skills" },
  { id: "skill-34", user_id: "user-djaga", name: "Intercultural Adaptability", category: "Management & Soft Skills" },
  { id: "skill-38", user_id: "user-djaga", name: "Marketing and Commercial Strategy", category: "Management & Soft Skills" },
];

export const djagaLanguagesEN: Language[] = [
  { id: "l1", user_id: "user-djaga", name: "French", level: "Native", code: "fr", created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "l2", user_id: "user-djaga", name: "English", level: "Fluent", code: "en", created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "l3", user_id: "user-djaga", name: "Tamil", level: "Native Speaker", code: "ta", created_at: new Date().toISOString(), updated_at: new Date().toISOString() },
  { id: "l4", user_id: "user-djaga", name: "Spanish", level: "Beginner (Understanding)", code: "es", created_at: new Date().toISOString(), updated_at: new Date().toISOString() }
];

export const djagaCertificationsEN: Certification[] = [
  {
    id: "cert-1",
    user_id: "user-djaga",
    name: "Stormshield Certification",
    issuer: "Stormshield",
    date_obtained: "2024",
    url: "/docs/certifications/Certification Stormshield.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cert-2",
    user_id: "user-djaga",
    name: "TOEIC Listening and Reading",
    issuer: "ETS",
    date_obtained: "2024",
    url: "/docs/certifications/TOEIC-2024.pdf",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "cert-3",
    user_id: "user-djaga",
    name: "MOOC GdP - Project Management",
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

export const djagaInterestsEN = [
  {
    id: "int-1",
    user_id: "user-djaga",
    icon: "🌍",
    name: "History, Geography and Geopolitics",
    description: "A real obsession. I like to pull on the thread. Learning that Alaska went from Russia to the United States for 7.2 million dollars, and I am off for a two-hour deep dive into the territorial reshuffles of the 19th century. That curiosity shapes how I approach almost any subject: trace the causes before judging the effects.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-2",
    user_id: "user-djaga",
    icon: "✈️",
    name: "Travel and Cultural Discovery",
    description: "Over twenty countries so far, with one clear goal: setting foot on every continent. Travel is my favorite way of learning. Understanding a culture from within, through conversations, food, scents. Far more telling than any book.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-3",
    user_id: "user-djaga",
    icon: "🚀",
    name: "Entrepreneurship and Digital Marketing",
    description: "I love building things, launching projects, seeing if they take off. Two ventures already (online store, on-demand food service), with their wins and their hard lessons. I am now upskilling in digital marketing to build something more solid next time.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-4",
    user_id: "user-djaga",
    icon: "⚽",
    name: "Football",
    description: "Captain of a 5-a-side team, I play every week. It is my own time, but it is also where I practice very concrete things: organizing, motivating, making a call in two seconds when everything is moving fast. What works on the pitch tends to work in the office too.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-5",
    user_id: "user-djaga",
    icon: "🚗",
    name: "Cars and Perfumery",
    description: "Two worlds I am discovering through their aesthetics. The design of a car, its lines, the way it occupies space. The bottle of a fragrance, its olfactive composition, the balance between a top note and a base. These are worlds where beauty is built with real craftsmanship, and that is what draws me in.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  }
];

export const djagaConfigEN: PortfolioConfig = {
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
  metadata: { version: 1 }
};
