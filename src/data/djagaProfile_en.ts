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
  bio: `I am a cybersecurity engineer (Efrei Paris) who enjoys problems where technology and organization meet: figuring out what blocks a team, then building what unblocks it.

Over three years of work-study at Thales LAS, I took charge of the security of a DevOps team: pipelines that test security scanners, an on-demand Azure inventory, monitoring alerts, machine hardening. I was the daily link between the developers, the architect and the Cybersecurity division.

Outside the company, I took part in the audit of the Portfolia.fr platform as functional auditor, led the design of Mimirian, a French alternative to Palantir, and co-authored a paper at the ICONI 2025 conference after a research internship on AI governance in Malaysia. I am looking for a full-time role where I can keep building, securing and coordinating.`,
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
    description: `Securing the team's environment

- Handled the security of the DevOps team, including monitoring alerts, pipeline hardening and any topic that touched on security, and supported the team through the security accreditation of its entire environment, which was granted, by collecting the required evidence and answering the questions of the people in charge of the approval.


DevSecOps and security pipelines

- Designed "Faulty Projects," a GitLab CI/CD pipeline that checks how reliable the team's security scanners are (Semgrep, SonarQube, Grype, DepScan, ClamAV). It runs the 5 scanners in parallel on 30 intentionally vulnerable projects (6 per scanner, in Python and Java), sorted into three tiers (clean, standard, high), to see whether they miss real flaws or raise false alarms. It runs on a dedicated GitLab runner on Kubernetes, separate from the team's other pipelines, which I deployed in Azure with Terraform from an existing template, pulling the images from Artifactory.

- Co-deployed DefectDojo through GitLab CI/CD. Each scan is recorded with its name and date, and hundreds of GitLab projects send their results to it. The Cyber division uses it to check security, and the DevOps teams and developers fix the critical and high-severity findings first.

- Automated antivirus scanning of an Artifactory repository with a GitLab pipeline that lists and downloads the files, scans them with ClamAV, then sends the report to DefectDojo.


Cloud and access reviews

- Designed an on-demand GitLab CI/CD pipeline in YAML that runs Python scripts querying Azure (ARM and MS Graph APIs) and publishes a browsable inventory of thousands of resources on GitLab Pages (users, groups, DBaaS databases, clusters and landing zones), generated in 5 minutes instead of several days. I deployed the infrastructure hosting this pipeline with Terraform, and the images it uses are pulled from Artifactory. The inventory serves security and cost tracking (FinOps), and supplies inventory evidence to security audits.

- Designed a GitLab CI/CD pipeline in YAML that runs a Python script listing the team's 100+ GitLab access tokens and exports them to Excel (owner, origin group, creation and expiry dates), to find out where they come from and whether they are still used.


Security and compliance

- Ran ISO 27001 gap analyses on 6 controls from categories A.5 (organizational) and A.8 (technological) with a senior engineer. Ran 5 technical interviews with the teams, scored each control on a maturity scale and collected audit evidence.

- Modeled about ten attack scenarios per team tool in Agile Risk Manager, using EBIOS RM and the MITRE ATT&CK framework to describe attacker techniques.

- Hardened about ten Linux virtual machines with OpenSCAP. I picked a DISA STIG profile, measured the gap with the real configuration, then applied the fixes automatically with Ansible.

- Mapped SSO / Active Directory authentication flows (user, application, directory) on 2 architecture diagrams, one per application (Confluence and SonarQube). The architect used them to get access approved by Corporate IT.

- Configured Grafana email alerts on the Velero backups of the team's 12 Kubernetes clusters in Azure (controller down, failed or partial backups) to meet an ISO 27001 requirement.


Project leadership and requirements analysis

- Scoped, designed and took live on my own two tools meeting a need the team expressed: a test bench for the team's security scanners (Faulty Projects) and an inventory of the resources in the Microsoft Azure cloud. For the GitLab tokens review, I defined what had to be collected from the expected deliverable (the Excel export).

- Tested and compared several possible solutions before choosing, to limit risk before going live, then, working in Agile throughout the 3 years, broke each assignment into Epics and User Stories in Jira, tracked at the pace of the team's sprints, with the documentation in Confluence.

- Presented the results of each project to my tutor, the Cyber division and the team, in 4 to 5 presentations to 3 to 5 people, with regular progress updates, and obtained my manager's approval. I notably explained the ISO 27001 gap analysis work so that it was understood and approved.`,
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
    description: `- Co-authored a theoretical framework of 12 criteria to assess the quality, security and reliability of the future Malaysian language model Al Warisan, organized in four dimensions (core capabilities, safety and alignment, transparency, operational performance) and based on ISO/IEC 42001 and NIST AI RMF.

- Defined, in English and with a team of local researchers, the model's security tests (Red Teaming, prompt injection resistance, API audits).

- Co-signed a twenty-page paper in the proceedings of the ICONI 2025 international conference (Okinawa, Japan).`,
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
    description: `- Managed the store day to day by tracking revenue, the cash register, staff schedules and inventory to prevent stockouts, while monitoring the sales floor.`,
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
    description: `- Checked the documentary compliance of 1,000+ insurance files (signatures, dates, supporting records) and followed up with policyholders to resolve non-compliant files.`,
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
    description: `- Organized municipal events for children by handling logistics, vendor coordination and the allocated budget, and led educational workshops.`,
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
    description: `Cybersecurity and compliance: ISO-based risk and audit management, secure architecture, pentesting, cloud and network security.

Systems and cloud: AWS, enterprise architectures (DNS, LDAP, DHCP), Linux and Windows, Docker and Kubernetes.

DevOps and business: CI/CD pipelines (Jenkins, GitLab), project management, negotiation, marketing, professional English.`,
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
    end_date: "2022-06-30",
    is_current: false,
    location: "Paris, France",
    description: `Two completed years of the MIASHS Bachelor's program before joining the engineering program at Efrei Paris in September 2023.

Applied mathematics (cryptography, probability, statistics), algebra and numerical computation, economics and market analysis.`,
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
    description: `→ Designed a GitLab pipeline that runs the team's 5 security scanners (Semgrep, SonarQube, Grype, DepScan, ClamAV) in parallel on 30 intentionally vulnerable projects (6 per scanner, in Python and Java) sorted into three tiers (clean, standard, high), to check that they catch real flaws without false alarms.
→ Set up a dedicated Kubernetes runner, deployed in Azure with Terraform, to run that code safely, separate from the other pipelines. Images are pulled from Artifactory.
→ Centralized the reports in DefectDojo, with the name and date of each scan, for the Cyber and DevOps teams.`,
    url_demo: null,
    url_github: null,
    url_image: null,
    project_icon: "ShieldAlert",
    order: 1,
    technologies: ["DevSecOps", "Agile", "Kubernetes", "Terraform", "Artifactory", "GitLab CI"],
    features: ["Automated Scanning", "Orchestration", "Isolated Environment"],
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: "proj-portfolia",
    user_id: "user-djaga",
    name: "Functional Auditor - Portfolia.fr · January – March 2026",
    description: `→ Audited the SaaS platform Portfolia.fr in a team of five students across 11 control points (ISO 27017 and OWASP ASVS).
→ Ran the interviews with the platform owner and wrote up the field findings, as functional auditor.
→ Found, as a team, 3 critical vulnerabilities (no MFA on admin accounts, JWT stored in localStorage, no login rate limiting) and 3 high-severity ones (CI/CD pipeline without security scans, outdated dependencies, no centralized logs).`,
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
    description: `→ Led the design of Mimirian, a platform that puts investigations in one single tool, as a French alternative to Palantir. The project managed to centralize 2 to 3 investigations.
→ Defined the need around the sovereignty of sensitive data (extraterritorial laws), prepared the launch strategy and approached institutional partners up to the final defense.`,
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
    description: `→ Created and independently ran two businesses: an online jewelry store and the on-demand catering service Vel Express (about €850 in combined revenue).
→ What I took from it: tracking a budget, managing supply and logistics, owning the customer relationship.`,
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
  // Cloud and containers
  { id: "skill-n1", user_id: "user-djaga", name: "Azure", category: "Cloud and containers" },
  { id: "skill-n2", user_id: "user-djaga", name: "AWS", category: "Cloud and containers" },
  { id: "skill-n94", user_id: "user-djaga", name: "Docker", category: "Cloud and containers" },
  { id: "skill-n95", user_id: "user-djaga", name: "Terraform", category: "Cloud and containers" },
  { id: "skill-n4", user_id: "user-djaga", name: "Kubernetes", category: "Cloud and containers" },

  // Systems and virtualization
  { id: "skill-n3", user_id: "user-djaga", name: "Linux", category: "Systems and virtualization" },
  { id: "skill-n100", user_id: "user-djaga", name: "Ubuntu Server", category: "Systems and virtualization" },
  { id: "skill-n101", user_id: "user-djaga", name: "Debian", category: "Systems and virtualization" },
  { id: "skill-n102", user_id: "user-djaga", name: "Apache", category: "Systems and virtualization" },
  { id: "skill-n92", user_id: "user-djaga", name: "VMware", category: "Systems and virtualization" },
  { id: "skill-n93", user_id: "user-djaga", name: "VirtualBox", category: "Systems and virtualization" },

  // CI/CD pipelines
  { id: "skill-n6", user_id: "user-djaga", name: "GitLab CI/CD", category: "CI/CD pipelines" },
  { id: "skill-n96", user_id: "user-djaga", name: "Artifactory", category: "CI/CD pipelines" },

  // Application security tools
  { id: "skill-n7", user_id: "user-djaga", name: "DefectDojo", category: "Application security tools" },
  { id: "skill-n8", user_id: "user-djaga", name: "SonarQube", category: "Application security tools" },
  { id: "skill-n9", user_id: "user-djaga", name: "Semgrep", category: "Application security tools" },
  { id: "skill-n10", user_id: "user-djaga", name: "Grype", category: "Application security tools" },
  { id: "skill-n11", user_id: "user-djaga", name: "GitLab Dependency Scanning", category: "Application security tools" },
  { id: "skill-n12", user_id: "user-djaga", name: "ClamAV", category: "Application security tools" },
  { id: "skill-n110", user_id: "user-djaga", name: "Burp Suite", category: "Application security tools" },

  // Standards and risk analysis
  { id: "skill-n13", user_id: "user-djaga", name: "ISO 27001", category: "Standards and risk analysis" },
  { id: "skill-n15", user_id: "user-djaga", name: "EBIOS RM", category: "Standards and risk analysis" },
  { id: "skill-n16", user_id: "user-djaga", name: "MITRE ATT&CK", category: "Standards and risk analysis" },
  { id: "skill-n17", user_id: "user-djaga", name: "Threat Modeling", category: "Standards and risk analysis" },
  { id: "skill-n18", user_id: "user-djaga", name: "OWASP ASVS", category: "Standards and risk analysis" },

  // Systems security
  { id: "skill-n19", user_id: "user-djaga", name: "OpenSCAP hardening", category: "Systems security" },
  { id: "skill-n21", user_id: "user-djaga", name: "Malware analysis (sandbox)", category: "Systems security" },

  // Scripting and automation
  { id: "skill-n22", user_id: "user-djaga", name: "Python", category: "Scripting and automation" },
  { id: "skill-n23", user_id: "user-djaga", name: "Bash", category: "Scripting and automation" },
  { id: "skill-n24", user_id: "user-djaga", name: "Ansible", category: "Scripting and automation" },

  // Monitoring
  { id: "skill-n92", user_id: "user-djaga", name: "Grafana", category: "Monitoring" },

  // AI
  { id: "skill-n25", user_id: "user-djaga", name: "Machine Learning", category: "AI" },
  { id: "skill-n26", user_id: "user-djaga", name: "Prompt engineering", category: "AI" },
  { id: "skill-n91", user_id: "user-djaga", name: "Scientific research", category: "AI" },

  // Agile and project management
  { id: "skill-n27", user_id: "user-djaga", name: "Agile / Scrum", category: "Agile and project management" },
  { id: "skill-n28", user_id: "user-djaga", name: "Jira", category: "Agile and project management" },
  { id: "skill-n29", user_id: "user-djaga", name: "Confluence", category: "Agile and project management" },

  // Soft skills
  { id: "skill-n30", user_id: "user-djaga", name: "Technical communication", category: "Soft skills" },
  { id: "skill-n31", user_id: "user-djaga", name: "Team coordination", category: "Soft skills" },
  { id: "skill-n32", user_id: "user-djaga", name: "Intercultural adaptability", category: "Soft skills" },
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
    name: "MOOC GdP - Project Management",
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

export const djagaInterestsEN = [
  {
    id: "int-1",
    user_id: "user-djaga",
    icon: "🌍",
    name: "History, Geography and Geopolitics",
    description: "A real obsession. I like to pull on the thread: learning that Alaska went from Russia to the United States for $7.2 million sends me into two hours of reading. It taught me to look for causes before judging effects.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-2",
    user_id: "user-djaga",
    icon: "✈️",
    name: "Travel and Cultural Discovery",
    description: "Over twenty countries so far, with the goal of setting foot on every continent. Travel is my favorite way to learn: understanding a culture from the inside, through conversations and food.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-3",
    user_id: "user-djaga",
    icon: "🚀",
    name: "Entrepreneurship and Digital Marketing",
    description: "I like building projects and seeing if they take off. Two ventures launched (online shop, on-demand catering), with their wins and their struggles. I am now training in digital marketing.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-4",
    user_id: "user-djaga",
    icon: "⚽",
    name: "Football",
    description: "Captain of a 5-a-side team, I play every week. It is where I practice organizing, motivating and deciding fast. What works on the pitch often works at the office.",
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString()
  },
  {
    id: "int-5",
    user_id: "user-djaga",
    icon: "🚗",
    name: "Cars and Perfumery",
    description: "Two worlds I approach through their aesthetics: the lines of a car, the balance of top and base notes in a perfume. Beauty there demands real rigor, and that is what draws me.",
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
    cv_url: "/docs/cv/CV_Djaganadane_Mourougayane_EN.pdf",
    hero_bio: "I lead technical projects from scoping to go-live, with a solid foundation in cloud and security.",
    hero_badge_visible: true,
    hero_badge_text: "Open to a permanent role",
    about_headline: "I turn a need into a technical solution that is tested and delivered",
    hero_stats: [
      { value: "3", label: "Years at Thales LAS", sublabel: "Work-study" },
      { value: "1", label: "International publication", sublabel: "ICONI 2025" }
    ]
  }
};
