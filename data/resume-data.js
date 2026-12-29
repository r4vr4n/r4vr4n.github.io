/**
 * Consolidated resume data
 * Single source of truth for all resume content
 */

export const RESUME_DATA = {
  // =========================================
  // Personal Information
  // =========================================
  personalInfo: {
    name: "Rajeev Ranjan",
    title: "Full-Stack Engineer (Frontend-focused)",
    contact: {
      email: "rajeevranjan19@outlook.com",
      phone: "+91 7543898325",
      location: "Bengaluru, KA, India (IST)",
      linkedin: "https://www.linkedin.com/in/r4vr4n",
      github: "https://github.com/r4vr4n",
    },
  },

  // =========================================
  // Professional Summary
  // =========================================
  summary:
    "Senior full-stack engineer, 6+ years building <strong>React</strong>, <strong>TypeScript</strong> & <strong>Next.js</strong> apps on <strong>Node.js</strong> & <strong>Python (FastAPI)</strong> with <strong>PostgreSQL</strong> & <strong>MongoDB</strong>. Ships real-time UIs, dashboards, 3D maps & LLM features, plus REST APIs, design systems, a11y, testing & CI/CD.",

  // =========================================
  // Work Experience
  // =========================================
  workExperience: [
    {
      company: "Appiness Interactive",
      companyUrl: "https://www.appinessworld.com/",
      client: "Teragonia",
      clientUrl: "https://teragonia.com/",
      position: "Senior Software Developer",
      period: "08/2025 - Present",
      location: "Bengaluru · On-site",
      description:
        "Placed with Teragonia to build Data Modeling Autopilot (DMA), an LLM-powered platform that turns 10k+ raw Snowflake tables into a reviewed Kimball/dbt star schema, part of Teragonia's AI operating system, Astradis.",
      responsibilities: [
        "Engineered DMA's data-model graph editor in <strong>React Flow + ELK.js</strong> with real-time cursors & comments over <strong>WebSockets</strong> (Centrifugo).",
        "Cut p95 drag latency 333ms to &lt;100ms & worst frame 8.9s to 2.1s on 50-node graphs via <strong>Zustand</strong> selectors & render isolation.",
        "Developed human-in-the-loop approval UIs for 10,000+ tables on <strong>TanStack Query & Virtual</strong>, driven by <strong>Temporal</strong> workflows.",
        "Shipped <strong>FastAPI</strong> & <strong>PostgreSQL</strong> features (atomic Excel import over SSE, reports, Auth0 OAuth, RBAC) & led a REST API redesign.",
        "Split <strong>Playwright</strong> E2E into 6 parallel <strong>GitHub Actions</strong> jobs, removed a 3.5-min CI wait & hit 100 Lighthouse accessibility.",
      ],
    },
    {
      company: "DashClicks",
      companyUrl: "https://www.dashclicks.com",
      position: "Senior Frontend Engineer",
      period: "11/2024 - 06/2025",
      location: "Remote",
      description:
        "DashClicks is a white-label marketing & fulfillment platform for digital agencies.",
      responsibilities: [
        "Delivered the client & admin <strong>activity feed</strong> end to end (React, <strong>Node.js/Express</strong>, <strong>MongoDB</strong>): 18 event types, filters & infinite scroll.",
        "Migrated server state from <strong>Redux Toolkit</strong> to <strong>React Query</strong> with typed hooks & a query-key registry, removing duplicate API calls.",
        "Created <strong>DCTable</strong> on <strong>TanStack Table & Virtual</strong> (server pagination, sorting, resizing, virtual scroll), reused app-wide.",
        "Integrated an <strong>LLM</strong>-powered rephrase action into a <strong>Lexical</strong> rich-text editor in production.",
        "Cut a chat-widget bundle 40% in vanilla JS; set up an <strong>Nx</strong> monorepo, <strong>Cypress</strong> E2E & CI checks saving ~8 hrs/week.",
      ],
    },
    {
      company: "Reconect.ai",
      companyUrl: "https://www.reconect.ai",
      position: "Senior Frontend Developer (Contract)",
      period: "08/2024 - 11/2024",
      location: "Bengaluru · On-site",
      description:
        "Early-stage fintech startup automating debt collection over digital channels, using conversation context to drive follow-ups.",
      responsibilities: [
        "Owned the <strong>React</strong> frontend of a debt-collection app; built campaign management saving ops 20+ hrs/week of manual setup.",
        "Developed <strong>Recharts</strong> analytics dashboards on recovery & collection performance; added <strong>Playwright</strong> E2E for critical flows.",
      ],
    },
    {
      company: "Zeitview",
      companyUrl: "https://www.zeitview.com",
      position: "Senior Frontend Developer",
      period: "03/2022 - 08/2024",
      location: "Remote",
      description:
        "Led two web products for Zeitview's drone-based asset inspection: the internal Analysis Tool & Construction Monitoring, which gives clients site progress & actionable items.",
      responsibilities: [
        "Architected the <strong>Analysis Tool</strong> from scratch as sole engineer, replacing external tools; led 3 interns & ran technical interviews.",
        "Rewrote <strong>Construction Monitoring</strong> in 6 months as a modular <strong>React & TypeScript</strong> app, replacing 500+ line useEffects.",
        "Rendered <strong>LiDAR</strong> 3D terrain in <strong>CesiumJS</strong> with flood analysis, map measurement & 360° panoramas (<strong>krpano</strong>).",
        "Shipped live <strong>Mapbox</strong> comments with @mentions & notifications; promoted from Junior to Senior within a year.",
        "Automated deploys via CI/CD pipelines & preview environments; shipped <strong>Docker</strong> apps on <strong>AWS</strong> (EC2, S3).",
      ],
    },
    {
      company: "Estate Protocol",
      companyUrl: "https://www.estateprotocol.com",
      position: "Frontend Engineer",
      period: "06/2021 - 02/2022",
      location: "Remote",
      description:
        "Blockchain real estate platform where users list, bid on & stake in properties to earn revenue.",
      responsibilities: [
        "Launched a token airdrop end to end (<strong>Node.js</strong>, <strong>Web3.js</strong>); 2,000+ users claimed via MetaMask & Coinbase Wallet.",
        "Developed the property marketplace full-stack in <strong>Next.js</strong> & Node.js (listing, bidding, staking) & a 90+ Lighthouse site.",
      ],
    },
    {
      company: "Solytics Partners",
      companyUrl: "https://www.solytics-partners.com",
      position: "Software Developer (Intern to Full-time)",
      period: "09/2020 - 06/2021",
      location: "Remote",
      description:
        "Analytics & fraud-detection software for banks. Joined as an intern in Sept 2020; converted to full-time in Feb 2021.",
      responsibilities: [
        "Delivered 8 core modules of <strong>Nimbus Duo</strong> (bank fraud detection) in <strong>React</strong>, <strong>Redux Saga</strong> & <strong>Plotly.js</strong>; built an inventory MVP in 2 weeks.",
      ],
    },
  ],

  // =========================================
  // Skills (Categorized)
  // =========================================
  skills: {
    "Languages & UI": [
      "TypeScript",
      "JavaScript (ES6+)",
      "Python",
      "SQL",
      "HTML5",
      "CSS3",
      "SCSS",
      "Tailwind CSS",
      "Material UI",
      "Mantine",
      "Responsive Design",
    ],
    Frontend: [
      "React (16–19)",
      "Next.js (SSR/SSG)",
      "Redux Toolkit",
      "Zustand",
      "TanStack Query/Table/Virtual",
      "React Router",
      "React Hook Form",
      "Formik",
    ],
    "UI & Visualization": [
      "Framer Motion",
      "React Flow",
      "ELK.js",
      "CesiumJS",
      "Mapbox",
      "Recharts",
      "Plotly.js",
      "React-Konva",
      "Monaco",
      "Web Workers",
    ],
    Backend: [
      "Node.js",
      "Express",
      "FastAPI",
      "REST APIs",
      "GraphQL",
      "WebSockets",
      "Temporal",
      "Microservices",
      "Pydantic",
    ],
    "Databases & Auth": [
      "PostgreSQL",
      "MongoDB",
      "Redis",
      "Neo4j",
      "Snowflake",
      "SQLAlchemy",
      "Alembic",
      "OAuth2 (Auth0, Okta)",
      "JWT",
      "RBAC",
    ],
    Testing: [
      "Jest",
      "Vitest",
      "React Testing Library",
      "Playwright",
      "Cypress",
      "pytest",
      "Storybook",
    ],
    "DevOps & Cloud": [
      "Git",
      "GitHub Actions",
      "CI/CD",
      "Docker",
      "AWS (EC2, S3, Lambda)",
      "Vercel",
      "Nx",
      "Vite",
      "Webpack",
      "Sentry",
      "Jira",
      "Figma",
    ],
    "AI & Practices": [
      "LLM APIs",
      "Claude Code",
      "GitHub Copilot",
      "WCAG (a11y)",
      "i18n",
      "Core Web Vitals",
      "Agile/Scrum",
      "Code Review",
      "System Design",
    ],
  },

  // =========================================
  // Education
  // =========================================
  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Biju Patnaik University of Technology",
      location: "Bhubaneswar, India",
      period: "03/2015 - 03/2019",
    },
  ],

  // =========================================
  // Certifications
  // =========================================
  certifications: [
    {
      name: "Certified MERN Stack Developer",
      issuer: "AttainU - Online Bootcamp",
      period: "07/2019 - 05/2020",
      id: "AUFS004052",
      url: "https://drive.google.com/file/d/1nXaNlu_RY5WGe2-9mIHVXUFUOnAGRBme/view",
      location: "Bengaluru, India",
    },
  ],
}
