import {
  BookOpen,
  BrainCircuit,
  Code2,
  GraduationCap,
  LayoutDashboard,
  LineChart,
  Network,
  Rocket,
  ShieldCheck,
  Sparkles,
  TerminalSquare,
  type LucideIcon,
} from "lucide-react";

import type { Accent } from "@/lib/site";

export type Project = {
  slug: string;
  title: string;
  eyebrow: string;
  summary: string;
  description: string;
  role: string;
  status: "Live Concept" | "Prototype" | "Production Ready";
  accent: Accent;
  icon: LucideIcon;
  stack: string[];
  githubUrl: string;
  demoUrl: string;
  screenshots: Array<{
    title: string;
    description: string;
  }>;
  challenge: string;
  solution: string;
  results: string[];
};

export type ResearchExperiment = {
  slug: string;
  title: string;
  field: string;
  summary: string;
  description: string;
  accent: Accent;
  icon: LucideIcon;
  model: string;
  datasets: string[];
  methods: string[];
  publication: {
    type: string;
    venue: string;
    status: string;
  };
  timeline: Array<{
    phase: string;
    date: string;
    detail: string;
  }>;
  outcomes: string[];
};

export type LearningPath = {
  slug: string;
  title: string;
  category: "Frontend" | "Backend" | "AI/ML" | "Career";
  level: "Beginner" | "Intermediate" | "Advanced";
  duration: string;
  summary: string;
  accent: Accent;
  modules: string[];
  resources: string[];
};

export type Tutorial = {
  title: string;
  category: LearningPath["category"];
  duration: string;
  summary: string;
};

export const projects: Project[] = [
  {
    slug: "acrosshub-command-center",
    title: "Acrosshub Command Center",
    eyebrow: "Premium Developer Portfolio",
    summary:
      "A cinematic developer portfolio that puts projects, skills, experience, and contact actions into a polished dashboard.",
    description:
      "Acrosshub Command Center is the flagship professional portfolio for presenting engineering work, AI systems, interface craft, and collaboration channels inside one cohesive experience.",
    role: "Product designer, full-stack developer, and interface engineer",
    status: "Production Ready",
    accent: "cyan",
    icon: LayoutDashboard,
    stack: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Framer Motion"],
    githubUrl: "https://github.com/jamshaidali/acrosshub-command-center",
    demoUrl: "https://acrosshub.dev",
    screenshots: [
      {
        title: "Dashboard Home",
        description: "Glassmorphism hero, system metrics, and modular portfolio cards.",
      },
      {
        title: "Universe Navigation",
        description: "Interactive orbital map for browsing portfolio domains.",
      },
      {
        title: "Storyline",
        description: "Scroll-driven personal story with cinematic scenes.",
      },
    ],
    challenge:
      "The portfolio needed to feel memorable without becoming only a visual experiment.",
    solution:
      "The interface was reorganized around reusable data structures, dynamic routes, detail pages, and real calls to action while keeping the cinematic visual language.",
    results: [
      "Created a scalable portfolio architecture.",
      "Added clear project, skills, AI experiment, and contact paths.",
      "Preserved the futuristic brand experience across every page.",
    ],
  },
  {
    slug: "neural-insight-lab",
    title: "Neural Insight Lab",
    eyebrow: "AI Evaluation Dashboard",
    summary:
      "An AI experiment dashboard for comparing model behavior, prompt quality, retrieval accuracy, and evaluation traces.",
    description:
      "Neural Insight Lab helps teams inspect model outputs, compare experiment runs, and turn evaluation signals into product decisions.",
    role: "AI product engineer and evaluation workflow designer",
    status: "Prototype",
    accent: "purple",
    icon: BrainCircuit,
    stack: ["Next.js", "Python", "OpenAI API", "Vector Search", "PostgreSQL"],
    githubUrl: "https://github.com/jamshaidali/neural-insight-lab",
    demoUrl: "https://demo.acrosshub.dev/neural-insight-lab",
    screenshots: [
      {
        title: "Model Comparison",
        description: "Side-by-side model responses with scoring signals.",
      },
      {
        title: "Retrieval Trace",
        description: "Chunk references, confidence markers, and failure notes.",
      },
    ],
    challenge:
      "AI prototypes often looked impressive but lacked reliable measurement and iteration history.",
    solution:
      "The dashboard combines prompt versions, dataset references, run metadata, and qualitative review notes.",
    results: [
      "Reduced repeated manual review work.",
      "Made model weaknesses easier to explain.",
      "Created a foundation for repeatable AI experiments.",
    ],
  },
  {
    slug: "developer-growth-system",
    title: "Developer Growth System",
    eyebrow: "Mentorship Toolkit",
    summary:
      "A lightweight mentorship toolkit with roadmaps, notes, portfolio tasks, and skill checkpoints.",
    description:
      "Developer Growth System organizes career guidance and engineering practice into a clean professional resource layer while keeping the main portfolio focused on project work.",
    role: "Full-stack developer, mentor, and content systems designer",
    status: "Live Concept",
    accent: "emerald",
    icon: GraduationCap,
    stack: ["React", "TypeScript", "Content Design", "MDX", "Tailwind CSS"],
    githubUrl: "https://github.com/jamshaidali/developer-growth-system",
    demoUrl: "https://demo.acrosshub.dev/developer-growth-system",
    screenshots: [
      {
        title: "Roadmap View",
        description: "Professional growth paths grouped by category and difficulty.",
      },
      {
        title: "Tutorial Cards",
        description: "Compact guides with clear outcomes and resource links.",
      },
    ],
    challenge:
      "Junior developers and clients needed concise proof of mentoring, documentation, and structured thinking.",
    solution:
      "Roadmaps, resources, guide cards, and milestone tasks are organized into a secondary professional resources area.",
    results: [
      "Shows communication and teaching ability without dominating the portfolio.",
      "Creates reusable roadmap and resource structures.",
      "Keeps the main portfolio focused on engineering work.",
    ],
  },
];

export const researchExperiments: ResearchExperiment[] = [
  {
    slug: "agentic-rag-evaluation",
    title: "Agentic RAG Evaluation",
    field: "Retrieval-Augmented Generation",
    summary:
      "A research track for measuring retrieval quality, grounded answers, and agent decision paths.",
    description:
      "This experiment studies how agentic retrieval workflows can be evaluated through answer grounding, source coverage, latency, and human review signals.",
    accent: "cyan",
    icon: Network,
    model: "GPT-class reasoning model with tool-assisted retrieval",
    datasets: ["Synthetic FAQ benchmark", "Portfolio knowledge base", "Open documentation snippets"],
    methods: ["Chunk relevance scoring", "Answer faithfulness review", "Trace inspection"],
    publication: {
      type: "Technical report",
      venue: "Acrosshub Technical Notes",
      status: "Drafting",
    },
    timeline: [
      {
        phase: "Dataset design",
        date: "Q1 2026",
        detail: "Created reference questions and expected evidence patterns.",
      },
      {
        phase: "Prototype runs",
        date: "Q2 2026",
        detail: "Compared retrieval strategies and answer confidence behavior.",
      },
      {
        phase: "Evaluation write-up",
        date: "Q3 2026",
        detail: "Preparing repeatable scoring rubric and findings summary.",
      },
    ],
    outcomes: [
      "Identified failure modes in vague retrieval queries.",
      "Defined a lightweight human review workflow.",
      "Mapped useful metrics for portfolio-scale AI assistants.",
    ],
  },
  {
    slug: "developer-skill-recommender",
    title: "Developer Skill Recommender",
    field: "Developer Tooling",
    summary:
      "An applied AI concept that recommends technical growth paths from goals, current skills, and portfolio gaps.",
    description:
      "The system models developer progress as a skill graph, then recommends projects, notes, and next steps based on readiness and career direction.",
    accent: "emerald",
    icon: LineChart,
    model: "Hybrid rules engine with embedding-assisted skill matching",
    datasets: ["Developer skill survey", "Skill taxonomy", "Portfolio checklist data"],
    methods: ["Skill graph mapping", "Content similarity", "Readiness scoring"],
    publication: {
      type: "Applied experiment",
      venue: "Jsites Innovation Lab",
      status: "Prototype notes",
    },
    timeline: [
      {
        phase: "Skill taxonomy",
        date: "Q1 2026",
        detail: "Grouped frontend, backend, AI, and career skills into levels.",
      },
      {
        phase: "Recommendation prototype",
        date: "Q2 2026",
        detail: "Matched developer goals to practical growth paths.",
      },
      {
        phase: "Mentor review",
        date: "Q3 2026",
        detail: "Validating recommendations against real developer needs.",
      },
    ],
    outcomes: [
      "Created a reusable roadmap structure.",
      "Connected learning content to measurable milestones.",
      "Reduced ambiguity for early-career developers.",
    ],
  },
  {
    slug: "interface-trust-signals",
    title: "Interface Trust Signals",
    field: "Human-AI Interaction",
    summary:
      "A technical exploration of how AI interfaces communicate uncertainty, citations, and next best actions.",
    description:
      "This exploration studies how visual hierarchy, explanations, and feedback states affect trust in AI-assisted software.",
    accent: "purple",
    icon: ShieldCheck,
    model: "UX research protocol with AI-generated response variants",
    datasets: ["Interface screenshots", "Prompt response variants", "User feedback notes"],
    methods: ["Comparative UI review", "Trust rubric", "Interaction state mapping"],
    publication: {
      type: "Design research memo",
      venue: "Acrosshub Technical Explorations",
      status: "In progress",
    },
    timeline: [
      {
        phase: "Pattern collection",
        date: "Q1 2026",
        detail: "Collected examples of citations, warnings, and confidence states.",
      },
      {
        phase: "Prototype screens",
        date: "Q2 2026",
        detail: "Designed interface variants for AI explanations.",
      },
      {
        phase: "Findings",
        date: "Q3 2026",
        detail: "Documenting which signals improve clarity without adding noise.",
      },
    ],
    outcomes: [
      "Defined trust states for AI product interfaces.",
      "Improved explanation patterns for research dashboards.",
      "Created reusable design rules for future AI tools.",
    ],
  },
];

export const learningPaths: LearningPath[] = [
  {
    slug: "frontend-foundation",
    title: "Frontend Foundation",
    category: "Frontend",
    level: "Beginner",
    duration: "6 weeks",
    summary:
      "HTML, CSS, JavaScript, React basics, responsive layouts, and portfolio-ready UI practice.",
    accent: "cyan",
    modules: ["Semantic HTML", "Modern CSS", "JavaScript fundamentals", "React components", "Responsive portfolio build"],
    resources: ["UI checklist", "Component practice prompts", "Portfolio section planner"],
  },
  {
    slug: "backend-api-path",
    title: "Backend API Path",
    category: "Backend",
    level: "Intermediate",
    duration: "8 weeks",
    summary:
      "Node.js APIs, authentication concepts, databases, validation, and deployment workflows.",
    accent: "purple",
    modules: ["REST API design", "Database modeling", "Auth flow basics", "Error handling", "Deployment checklist"],
    resources: ["API route templates", "Database schema notes", "Security checklist"],
  },
  {
    slug: "ai-builder-track",
    title: "AI Builder Track",
    category: "AI/ML",
    level: "Intermediate",
    duration: "7 weeks",
    summary:
      "Prompting, retrieval, AI app architecture, evaluation basics, and useful model-powered workflows.",
    accent: "emerald",
    modules: ["Prompt design", "Embeddings", "RAG workflow", "Tool calling", "Evaluation basics"],
    resources: ["Experiment tracker", "Prompt review rubric", "Dataset planning worksheet"],
  },
  {
    slug: "career-portfolio-system",
    title: "Career Portfolio System",
    category: "Career",
    level: "Beginner",
    duration: "4 weeks",
    summary:
      "Turn skills into visible proof through case studies, GitHub hygiene, resume structure, and interview stories.",
    accent: "amber",
    modules: ["Resume architecture", "Case study writing", "GitHub profile polish", "LinkedIn positioning", "Interview story bank"],
    resources: ["Resume outline", "Case study template", "Project proof checklist"],
  },
];

export const tutorials: Tutorial[] = [
  {
    title: "Build a glass portfolio card",
    category: "Frontend",
    duration: "35 min",
    summary: "Create a responsive glassmorphism card with hover states and icon support.",
  },
  {
    title: "Design your first API route",
    category: "Backend",
    duration: "45 min",
    summary: "Plan inputs, validation, response shape, and error handling for a portfolio API.",
  },
  {
    title: "Create a tiny RAG experiment",
    category: "AI/ML",
    duration: "60 min",
    summary: "Prepare sample documents, retrieve relevant chunks, and judge answer grounding.",
  },
  {
    title: "Write a project case study",
    category: "Career",
    duration: "30 min",
    summary: "Convert a project into challenge, solution, stack, and results sections.",
  },
];

export const roadmapSections = [
  {
    title: "Phase 01 - Foundations",
    icon: BookOpen,
    items: ["HTML/CSS confidence", "JavaScript fluency", "GitHub basics", "Responsive layouts"],
  },
  {
    title: "Phase 02 - Production Skills",
    icon: TerminalSquare,
    items: ["React patterns", "API integration", "Databases", "Testing mindset"],
  },
  {
    title: "Phase 03 - Portfolio Proof",
    icon: Rocket,
    items: ["Case studies", "Live demos", "Resume polish", "Interview stories"],
  },
];

export const contactLinks = [
  { label: "GitHub", href: "https://github.com/jamshaidali" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammad-jamshaid-ali" },
  { label: "Email", href: "mailto:hello@acrosshub.dev" },
];

export const resume = {
  label: "Download Resume",
  href: "/resume-muhammad-jamshaid-ali.pdf",
  note: "Placeholder resume link. Replace this file in /public when your final PDF is ready.",
};

export const platformStats = [
  { label: "Showcase projects", value: projects.length.toString().padStart(2, "0"), icon: Code2 },
  {
    label: "AI experiments",
    value: researchExperiments.length.toString().padStart(2, "0"),
    icon: BrainCircuit,
  },
  { label: "Skill areas", value: learningPaths.length.toString().padStart(2, "0"), icon: GraduationCap },
  { label: "Resource notes", value: tutorials.length.toString().padStart(2, "0"), icon: Sparkles },
];
