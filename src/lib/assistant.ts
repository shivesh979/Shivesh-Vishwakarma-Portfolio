/**
 * ============================================================================
 * PORTFOLIO ASSISTANT — knowledge layer
 * ----------------------------------------------------------------------------
 * A deterministic intent matcher over the static records in
 * `src/data/portfolio.ts`. It is NOT a language model and it makes no network
 * request: every string it can return is composed here, at build time, from
 * data that is already rendered on the page.
 *
 * DESIGN CONSTRAINTS
 *  - No API keys, no client-side model calls, no third-party inference.
 *  - No invented facts. An intent can only restate what a record contains.
 *  - Unmatched queries degrade to a real answer with real suggestions rather
 *    than inventing one.
 * ============================================================================
 */

import {
  aiSystems,
  certifications,
  education,
  experience,
  profile,
  projects,
  publications,
  repositories,
  skillGroups,
} from "@/data/portfolio";

/** A single fact line inside a reply. `label` is monospace metadata. */
export type AnswerRow = {
  label: string;
  value: string;
  /** Optional section id, so a row can double as a jump target. */
  href?: string;
  hrefLabel?: string;
};

export type Answer = {
  /** One-sentence framing shown above the rows. */
  lead: string;
  rows: AnswerRow[];
  /** Follow-up prompts offered after this answer. */
  follow: string[];
};

type Intent = {
  id: string;
  /** Lowercased tokens. A query is matched by weighted overlap. */
  keywords: readonly string[];
  /** Tokens worth double weight (e.g. "stack" inside "tech stack"). */
  strong?: readonly string[];
  build: () => Answer;
};

/* -------------------------------------------------------------------------- */
/* Shared fragments — derived, never hand-typed                               */
/* -------------------------------------------------------------------------- */

const allTech = Array.from(new Set(projects.flatMap((project) => project.stack))).sort();

const publishedRepos = repositories.filter((repo) => !repo.fork);

/** The strongest projects, ordered as in `projects` — no separate ranking. */
const headlineProjects = projects
  .filter((project) => project.github !== null)
  .map((project) => `${project.name} — ${project.stack.slice(0, 4).join(", ")}`);

const roleLine = profile.roles.join(" · ");

/* -------------------------------------------------------------------------- */
/* Intents                                                                     */
/* -------------------------------------------------------------------------- */

const INTENTS: readonly Intent[] = [
  {
    id: "identity",
    keywords: [
      "who",
      "about",
      "him",
      "his",
      "name",
      "introduce",
      "bio",
      "summary",
      "yourself",
      "shivesh",
      "cv",
    ],
    strong: ["who is", "about shivesh", "tell me about"],
    build: () => ({
      lead: `${profile.name} is a ${roleLine.toLowerCase()} based in ${profile.location}.`,
      rows: [
        { label: "Role", value: roleLine, href: "#home" },
        {
          label: "Focus",
          value: "Full stack systems built around ML, Generative AI and agentic AI",
        },
        {
          label: "Education",
          value: `${education.degree} · ${education.institute}`,
          href: "#education",
        },
        { label: "Graduation", value: education.graduationLabel },
        { label: "CGPA", value: `${education.cgpa} / ${education.cgpaOutOf}` },
        { label: "Status", value: profile.availability },
      ],
      follow: [
        "What technologies does he use?",
        "Show me his AI projects",
        "How can I contact him?",
      ],
    }),
  },
  {
    id: "skills",
    keywords: [
      "tech",
      "technologies",
      "technology",
      "stack",
      "skills",
      "skill",
      "tools",
      "language",
      "languages",
      "framework",
      "frameworks",
      "library",
      "react",
      "node",
      "python",
      "sql",
      "mongo",
      "mysql",
      "express",
      "database",
      "databases",
      "backend",
      "frontend",
      "devops",
      "cloud",
    ],
    strong: [
      "tech stack",
      "what technologies",
      "what technology",
      "which technologies",
      "his skills",
      "what skills",
      "which skills",
      "skills",
    ],
    build: () => ({
      lead: `The stack is organised by layer. ${skillGroups.length} categories, ${allTech.length} distinct technologies across the projects.`,
      rows: skillGroups.map((group) => ({
        label: group.label,
        value: group.items.join(" · "),
        href: "#skills",
      })),
      follow: [
        "What is his strongest project?",
        "Show me his AI projects",
        "What are his certifications?",
      ],
    }),
  },
  {
    id: "ai-projects",
    keywords: [
      "ai",
      "ml",
      "machine",
      "learning",
      "genai",
      "generative",
      "llm",
      "llms",
      "agent",
      "agentic",
      "rag",
      "vision",
      "opencv",
      "model",
      "models",
      "lab",
      "data",
      "science",
    ],
    strong: ["ai projects", "ai project", "ml projects", "machine learning", "show me his ai"],
    build: () => ({
      lead: `${aiSystems.length} AI systems, spanning classical machine learning, Generative AI, agentic AI and computer vision.`,
      rows: [
        ...aiSystems.map((system) => ({
          label: system.discipline,
          value: `${system.title} — ${system.stack.slice(0, 5).join(", ")}`,
          href: system.projectSlug ? `/projects/${system.projectSlug}` : "#ai-lab",
        })),
        {
          label: "Architecture",
          value: "User → Application → API Gateway → AI/Agent layer → Model → Data/Tools",
          href: "#ai-lab",
        },
      ],
      follow: [
        "Show me his strongest projects",
        "What internships has he done?",
        "What is his tech stack?",
      ],
    }),
  },
  {
    id: "projects",
    keywords: [
      "project",
      "projects",
      "build",
      "builds",
      "built",
      "made",
      "work",
      "portfolio",
      "code",
      "app",
      "apps",
      "application",
      "applications",
      "system",
      "systems",
      "repo",
      "github",
      "source",
      "demo",
      "churn",
      "cortex",
      "attendance",
    ],
    strong: [
      "show me his projects",
      "his projects",
      "strongest project",
      "what has he built",
      "github repos",
      "his repositories",
      "open source",
      "source code",
    ],
    build: () => ({
      lead: `${projects.length} end-to-end systems. ${publishedRepos.length} public repositories under github.com/${profile.githubHandle}.`,
      rows: [
        ...projects.map((project) => ({
          label: project.category,
          value: project.name,
          href: `/projects/${project.slug}`,
        })),
        ...repositories
          .filter((repo) => repo.description)
          .map((repo) => ({
            label: repo.language ?? "Code",
            value: repo.name,
          })),
      ],
      follow: [
        "What technologies does he use?",
        "What internships has he done?",
        "How can I contact him?",
      ],
    }),
  },
  {
    id: "experience",
    keywords: [
      "experience",
      "internship",
      "internships",
      "work",
      "company",
      "companies",
      "infosys",
      "springboard",
      "ybi",
      "deepscout",
      "research",
      "framework",
      "role",
      "roles",
      "job",
      "jobs",
      "hire",
    ],
    strong: [
      "internships",
      "work experience",
      "where has he worked",
      "his internship",
      "his internships",
      "his experience",
      "where did he intern",
      "where did he work",
      "internship at",
      "did he do an internship",
    ],
    build: () => ({
      lead: `${experience.length} internships in AI, Generative AI and Agentic AI.`,
      rows: experience.map((item) => ({
        label: item.period,
        value: `${item.org} — ${item.role}`,
        href: "#experience",
      })),
      follow: ["Show me his AI projects", "What is his tech stack?", "What has he published?"],
    }),
  },
  {
    id: "research",
    keywords: [
      "research",
      "publication",
      "publications",
      "paper",
      "papers",
      "journal",
      "published",
      "author",
      "coauthor",
      "co-author",
      "write",
      "writing",
      "academic",
      "exploration",
      "explorations",
      "thesis",
    ],
    strong: [
      "publications",
      "research papers",
      "has he published",
      "his research",
      "research work",
      "tell me about research",
      "the paper",
      "his paper",
      "his publication",
      "publication",
    ],
    build: () => ({
      lead:
        publications.length > 0
          ? `${publications.length} co-authored publication, plus documented technical exploration.`
          : "No peer-reviewed publications. Documented technical exploration instead.",
      rows: publications.map((item) => ({
        label: item.date,
        value: `${item.title} — ${item.journal} (${item.authorRole})`,
        href: "#research",
      })),
      follow: ["What is his education?", "Show me his AI projects", "What are his certifications?"],
    }),
  },
  {
    id: "education",
    keywords: [
      "education",
      "degree",
      "college",
      "university",
      "school",
      "student",
      "study",
      "studying",
      "cgpa",
      "marks",
      "graduation",
      "graduate",
      "course",
      "subjects",
      "dsp",
    ],
    strong: ["where did he study", "his cgpa", "education"],
    build: () => ({
      lead: `${education.degree} in ${education.field}, ${education.institute}, ${education.university}.`,
      rows: [
        { label: "Institute", value: education.institute, href: "#education" },
        { label: "University", value: education.university },
        { label: "Duration", value: education.duration },
        { label: "Graduation", value: education.graduationLabel },
        { label: "CGPA", value: `${education.cgpa} / ${education.cgpaOutOf}` },
        {
          label: "Core CS",
          value: "DSA · OOP · DBMS · Operating Systems · Computer Networks",
        },
      ],
      follow: [
        "What internships has he done?",
        "What is his tech stack?",
        "What are his certifications?",
      ],
    }),
  },
  {
    id: "certifications",
    keywords: [
      "certification",
      "certifications",
      "certificate",
      "certificates",
      "certified",
      "credential",
      "credentials",
      "oracle",
      "oci",
      "ibm",
      "course",
      "badge",
    ],
    strong: ["certifications", "certificates", "any certifications"],
    build: () => ({
      lead: `${certifications.length} verified certifications.`,
      rows: certifications.map((item) => ({
        label: item.issuer,
        value: item.name,
        href: "#certifications",
      })),
      follow: ["What is his education?", "Show me his AI projects", "How can I contact him?"],
    }),
  },
  {
    id: "resume",
    keywords: ["resume", "cv", "pdf", "curriculum", "vitae", "download"],
    strong: [
      "his resume",
      "show resume",
      "view resume",
      "download resume",
      "his cv",
      "curriculum vitae",
    ],
    build: () => ({
      lead: `${profile.name}'s resume is available as a downloadable PDF and an interactive CV page.`,
      rows: [
        {
          label: "Resume page",
          value: "Preview the PDF or read the structured CV",
          href: "/resume",
          hrefLabel: "open →",
        },
        {
          label: "Education",
          value: `${education.degree} (${education.field}) · CGPA ${education.cgpa}/${education.cgpaOutOf}`,
          href: "#education",
        },
        {
          label: "Experience",
          value: experience.map((item) => `${item.org} (${item.period})`).join(" · "),
          href: "#experience",
        },
        {
          label: "Contact",
          value: `${profile.email} · ${profile.phone}`,
          href: "#contact",
        },
      ],
      follow: [
        "Show me his AI projects",
        "What technologies does Shivesh use?",
        "How can I contact Shivesh?",
      ],
    }),
  },
  {
    id: "contact",
    keywords: [
      "contact",
      "email",
      "mail",
      "phone",
      "call",
      "reach",
      "message",
      "hire",
      "hiring",
      "recruiter",
      "connect",
      "talk",
      "available",
      "availability",
      "mumbai",
      "location",
      "where",
    ],
    strong: [
      "contact",
      "how do i reach",
      "get in touch",
      "email address",
      "phone number",
      "his email",
      "his phone",
      "his mobile",
      "his linkedin",
      "his github",
      "github profile",
      "linkedin profile",
      "where is he based",
      "where is he located",
      "where does he live",
      "is he available",
    ],
    build: () => ({
      lead: `${profile.name} is based in ${profile.location}. ${profile.availability}.`,
      rows: [
        { label: "Email", value: profile.email, href: "#contact" },
        { label: "Phone", value: profile.phone },
        { label: "Location", value: profile.location },
        { label: "LinkedIn", value: "linkedin.com/in/shivesh-vishwakarma", href: "#github" },
        { label: "GitHub", value: `github.com/${profile.githubHandle}`, href: "#github" },
        {
          label: "Resume",
          value: "View online or download the PDF",
          href: "/resume",
          hrefLabel: "open →",
        },
      ],
      follow: [
        "Show me his strongest projects",
        "What is his tech stack?",
        "What internships has he done?",
      ],
    }),
  },
  {
    id: "achievements",
    keywords: [
      "achievement",
      "achievements",
      "award",
      "awards",
      "accomplishment",
      "record",
      "track",
      "milestone",
      "how many",
    ],
    strong: ["achievements", "awards", "how many projects"],
    build: () => ({
      lead: "Everything below is counted directly from the records on this site.",
      rows: [
        {
          label: "Internships",
          value: `${experience.length} — ${experience.map((i) => i.org).join(", ")}`,
          href: "#achievements",
        },
        {
          label: "Projects",
          value: `${projects.length} — ML, Generative AI, computer vision`,
          href: "#achievements",
        },
        {
          label: "Certifications",
          value: `${certifications.length} — ${certifications.map((c) => c.issuer).join(", ")}`,
          href: "#achievements",
        },
        {
          label: "Publications",
          value: `${publications.length} — co-authored`,
          href: "#achievements",
        },
        { label: "Repositories", value: `${publishedRepos.length} public`, href: "#achievements" },
      ],
      follow: [
        "What is his tech stack?",
        "How can I contact him?",
        "What internships has he done?",
      ],
    }),
  },
];

/* -------------------------------------------------------------------------- */
/* Matching                                                                    */
/* -------------------------------------------------------------------------- */

const FALLBACK: Answer = {
  lead: "I can only answer from the verified records on this page. Try one of these.",
  rows: [
    {
      label: "Stack",
      value: `${allTech.length} technologies across ${skillGroups.length} layers`,
      href: "#skills",
    },
    { label: "Projects", value: `${projects.length} end-to-end systems`, href: "#projects" },
    { label: "Experience", value: `${experience.length} AI internships`, href: "#experience" },
    { label: "Contact", value: profile.email, href: "#contact" },
  ],
  follow: [
    "What technologies does he use?",
    "Show me his AI projects",
    "What internships has he done?",
    "How can I contact him?",
  ],
};

const normalise = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9+#.\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

/* -------------------------------------------------------------------------- */
/* Entity pre-pass                                                               */
/* -------------------------------------------------------------------------- */

/**
 * Questions that *name* a specific project, internship or paper need to be
 * answered from that record, not from the nearest keyword bucket. The generic
 * `strong` phrases ("tell me about", "who is") outweigh any keyword overlap, so
 * "tell me about the churn project" would otherwise be answered with a bio.
 *
 * Matching is done on distinctive tokens taken from the records themselves, with
 * filler words removed. Nothing is invented: every field rendered here is read
 * straight off the record.
 */

const FILLER = new Set([
  "a",
  "about",
  "an",
  "and",
  "any",
  "are",
  "as",
  "at",
  "be",
  "build",
  "built",
  "can",
  "could",
  "describe",
  "detail",
  "details",
  "did",
  "do",
  "does",
  "explain",
  "for",
  "from",
  "give",
  "has",
  "have",
  "he",
  "her",
  "his",
  "how",
  "i",
  "in",
  "is",
  "it",
  "its",
  "me",
  "more",
  "of",
  "on",
  "please",
  "project",
  "projects",
  "say",
  "she",
  "show",
  "some",
  "tell",
  "that",
  "the",
  "their",
  "them",
  "there",
  "these",
  "they",
  "this",
  "to",
  "us",
  "was",
  "what",
  "whats",
  "when",
  "where",
  "which",
  "who",
  "why",
  "will",
  "with",
  "work",
  "works",
  "you",
  "your",
]);

/** Distinctive lowercase tokens for a record, filler removed. */
function keywordsOf(...values: readonly string[]): string[] {
  const tokens = new Set<string>();
  for (const value of values) {
    for (const token of normalise(value).split(" ")) {
      // 2+ chars keeps "ai"/"ml" but drops "c", "a", stray punctuation
      if (token.length > 1 && !FILLER.has(token)) tokens.add(token);
    }
  }
  return [...tokens];
}

type Entity = {
  kind: "project" | "experience" | "publication";
  /** Human label, also used to detect a fully-spelled-out name. */
  label: string;
  tokens: readonly string[];
  build: () => Answer;
};

const escapeRe = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Matches a term on word boundaries at both ends.
 *
 * The closing guard is a lookahead rather than `\b` so that terms ending in a
 * non-word character still match — `\b` after the `+` in "c++" would demand a
 * word character next and never fire. Without the closing guard "framework"
 * would match "frameworks" and "ai" would match "email" or "said".
 */
const wordRegex = (term: string) => new RegExp(`\\b${escapeRe(term)}(?![\\w-])`, "i");

const hasToken = (text: string, token: string) => wordRegex(token).test(text);

const ENTITIES: readonly Entity[] = [
  ...projects.map((project) => ({
    kind: "project" as const,
    label: project.name,
    tokens: keywordsOf(project.name, project.slug.replace(/-/g, " "), project.category),
    build: (): Answer => ({
      lead: project.summary,
      rows: [
        { label: "Category", value: project.category, href: "#projects" },
        { label: "Stack", value: project.stack.join(" · ") },
        {
          label: "Case study",
          value: "Read the full breakdown",
          href: `/projects/${project.slug}`,
        },
        ...(project.github
          ? [
              {
                label: "Code",
                value: `github.com/${profile.githubHandle}/${project.github.split("/").pop()}`,
              },
            ]
          : []),
      ],
      follow: [
        "Show me his strongest projects",
        "What technologies does he use?",
        "What internships has he done?",
      ],
    }),
  })),
  ...experience.map((item) => ({
    kind: "experience" as const,
    label: item.org,
    tokens: keywordsOf(item.org, item.role),
    build: (): Answer => ({
      lead: `${item.role} at ${item.org}, ${item.period}.`,
      rows: [
        { label: "Organisation", value: item.org, href: "#experience" },
        { label: "Role", value: item.role },
        { label: "Period", value: item.period },
        { label: "Focus", value: item.focus.join(" · ") },
      ],
      follow: [
        "What internships has he completed?",
        "Show me his AI projects",
        "How can I contact Shivesh?",
      ],
    }),
  })),
  ...publications.map((paper) => ({
    kind: "publication" as const,
    label: paper.title,
    tokens: keywordsOf(paper.title, paper.journal, paper.reference, paper.issn),
    build: (): Answer => ({
      lead: `Co-authored paper published in ${paper.journal}, ${paper.date}.`,
      rows: [
        { label: "Title", value: paper.title, href: "#research" },
        { label: "Journal", value: paper.journal },
        { label: "Published", value: `${paper.date} · ${paper.reference}` },
        { label: "Author role", value: paper.authorRole },
        { label: "Authors", value: paper.authors.join(", ") },
        {
          label: "Contributions",
          value: paper.contributions.map((part) => part.title).join(" · "),
        },
      ],
      follow: [
        "What is his tech stack?",
        "Show me his AI projects",
        "What certifications does he have?",
      ],
    }),
  })),
];

/** Tokens that name exactly one record, e.g. "irjmets", "ybi", "cortex". */
const uniqueTokens = (() => {
  const docs = new Map<string, number>();
  for (const entity of ENTITIES) {
    for (const token of new Set(entity.tokens)) docs.set(token, (docs.get(token) ?? 0) + 1);
  }
  return new Set([...docs].filter(([, count]) => count === 1).map(([token]) => token));
})();

/**
 * How identifying a record is for this query.
 *
 * Longer tokens count for more ("churn" beats "ai"), and a token that names
 * only one record on the whole site counts for more again, so a single
 * "irjmets" or "ybi" is enough on its own.
 */
function entityScore(text: string, entity: Entity): number {
  let score = 0;
  for (const token of entity.tokens) {
    if (!hasToken(text, token)) continue;
    score += token.length > 4 ? 3 : 2;
    if (uniqueTokens.has(token)) score += 3;
  }
  return score;
}

/**
 * The single best-matching named record, or null.
 *
 * A record qualifies when the query spells out its whole name, hits two of its
 * tokens, or hits a token that only it carries. Exclusivity is judged among the
 * records still in play, so "churn" is decisive once the paper has been ruled
 * out — but stays ambiguous while both the project and the paper are eligible.
 */
function matchEntity(text: string): Answer | null {
  // The churn project and the churn paper share most of their wording, so what
  // kind of thing is being asked about decides between them before scoring. The
  // paper is only a candidate when the question is actually about writing.
  const wantsPublication =
    /\b(paper|papers|publication|publications|journal|abstract|issn|volume|issue|research)\b/.test(
      text,
    );

  const pool = ENTITIES.filter((entity) => wantsPublication || entity.kind !== "publication");

  const candidates = pool
    .map((entity) => ({ entity, hits: entity.tokens.filter((token) => hasToken(text, token)) }))
    .filter((entry) => entry.hits.length > 0);

  // Which tokens point at exactly one remaining record.
  const owner = new Map<string, number>();
  for (const entry of candidates) {
    for (const token of new Set(entry.hits)) owner.set(token, (owner.get(token) ?? 0) + 1);
  }

  let best: { entity: Entity; score: number } | null = null;

  for (const { entity, hits } of candidates) {
    const wholeName = normalise(entity.label)
      .split(" ")
      .every((word) => text.includes(word));
    const decisive = hits.length >= 2 || hits.some((token) => owner.get(token) === 1);

    if (!wholeName && !decisive) continue;

    const score = entityScore(text, entity);
    if (best === null || score > best.score) best = { entity, score };
  }

  return best ? best.entity.build() : null;
}

/**
 * Answers a query.
 *
 * A named record wins outright: "tell me about the churn project" is answered
 * from that project, not from the nearest keyword bucket. Otherwise the query
 * is scored against every intent — multi-word keywords score higher than single
 * tokens so "tech stack" beats a stray "tech" match, and an exact `strong`
 * phrase wins outright. Ties resolve to the earliest intent, which keeps the
 * ordering of `INTENTS` meaningful.
 */
export function resolveIntent(query: string): Answer {
  const text = normalise(query);
  if (!text) return FALLBACK;

  const entity = matchEntity(text);
  if (entity) return entity;

  let best: { intent: Intent; score: number } | null = null;

  for (const intent of INTENTS) {
    let score = 0;

    for (const phrase of intent.strong ?? []) {
      if (text.includes(phrase)) score += 6;
    }
    for (const keyword of intent.keywords) {
      if (keyword.includes(" ")) {
        if (text.includes(keyword)) score += 4;
      } else if (wordRegex(keyword).test(text)) {
        score += 1;
      }
    }

    if (score > 0 && (best === null || score > best.score)) {
      best = { intent, score };
    }
  }

  return best ? best.intent.build() : FALLBACK;
}

/** The six prompts surfaced in the UI. Fixed set, always available. */
export const suggestedPrompts: readonly string[] = [
  "What technologies does Shivesh use?",
  "Show me his AI projects",
  "What internships has he completed?",
  "What is his tech stack?",
  "Show me his strongest projects",
  "How can I contact Shivesh?",
];
