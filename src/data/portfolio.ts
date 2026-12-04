/**
 * ============================================================================
 * SINGLE SOURCE OF TRUTH
 * ----------------------------------------------------------------------------
 * Every string rendered on this site comes from this file.
 *
 * RULES OBSERVED
 *  - No invented employers, clients, awards, publications, statistics or URLs.
 *  - Project capabilities are taken from the public repository READMEs
 *    (github.com/shivesh979) and from the documented project results.
 *  - `github` / `demo` are null when no verified public URL exists. Components
 *    must render an honest "not published" state instead of a dead link.
 *  - Counts shown in the metrics rail are derived from the arrays in this file
 *    so they can never drift from the underlying data.
 * ============================================================================
 */

export const profile = {
  name: "Shivesh Vishwakarma",
  monogram: "SV",
  roles: ["AI Engineer", "Full Stack Developer", "Generative AI"],
  professionalTitle: "AI Engineer | Full Stack Developer | Generative AI",
  headline:
    "Building intelligent applications by combining full-stack engineering, machine learning, and Generative AI.",
  subheadline:
    "I design the whole system around the model — interfaces, APIs, data layers and the AI logic in between.",
  location: "Mumbai, Maharashtra, India",
  email: "shiveshvishwakarma71@gmail.com",
  phone: "+91 8318207371",
  phoneHref: "+918318207371",
  github: "https://github.com/shivesh979",
  githubHandle: "shivesh979",
  linkedin: "https://www.linkedin.com/in/shivesh-vishwakarma-b85731331/",
  availability: "Open to Software Engineering & AI/ML roles",
  availabilityNote: "B.E. Computer Science Engineering · Expected July 2027",
  languages: ["English", "Hindi"],
  softSkills: [
    "Problem Solving",
    "Analytical Thinking",
    "Team Collaboration",
    "Communication",
    "Adaptability",
  ],
} as const;

/* -------------------------------------------------------------------------- */
/* Education                                                                  */
/* -------------------------------------------------------------------------- */

export const education = {
  institute: "G. V. Acharya Institute of Engineering and Technology",
  degree: "Bachelor of Engineering",
  field: "Computer Science Engineering",
  university: "University of Mumbai",
  location: "Mumbai, Maharashtra, India",
  graduation: "July 2027",
  graduationLabel: "Expected July 2027",
  cgpa: 8.01,
  cgpaOutOf: 10,
  duration: "2023 — 2027",
} as const;

export const coreSubjects = [
  "Data Structures & Algorithms",
  "Object Oriented Programming",
  "Database Management Systems",
  "Operating Systems",
  "Computer Networks",
] as const;

/* -------------------------------------------------------------------------- */
/* Skills — categories exactly as declared, no invented proficiency levels    */
/* -------------------------------------------------------------------------- */

export type SkillGroup = {
  id: string;
  label: string;
  index: string;
  blurb: string;
  items: readonly string[];
};

export const skillGroups: readonly SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    index: "01",
    blurb: "Languages used for logic, data work and backend services.",
    items: ["Python", "C", "JavaScript", "SQL"],
  },
  {
    id: "frontend",
    label: "Frontend",
    index: "02",
    blurb: "Interface layer — component composition, state and build tooling.",
    items: ["HTML5", "CSS3", "React.js", "Vite"],
  },
  {
    id: "backend",
    label: "Backend & Database",
    index: "03",
    blurb: "Services, API contracts and persistence.",
    items: ["Node.js", "Express.js", "MySQL", "MongoDB", "REST APIs"],
  },
  {
    id: "ai",
    label: "AI / ML",
    index: "04",
    blurb: "Modelling, data pipelines, LLM orchestration and agent design.",
    items: [
      "Machine Learning",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Generative AI",
      "LLMs",
      "Agentic AI",
    ],
  },
  {
    id: "tools",
    label: "Tools",
    index: "05",
    blurb: "Day-to-day engineering and API workflow.",
    items: ["Git", "GitHub", "VS Code", "Postman"],
  },
  {
    id: "core-cs",
    label: "Core CS",
    index: "06",
    blurb: "The fundamentals the frameworks sit on top of.",
    items: [
      "Data Structures & Algorithms",
      "Object Oriented Programming",
      "DBMS",
      "Operating Systems",
      "Computer Networks",
    ],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Experience                                                                 */
/* -------------------------------------------------------------------------- */

export type ExperienceItem = {
  id: string;
  org: string;
  role: string;
  kind: string;
  start: string;
  end: string;
  period: string;
  focus: readonly string[];
  bullets: readonly string[];
  repository: string | null;
};

export const experience: readonly ExperienceItem[] = [
  {
    id: "infosys-springboard",
    org: "Infosys Springboard",
    role: "DeepScout: Open Deep Researcher Framework",
    kind: "Internship · Agentic AI",
    start: "Nov 24, 2025",
    end: "Jan 30, 2026",
    period: "Nov 2025 — Jan 2026",
    focus: ["Agentic AI", "LLMs", "Multi-agent systems", "Research automation"],
    bullets: [
      "Implemented 3+ multi-agent research workflows using the DeepScout open deep-research framework.",
      "Analyzed research automation and intelligent information retrieval workflows powered by multi-agent LLM systems.",
      "Built a technical assignment applying Agentic AI concepts to a research automation use case.",
      "Documented how coordinated AI agents and LLM pipelines can automate multi-step research tasks.",
    ],
    repository: "https://github.com/shivesh979/OpenDeepResearcher-Agentic-LLM-Research-Framework",
  },
  {
    id: "ybi-foundation",
    org: "YBI Foundation",
    role: "Artificial Intelligence & Generative AI Intern",
    kind: "Internship · AI & Generative AI",
    start: "May 2025",
    end: "June 2025",
    period: "May 2025 — June 2025",
    focus: ["Python", "AI/ML", "Generative AI"],
    bullets: [
      "Applied Python and core AI/ML concepts to solve practical problems.",
      "Implemented Generative AI concepts to prototype AI-driven application components.",
      "Explored real-world applications of AI models.",
      "Built project-based assignments focused on AI/Generative AI fundamentals.",
    ],
    repository: null,
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Projects                                                                   */
/* -------------------------------------------------------------------------- */

export type ProjectMetric = {
  label: string;
  value: string;
  note?: string;
};

export type Project = {
  slug: string;
  index: string;
  name: string;
  category: "Machine Learning" | "Generative AI" | "Computer Vision";
  summary: string;
  problem: string;
  solution: string;
  stack: readonly string[];
  features: readonly string[];
  metrics: readonly ProjectMetric[];
  architecture: readonly string[];
  contribution: readonly string[];
  challenges: readonly string[];
  future: readonly string[];
  github: string | null;
  demo: string | null;
  sourceNote: string;
};

export const projects: readonly Project[] = [
  {
    slug: "customer-churn-analysis",
    index: "01",
    name: "Customer Churn Analysis & Retention Master Plan",
    category: "Machine Learning",
    summary:
      "An end-to-end churn prediction system: a Scikit-learn model scores customers, an Express API serves the results, and interactive dashboards turn predictions into retention actions.",
    problem:
      "Teams lose customers without knowing which accounts are at risk, or which behaviours actually drive the churn — so retention effort goes into the wrong customers.",
    solution:
      "A Python model trained with Scikit-learn predicts churn from historical customer data. A Node.js and Express.js REST layer backed by MySQL exposes those predictions, and a React interface renders churn, risk-segmentation and revenue-impact dashboards alongside AI-based retention recommendations.",
    stack: [
      "React.js",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Node.js",
      "Express.js",
      "MySQL",
      "Drizzle ORM",
      "Python",
      "Scikit-learn",
      "Pandas",
      "NumPy",
      "Chart.js",
      "Recharts",
    ],
    features: [
      "Customer churn prediction with a Scikit-learn model",
      "AI-powered retention assistant",
      "Interactive analytics dashboards",
      "Customer risk segmentation",
      "Churn trend and revenue impact analysis",
      "Personalised retention recommendations",
      "Dataset upload and preprocessing pipeline",
      "Secure authentication",
    ],
    metrics: [
      { label: "Prediction accuracy", value: "~90%", note: "Documented project result" },
      { label: "Interactive dashboards", value: "5+", note: "Churn, risk, trends, revenue, AI" },
      { label: "Pipeline", value: "4 stages", note: "React → Express → Python → MySQL" },
    ],
    architecture: [
      "React.js + Vite",
      "Node.js / Express.js REST API",
      "Python ML engine",
      "MySQL + Drizzle ORM",
    ],
    contribution: [
      "Built the churn prediction model with Scikit-learn, Pandas and NumPy.",
      "Designed the React dashboards for churn patterns, risk segments and revenue impact.",
      "Developed the RESTful API in Node.js and Express.js, integrated with MySQL through Drizzle ORM.",
      "Implemented the AI-powered retention recommendations layer.",
    ],
    challenges: [
      "Keeping the Python modelling workflow and the Node.js API layer consistent as the feature set grew.",
      "Turning raw model output into dashboards a non-technical reviewer can actually read.",
    ],
    future: [
      "Add explainable AI so each prediction can be traced back to its drivers.",
      "Add customer lifetime value prediction alongside churn probability.",
    ],
    github: "https://github.com/shivesh979/Churn-Analyzer",
    demo: null,
    sourceNote:
      "Capabilities and stack verified against the public repository README (github.com/shivesh979/Churn-Analyzer).",
  },
  {
    slug: "cortex-ai",
    index: "02",
    name: "Cortex AI Workspace",
    category: "Generative AI",
    summary:
      "A microservices AI workspace with multi-provider chat, retrieval-augmented generation over uploaded documents, vector search, a built-in code editor, and subscription billing.",
    problem:
      "AI capability is normally split across separate tools — chat in one place, documents in another, code in a third — so context is lost between every step of a real task.",
    solution:
      "A React 19 client talks only to an Express API Gateway, which applies auth, CORS, Helmet and Redis rate limiting before proxying to independent Auth, Chat, Agent and Billing services. The Agent service routes requests across several LLM providers, parses uploaded documents, retrieves from a Qdrant vector store, augments answers with Tavily web search, and stores files in S3.",
    stack: [
      "React 19",
      "Vite",
      "Tailwind CSS v4",
      "Redux Toolkit",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Redis",
      "Qdrant",
      "LangChain",
      "LangGraph",
      "Firebase",
      "Razorpay",
      "AWS S3",
      "Monaco Editor",
    ],
    features: [
      "Multi-provider AI chat with model routing",
      "Document analysis and retrieval-augmented generation (RAG)",
      "Qdrant vector embeddings and vector search",
      "Tavily web search augmentation",
      "Built-in Monaco code editor",
      "Conversation history and document management",
      "Firebase authentication (Google, GitHub)",
      "Razorpay subscription and credit billing",
      "API Gateway with Redis rate limiting",
    ],
    metrics: [
      { label: "Backend services", value: "5", note: "Gateway, auth, chat, agent, billing" },
      {
        label: "REST endpoints",
        value: "14",
        note: "Documented in the repository README",
      },
      { label: "LLM providers", value: "4", note: "Google GenAI, Groq, DeepSeek, OpenRouter" },
    ],
    architecture: [
      "React 19 / Vite client",
      "Express API Gateway",
      "Auth · Chat · Agent · Billing services",
      "Qdrant · MongoDB · Redis · S3",
    ],
    contribution: [
      "Built the Express API Gateway with CORS, Helmet, JWT auth middleware and Redis rate limiting.",
      "Implemented the Agent service: model routing via LangChain and LangGraph, file parsing, vector search and web search augmentation.",
      "Wired the React 19 frontend with Redux Toolkit state, routing and the Monaco editor.",
      "Integrated Firebase authentication and Razorpay subscription billing.",
    ],
    challenges: [
      "Keeping one consistent contract across five independently deployed services.",
      "Making retrieval quality usable — chunking, embeddings and prompt assembly all affect the answer.",
    ],
    future: [
      "Containerise every service and orchestrate with Kubernetes.",
      "Move inter-service calls to an async message broker instead of synchronous HTTP.",
    ],
    github: "https://github.com/shivesh979/cortex-ai",
    demo: null,
    sourceNote:
      "Architecture, endpoints and stack verified against the public repository README (github.com/shivesh979/cortex-ai).",
  },
  {
    slug: "smart-attendance-system",
    index: "03",
    name: "Smart Attendance System",
    category: "Computer Vision",
    summary:
      "A computer vision attendance platform: face recognition replaces the register, with separate dashboards for teachers and students.",
    problem:
      "Manual attendance is slow, easy to mis-record, and produces records that are hard to audit later.",
    solution:
      "Python and OpenCV handle face detection and recognition, attendance is logged automatically, records are stored in MySQL, and role-based teacher and student dashboards expose them.",
    stack: ["Python", "OpenCV", "MySQL"],
    features: [
      "Face recognition based identification",
      "Automated attendance logging",
      "Teacher dashboard",
      "Student dashboard",
      "MySQL attendance records",
    ],
    metrics: [
      { label: "Recognition accuracy", value: "95%+", note: "Documented project result" },
      { label: "Manual recording time", value: "−80%", note: "Documented project result" },
    ],
    architecture: [
      "Camera feed",
      "OpenCV recognition",
      "MySQL attendance store",
      "Role-based dashboards",
    ],
    contribution: [
      "Developed the face-recognition attendance pipeline with Python and OpenCV.",
      "Built separate teacher and student dashboards over the same attendance records.",
      "Automated attendance logging and stored the data in MySQL.",
    ],
    challenges: [
      "Holding recognition accuracy up across lighting, angle and crowding variation.",
      "Keeping teacher and student views consistent over one shared record set.",
    ],
    future: [
      "Improve robustness under varied lighting and partial occlusion.",
      "Add reporting and export to both dashboards.",
    ],
    github: null,
    demo: null,
    sourceNote:
      "Documented project build. No public repository or live demo URL has been published yet.",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* AI / ML systems                                                            */
/* -------------------------------------------------------------------------- */

export type AiSystem = {
  id: string;
  index: string;
  title: string;
  discipline: string;
  summary: string;
  signals: readonly string[];
  stack: readonly string[];
  projectSlug: string | null;
};

export const aiSystems: readonly AiSystem[] = [
  {
    id: "churn-model",
    index: "01",
    title: "Churn Prediction & Retention Engine",
    discipline: "Machine Learning",
    summary:
      "A Scikit-learn classifier scores churn risk, and the surrounding Express + MySQL stack turns those scores into ranked retention actions instead of a raw probability.",
    signals: ["Model training", "Risk segmentation", "Retention logic", "Dashboards"],
    stack: ["Python", "Scikit-learn", "Pandas", "NumPy", "Express.js", "MySQL", "React.js"],
    projectSlug: "customer-churn-analysis",
  },
  {
    id: "rag-agent",
    index: "02",
    title: "RAG Agent & Model Routing Layer",
    discipline: "Generative AI",
    summary:
      "An agent service that routes a request to the right LLM provider, parses uploaded documents, retrieves relevant chunks from a Qdrant vector store, and augments the answer with live web search.",
    signals: ["LangChain", "LangGraph", "Vector search", "Multi-provider routing"],
    stack: [
      "LangChain",
      "LangGraph",
      "Qdrant",
      "Google GenAI",
      "Groq",
      "DeepSeek",
      "OpenRouter",
      "Tavily",
    ],
    projectSlug: "cortex-ai",
  },
  {
    id: "multi-agent-research",
    index: "03",
    title: "Multi-Agent Research Workflows",
    discipline: "Agentic AI",
    summary:
      "Three or more coordinated research agents built on the DeepScout open deep-research framework, each handling a step of a multi-stage research task before results are synthesised.",
    signals: [
      "Agent coordination",
      "LLM pipelines",
      "Research automation",
      "Information retrieval",
    ],
    stack: ["Python", "Agentic AI", "LLMs", "DeepScout"],
    projectSlug: null,
  },
  {
    id: "face-recognition",
    index: "04",
    title: "Face Recognition Attendance Pipeline",
    discipline: "Computer Vision",
    summary:
      "An OpenCV recognition pipeline that turns a camera feed into structured attendance rows in MySQL, removing the manual register entirely.",
    signals: ["Face detection", "Recognition", "Automated logging", "Role-based dashboards"],
    stack: ["Python", "OpenCV", "MySQL"],
    projectSlug: "smart-attendance-system",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* AI system architecture — verified reference architecture of Cortex AI        */
/* -------------------------------------------------------------------------- */

export type ArchitectureLayer = {
  index: string;
  layer: string;
  role: string;
  detail: string;
  tech: readonly string[];
};

export const architectureLayers: readonly ArchitectureLayer[] = [
  {
    index: "01",
    layer: "User",
    role: "Interface consumer",
    detail:
      "The person asking the question. Everything below exists to answer this one input well and fast.",
    tech: ["Browser"],
  },
  {
    index: "02",
    layer: "Application",
    role: "Product surface",
    detail:
      "React client holding chat, documents, code editor and analytics views, with routing and client state.",
    tech: ["React 19", "Vite", "Redux Toolkit", "Tailwind CSS v4", "Monaco Editor"],
  },
  {
    index: "03",
    layer: "API Gateway",
    role: "Single controlled entry point",
    detail:
      "One Express service every request passes through. Applies CORS, Helmet, JWT auth and Redis rate limiting, then proxies to the right service.",
    tech: ["Node.js", "Express.js", "Redis"],
  },
  {
    index: "04",
    layer: "AI / Agent Layer",
    role: "Orchestration",
    detail:
      "Routes to a model, assembles the prompt, decides whether retrieval or web search is needed, and streams the answer back.",
    tech: ["LangChain", "LangGraph", "Multer", "PDFKit", "PptxGenJS"],
  },
  {
    index: "05",
    layer: "Model",
    role: "Generation",
    detail:
      "Several LLM providers behind one interface, so routing can be a product decision rather than a hard dependency.",
    tech: ["Google GenAI", "Groq", "DeepSeek", "OpenRouter", "Tavily"],
  },
  {
    index: "06",
    layer: "Data / Tools",
    role: "Grounding",
    detail:
      "Where the answer is anchored: vector embeddings for retrieval, object storage for files, relational stores for business data.",
    tech: ["Qdrant", "MongoDB", "MySQL", "AWS S3", "Firebase", "Razorpay"],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Certifications                                                             */
/* -------------------------------------------------------------------------- */

export type Certification = {
  id: string;
  name: string;
  issuer: string;
  year: string;
  focus: string;
  credential: string;
  credentialId?: string;
  verifyUrl?: string;
  /** Key into the Vite asset manifest — renders the certificate image if present. */
  assetKey: "certOracle" | "certIbm";
  topics: readonly string[];
};

export const certifications: readonly Certification[] = [
  {
    id: "oracle-ai-foundations",
    name: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    issuer: "Oracle",
    year: "2025",
    focus: "Cloud AI service fundamentals and machine learning workflows on OCI.",
    credential: "Oracle Cloud Infrastructure 2025 AI Foundations Associate",
    credentialId: "102454205OCI25AICFA",
    assetKey: "certOracle",
    topics: ["OCI", "AI Foundations", "ML on cloud", "Generative AI"],
  },
  {
    id: "ibm-data-analysis-python",
    name: "Data Analysis with Python",
    issuer: "IBM Developer Skills Network",
    year: "2025",
    focus: "Data analysis workflow in Python: loading, cleaning, exploring and visualising data.",
    credential: "Data Analysis with Python — IBM Developer Skills Network",
    credentialId: "c2fcf24fac7d422a96e8986a8f251269",
    verifyUrl: "https://courses.cognitiveclass.ai/certificates/c2fcf24fac7d422a96e8986a8f251269",
    assetKey: "certIbm",
    topics: ["Python", "Pandas", "NumPy", "Data analysis"],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Research                                                                    */
/* -------------------------------------------------------------------------- */

export type Publication = {
  title: string;
  authors: readonly string[];
  authorRole: string;
  journal: string;
  volume: string;
  issue: string;
  date: string;
  issn: string;
  reference: string;
  abstract: string;
  contributions: readonly { index: string; title: string; detail: string }[];
  benchmark: readonly { model: string; accuracy: string; rocAuc: string; proposed: boolean }[];
};

export const publications: readonly Publication[] = [
  {
    title: "Customer Churn Analysis: Prevention Tactics and Retention Masterplan",
    authors: [
      "Saurabh Kumar Mishra",
      "Shivesh Vishwakarma",
      "Priyanshu Vishwakarma",
      "Patole Vrunda",
      "Prof. Shalaka Patkar",
    ],
    authorRole: "Co-author",
    journal:
      "International Research Journal of Modernization in Engineering Technology and Science",
    volume: "Vol. 08",
    issue: "Issue 04",
    date: "April 2026",
    issn: "e-ISSN 2582-5208",
    reference: "IRJMETS-V8-I4-2026",
    abstract:
      "A machine learning-based customer churn analysis and retention system integrating gradient-boosted prediction, feature attribution, a risk-based retention strategy engine, conversational AI, and an interactive visualization dashboard.",
    contributions: [
      {
        index: "01",
        title: "Prediction model",
        detail:
          "A gradient-boosted classifier trained for high-precision identification of customers at churn risk.",
      },
      {
        index: "02",
        title: "Feature attribution",
        detail:
          "SHAP-based explainability so each risk score can be traced back to the factors that produced it.",
      },
      {
        index: "03",
        title: "Risk tiering",
        detail:
          "Customers are segmented into High Risk, Medium Risk and Low Risk bands so retention effort is prioritised.",
      },
      {
        index: "04",
        title: "Retention strategy engine",
        detail:
          "Maps the drivers behind each risk score to specific retention interventions and outreach actions.",
      },
      {
        index: "05",
        title: "Conversational layer",
        detail:
          "Lets non-technical stakeholders query customer risk profiles in natural language instead of reading raw scores.",
      },
      {
        index: "06",
        title: "Visualization dashboard",
        detail:
          "Executive-level visibility into churn drivers, revenue loss trends and strategy effectiveness.",
      },
    ],
    benchmark: [
      { model: "Gradient boosting (proposed)", accuracy: "91.3%", rocAuc: "0.923", proposed: true },
      { model: "Random Forest", accuracy: "86.4%", rocAuc: "0.897", proposed: false },
      { model: "Logistic Regression", accuracy: "79.6%", rocAuc: "0.831", proposed: false },
    ],
  },
] as const;

export type Exploration = {
  index: string;
  title: string;
  context: string;
  detail: string;
  tags: readonly string[];
};

export const explorations: readonly Exploration[] = [
  {
    index: "01",
    title: "Multi-agent research automation",
    context: "Infosys Springboard · DeepScout",
    detail:
      "Implemented three or more multi-agent research workflows on an open deep-research framework, and documented how coordinated agents and LLM pipelines can automate multi-step research tasks end to end.",
    tags: ["Agentic AI", "LLM pipelines", "Research automation"],
  },
  {
    index: "02",
    title: "Retrieval-augmented generation in production shape",
    context: "Cortex AI · Agent service",
    detail:
      "Grounded model output in a Qdrant vector store rather than relying on parametric memory alone, with document parsing, embeddings and retrieval assembled before every prompt.",
    tags: ["RAG", "Vector search", "LangChain"],
  },
  {
    index: "03",
    title: "Explainable churn prediction",
    context: "Co-authored research · IRJMETS 2026",
    detail:
      "Applied feature attribution to a churn model so predictions are auditable — a risk score is only useful in a business setting if the reason behind it is visible.",
    tags: ["Explainable AI", "SHAP", "Scikit-learn"],
  },
] as const;

/* -------------------------------------------------------------------------- */
/* GitHub — static, verified from the public API                              */
/* -------------------------------------------------------------------------- */

export type Repository = {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
  license: string | null;
  fork: boolean;
  updated: string;
  featured: boolean;
};

export const repositories: readonly Repository[] = [
  {
    name: "cortex-ai",
    url: "https://github.com/shivesh979/cortex-ai",
    description:
      "Microservices AI workspace — multi-provider chat, RAG with vector search, agent service, auth and billing.",
    language: "JavaScript",
    stars: 0,
    license: null,
    fork: false,
    updated: "Sep 2026",
    featured: true,
  },
  {
    name: "Churn-Analyzer",
    url: "https://github.com/shivesh979/Churn-Analyzer",
    description:
      "AI-powered customer churn prediction, prevention and retention platform with analytics dashboards.",
    language: "TypeScript",
    stars: 2,
    license: "MIT",
    fork: false,
    updated: "Sep 2026",
    featured: true,
  },
  {
    name: "OpenDeepResearcher-Agentic-LLM-Research-Framework",
    url: "https://github.com/shivesh979/OpenDeepResearcher-Agentic-LLM-Research-Framework",
    description:
      "Open deep-researcher framework used for the Infosys Springboard multi-agent research work.",
    language: "Python",
    stars: 0,
    license: "MIT",
    fork: true,
    updated: "Jan 2026",
    featured: true,
  },
  {
    name: "CapacityConnect-QuizPlatform",
    url: "https://github.com/shivesh979/CapacityConnect-QuizPlatform",
    description: null,
    language: "TypeScript",
    stars: 1,
    license: null,
    fork: false,
    updated: "Sep 2026",
    featured: false,
  },
  {
    name: "secure-file-encrypter",
    url: "https://github.com/shivesh979/secure-file-encrypter",
    description: null,
    language: "JavaScript",
    stars: 0,
    license: null,
    fork: false,
    updated: "Mar 2026",
    featured: false,
  },
  {
    name: "geAI.com",
    url: "https://github.com/shivesh979/geAI.com",
    description: null,
    language: "Python",
    stars: 0,
    license: null,
    fork: false,
    updated: "Sep 2025",
    featured: false,
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Achievements — derived, never authored by hand                             */
/* -------------------------------------------------------------------------- */

export type Achievement = {
  label: string;
  value: string;
  detail: string;
  href: string | null;
};

/**
 * Every number here is computed from the arrays in this file, so the rail can
 * never drift from the underlying records. Nothing is hand-written, and no
 * figure appears that is not backed by a project, internship, credential or
 * publication listed on this site.
 */
export const achievements: readonly Achievement[] = [
  {
    label: "AI internships",
    value: String(experience.length),
    detail: experience.map((item) => item.org).join(" · "),
    href: "#experience",
  },
  {
    label: "Verified certifications",
    value: String(certifications.length),
    detail: certifications.map((item) => item.issuer).join(" · "),
    href: "#certifications",
  },
  {
    label: "Co-authored publications",
    value: String(publications.length),
    detail: publications
      .map((item) => `${item.journal.split(" ").slice(0, 1).join("")} ${item.date}`)
      .join(" · "),
    href: "#research",
  },
  {
    label: "End-to-end systems",
    value: String(projects.length),
    detail: "Machine learning, generative AI and computer vision",
    href: "#projects",
  },
  {
    label: "Public repositories",
    value: String(repositories.filter((repo) => !repo.fork).length),
    detail: `github.com/${profile.githubHandle}`,
    href: profile.github,
  },
  {
    label: "Cumulative CGPA",
    value: String(education.cgpa),
    detail: `B.E. Computer Science Engineering · ${education.university}`,
    href: "#education",
  },
] as const;

/* -------------------------------------------------------------------------- */
/* Navigation                                                                 */
/* -------------------------------------------------------------------------- */

export type NavLink = {
  label: string;
  href: `#${string}`;
  /** Short label used in the mobile sheet and the scroll progress rail. */
  short: string;
};

export const navLinks: readonly NavLink[] = [
  { label: "Home", href: "#home", short: "Home" },
  { label: "About", href: "#about", short: "About" },
  { label: "Skills", href: "#skills", short: "Skills" },
  { label: "Experience", href: "#experience", short: "Exp" },
  { label: "Projects", href: "#projects", short: "Work" },
  { label: "AI Lab", href: "#ai-lab", short: "AI Lab" },
  { label: "Research", href: "#research", short: "Research" },
  { label: "Education", href: "#education", short: "Edu" },
  { label: "Contact", href: "#contact", short: "Contact" },
] as const;

/** Ids observed for the active-section indicator, in document order. */
export const sectionIds = [
  "home",
  "about",
  "skills",
  "experience",
  "projects",
  "ai-lab",
  "assistant",
  "research",
  "education",
  "certifications",
  "achievements",
  "github",
  "contact",
] as const;

/** Every registered section, used by the footer jump grid and the 404 page. */
export const sectionIndex: readonly {
  id: string;
  index: string;
  label: string;
  summary: string;
}[] = [
  { id: "about", index: "01", label: "About", summary: "Background and focus areas" },
  { id: "skills", index: "02", label: "Skills", summary: "Technologies by layer" },
  { id: "experience", index: "03", label: "Experience", summary: "AI internships" },
  { id: "projects", index: "04", label: "Projects", summary: "End-to-end systems" },
  { id: "ai-lab", index: "05", label: "AI Lab", summary: "AI systems and architecture" },
  { id: "assistant", index: "06", label: "Assistant", summary: "Query this portfolio" },
  { id: "research", index: "07", label: "Research", summary: "Publication and exploration" },
  { id: "education", index: "08", label: "Education", summary: "Degree and coursework" },
  { id: "certifications", index: "09", label: "Certifications", summary: "Verified credentials" },
  { id: "achievements", index: "10", label: "Achievements", summary: "Verified record" },
  { id: "github", index: "11", label: "Code", summary: "Repositories and presence" },
  { id: "contact", index: "12", label: "Contact", summary: "Get in touch" },
] as const;

/* -------------------------------------------------------------------------- */
/* Hero system status readout                                                 */
/* -------------------------------------------------------------------------- */

export const systemStatus = [
  { layer: "Frontend", state: "ONLINE" },
  { layer: "Backend", state: "ONLINE" },
  { layer: "AI / ML", state: "ACTIVE" },
  { layer: "GenAI", state: "ACTIVE" },
  { layer: "APIs", state: "ONLINE" },
  { layer: "Database", state: "CONNECTED" },
] as const;

export const tickerItems = [
  "REACT.JS",
  "NODE.JS",
  "EXPRESS.JS",
  "PYTHON",
  "SCIKIT-LEARN",
  "PANDAS",
  "NUMPY",
  "MYSQL",
  "MONGODB",
  "REST APIS",
  "GENERATIVE AI",
  "LLMS",
  "AGENTIC AI",
  "OPENCV",
  "LANGCHAIN",
  "RAG",
] as const;
