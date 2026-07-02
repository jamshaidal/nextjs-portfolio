import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Binary,
  BookOpen,
  BrainCircuit,
  Code2,
  Cpu,
  FlaskConical,
  GraduationCap,
  Mail,
  Orbit,
  PenLine,
  Rocket,
  Radar,
  TerminalSquare,
  Users,
} from "lucide-react";

export const siteConfig = {
  name: "Acrosshub",
  brand: "Jsites",
  shortName: "Acrosshub",
  owner: "Muhammad Jamshaid Ali",
  description:
    "A premium cinematic developer portfolio for full-stack engineering, AI systems, software architecture, and polished UI/UX products.",
  email: "hello@acrosshub.dev",
  nav: [
    { label: "Home", href: "#home" },
    { label: "Projects", href: "/projects" },
    { label: "Skills", href: "#skills" },
    { label: "Experience", href: "#experience" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "/contact" },
    { label: "Resume", href: "/resume-muhammad-jamshaid-ali.pdf" },
  ],
};

export const profileRoles = [
  "Full Stack Developer",
  "AI Engineer",
  "Software Engineer",
  "UI/UX Developer",
] as const;

export type Accent = "cyan" | "purple" | "emerald" | "amber";

export type DashboardModule = {
  id: string;
  title: string;
  eyebrow: string;
  body: string;
  icon: LucideIcon;
  accent: Accent;
  tags: string[];
};

export const metrics = [
  { label: "Featured projects", value: "03", tone: "cyan" },
  { label: "AI system tracks", value: "03", tone: "purple" },
  { label: "Core skill areas", value: "04", tone: "emerald" },
] as const;

export const systemCards = [
  { label: "Identity", value: "Jsites", icon: Radar },
  { label: "Runtime", value: "99.98%", icon: Cpu },
  { label: "Signal", value: "Stable", icon: Binary },
  { label: "Stack", value: "Next.js", icon: Atom },
] as const;

export const dashboardModules: DashboardModule[] = [
  {
    id: "skills-overview",
    title: "Technical Skills",
    eyebrow: "Engineering Stack",
    body: "Frontend, backend, AI integrations, cloud workflows, and interface craft for reliable production-grade products.",
    icon: Orbit,
    accent: "cyan",
    tags: ["Next.js", "TypeScript", "React", "AI APIs"],
  },
  {
    id: "projects",
    title: "Featured Projects",
    eyebrow: "Case Studies",
    body: "Real project stories with technical decisions, stack choices, interface details, and measurable outcomes.",
    icon: FlaskConical,
    accent: "purple",
    tags: ["Dashboards", "SaaS", "Automation", "UX"],
  },
  {
    id: "lab",
    title: "AI Experiments",
    eyebrow: "Innovation Lab",
    body: "Technical explorations in agents, retrieval, evaluations, automation, and applied AI product workflows.",
    icon: BrainCircuit,
    accent: "cyan",
    tags: ["Agents", "RAG", "Evals", "Automation"],
  },
  {
    id: "experience",
    title: "Experience",
    eyebrow: "Professional Timeline",
    body: "A focused view of engineering strengths, product thinking, collaboration style, and delivery discipline.",
    icon: GraduationCap,
    accent: "amber",
    tags: ["Ownership", "Quality", "Delivery", "Teamwork"],
  },
  {
    id: "about",
    title: "About Jamshaid",
    eyebrow: "Developer Profile",
    body: "A concise professional profile connecting full-stack engineering, AI systems, software design, and UI/UX execution.",
    icon: Users,
    accent: "emerald",
    tags: ["Full Stack", "AI", "Software", "UI/UX"],
  },
  {
    id: "insights",
    title: "Insights",
    eyebrow: "Signal Feed",
    body: "Optional notes on product engineering, AI implementation, frontend architecture, and developer tools.",
    icon: PenLine,
    accent: "purple",
    tags: ["Essays", "Notes", "Trends"],
  },
];

export const universeNodes = [
  {
    id: "skills",
    label: "Skills",
    orbit: "Engineering Stack",
    description:
      "Full-stack systems, interface craft, AI tooling, cloud workflows, and software architecture.",
    icon: Orbit,
    accent: "cyan",
    position: { x: 50, y: 15 },
  },
  {
    id: "projects",
    label: "Projects",
    orbit: "Case Study Belt",
    description:
      "Featured dashboards, SaaS concepts, automation systems, and polished portfolio-ready products.",
    icon: Rocket,
    accent: "purple",
    position: { x: 82, y: 31 },
  },
  {
    id: "lab",
    label: "AI Experiments",
    orbit: "Innovation Arc",
    description:
      "Advanced systems work across agents, retrieval, evaluations, model workflows, and intelligent products.",
    icon: BrainCircuit,
    accent: "cyan",
    position: { x: 78, y: 72 },
  },
  {
    id: "experience",
    label: "Experience",
    orbit: "Professional Ring",
    description:
      "Engineering quality, delivery mindset, collaboration, and product-focused implementation.",
    icon: GraduationCap,
    accent: "amber",
    position: { x: 50, y: 80 },
  },
  {
    id: "about",
    label: "About",
    orbit: "Profile Path",
    description:
      "A focused professional profile for Muhammad Jamshaid Ali as a full-stack developer and AI engineer.",
    icon: Users,
    accent: "emerald",
    position: { x: 18, y: 72 },
  },
  {
    id: "blog",
    label: "Blog Comet",
    orbit: "Signal Tail",
    description:
      "Fast-moving insights on AI systems, product design, engineering patterns, and future-facing tools.",
    icon: PenLine,
    accent: "purple",
    position: { x: 16, y: 31 },
  },
  {
    id: "contact",
    label: "Contact Node",
    orbit: "Transmission Gate",
    description:
      "Open a secure signal for collaborations, mentoring, product builds, and research opportunities.",
    icon: Mail,
    accent: "cyan",
    position: { x: 78, y: 50 },
  },
] satisfies Array<{
  id: string;
  label: string;
  orbit: string;
  description: string;
  icon: LucideIcon;
  accent: Accent;
  position: { x: number; y: number };
}>;

export const focusItems = [
  { label: "Current Focus", value: "Full-stack and AI product engineering", icon: Code2 },
  { label: "Professional Layer", value: "Projects, skills, experience, and case studies", icon: BookOpen },
  { label: "Control Surface", value: "Premium cinematic developer portfolio", icon: TerminalSquare },
] as const;
