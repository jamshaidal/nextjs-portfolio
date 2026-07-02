"use client";

import { motion, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";
import { ArrowDown, ChevronRight, Sparkles } from "lucide-react";
import Link from "next/link";

import { Navbar } from "@/components/layout/navbar";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { GlassCard } from "@/components/ui/glass-card";
import { ProjectCard } from "@/components/portfolio/project-card";
import { SectionShell } from "@/components/portfolio/section-shell";
import {
  dashboardModules,
  focusItems,
  metrics,
  profileRoles,
  siteConfig,
  systemCards,
  type DashboardModule,
} from "@/lib/site";
import { learningPaths, platformStats, projects, researchExperiments } from "@/lib/portfolio";
import { accentStyles, cn } from "@/lib/styles";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0 },
};

const ResearchCard = dynamic(
  () => import("@/components/portfolio/research-card").then((mod) => mod.ResearchCard),
  {
    loading: () => <GlassCard className="min-h-72 animate-pulse p-5" />,
  },
);

export function DashboardStarter() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <Navbar />

      <section
        id="home"
        className="mx-auto grid min-h-screen w-full max-w-7xl items-center gap-10 px-5 pb-16 pt-28 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10 lg:pt-24"
      >
        <HeroStory />
        <UniverseCore />
      </section>

      <SectionShell
        id="projects"
        eyebrow="Featured Projects"
        title="Selected work comes first, with clear case studies and technical context."
        description="Recruiters and clients can quickly scan the stack, role, demo links, GitHub links, and the engineering story behind each project."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </SectionShell>

      <section
        id="dashboard"
        className="mx-auto w-full max-w-7xl px-5 pb-20 pt-10 sm:px-8 lg:px-10 lg:pb-28"
        aria-labelledby="dashboard-heading"
      >
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          variants={fadeUp}
          className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end"
        >
          <div>
            <p className="text-sm font-medium text-cyan-200">Professional Dashboard</p>
            <h2
              id="dashboard-heading"
              className="mt-2 max-w-3xl text-3xl font-semibold text-white sm:text-4xl lg:text-5xl"
            >
              Scan the portfolio through a polished developer command surface.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-slate-400">
            Each dashboard card is designed as a clean glass panel with cinematic
            motion, futuristic glow feedback, and enough restraint to stay premium.
          </p>
        </motion.div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {dashboardModules.map((module, index) => (
            <ModuleCard key={module.id} module={module} index={index} />
          ))}
        </div>
      </section>

      <SectionShell
        id="portfolio"
        eyebrow="Portfolio Snapshot"
        title="A cinematic interface with practical recruiter and client entry points."
        description="Projects, skills, AI experiments, and contact actions are structured as reusable content modules with scalable routes."
      >
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {platformStats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.55, delay: index * 0.06 }}
              >
                <GlassCard className="p-4">
                  <Icon className="mb-5 h-5 w-5 text-cyan-200" />
                  <p className="text-3xl font-semibold text-white">{stat.value}</p>
                  <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
                </GlassCard>
              </motion.div>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell
        id="skills"
        eyebrow="Technical Skills"
        title="Full-stack development, AI engineering, software quality, and UI/UX execution."
        description="The skills section is now a recruiter-friendly snapshot of practical capabilities instead of a course catalog."
      >
        <div className="grid gap-4 lg:grid-cols-4">
          {learningPaths.map((path) => {
            const accent = accentStyles[path.accent];

            return (
              <GlassCard key={path.slug} className={cn("p-5", accent.border)}>
                <p className={cn("text-sm", accent.text)}>{path.category}</p>
                <h3 className="mt-2 text-xl font-semibold text-white">{path.title}</h3>
                <p className="mt-4 text-sm leading-6 text-slate-400">{path.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {path.modules.slice(0, 4).map((module) => (
                    <span
                      key={module}
                      className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs text-slate-300"
                    >
                      {module}
                    </span>
                  ))}
                </div>
              </GlassCard>
            );
          })}
        </div>
      </SectionShell>

      <SectionShell
        id="experience"
        eyebrow="Experience"
        title="Engineering quality, product thinking, and delivery-focused implementation."
        description="A concise professional timeline-style section for how Jamshaid approaches real product work."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {[
            {
              title: "Full-Stack Product Builds",
              body: "Designs and develops responsive web applications with clean component architecture, typed data, API integration, and deployable workflows.",
            },
            {
              title: "AI-Powered Interfaces",
              body: "Builds practical AI features around retrieval, model evaluation, automation, and user-facing explanation patterns.",
            },
            {
              title: "Premium UI/UX Execution",
              body: "Creates polished interfaces with motion, hierarchy, accessibility-minded structure, and strong visual direction.",
            },
          ].map((item, index) => (
            <GlassCard key={item.title} className="relative overflow-hidden p-5">
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-cyan-300 via-violet-300 to-transparent" />
              <p className="text-sm text-slate-500">0{index + 1}</p>
              <h3 className="mt-3 text-2xl font-semibold text-white">{item.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{item.body}</p>
            </GlassCard>
          ))}
        </div>
      </SectionShell>

      <SectionShell
        id="lab"
        eyebrow="AI Experiments"
        title="Advanced systems and technical explorations, without the academic-heavy framing."
        description="The lab stays available as a secondary section for AI experiments, tooling ideas, and deeper technical work."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {researchExperiments.map((experiment) => (
            <ResearchCard key={experiment.slug} experiment={experiment} />
          ))}
        </div>
      </SectionShell>

      <SectionShell
        id="about"
        eyebrow="About"
        title="Muhammad Jamshaid Ali builds premium web products with full-stack depth and AI fluency."
        description="The portfolio keeps the cinematic identity, but the message is now direct: engineering capability, strong UI taste, and practical delivery."
      >
        <GlassCard className="p-6">
          <p className="max-w-4xl text-lg leading-8 text-slate-300">
            I work across frontend systems, backend logic, AI integrations, and interface design.
            My focus is building polished software that is easy to understand, easy to present,
            and strong enough to become a real product. Acrosshub / Jsites is the cinematic
            shell around that work: a premium portfolio for projects, experiments, and professional
            collaboration.
          </p>
        </GlassCard>
      </SectionShell>
    </main>
  );
}

function HeroStory() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: reduceMotion ? 0 : 0.2 }}
      className="max-w-4xl"
    >
      <motion.div
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
        className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-white/[0.06] px-4 py-2 text-sm text-cyan-100 shadow-[0_0_30px_rgba(34,211,238,0.14)] backdrop-blur-xl"
      >
        <Sparkles className="h-4 w-4 text-cyan-300" />
        {siteConfig.brand} presents {siteConfig.name}
      </motion.div>

      <motion.p
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.7, delay: reduceMotion ? 0 : 0.08, ease: "easeOut" }}
        className="text-sm font-medium tracking-[0.22em] text-slate-400"
      >
        {siteConfig.owner}
      </motion.p>

      <motion.h1
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.85, delay: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
        className="mt-4 text-4xl font-semibold leading-[1.04] text-white sm:text-5xl lg:text-6xl"
      >
        Premium cinematic portfolio for full-stack and AI engineering.
      </motion.h1>

      <motion.div
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.24, ease: "easeOut" }}
        className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center"
      >
        <motion.a
          href="/universe"
          whileHover={reduceMotion ? undefined : { scale: 1.03 }}
          whileTap={reduceMotion ? undefined : { scale: 0.98 }}
          className="group relative inline-flex h-14 items-center justify-center gap-3 overflow-hidden rounded-full bg-cyan-300 px-7 text-sm font-bold tracking-[0.18em] text-slate-950 shadow-[0_0_45px_rgba(34,211,238,0.42)] transition duration-300 hover:bg-cyan-200"
        >
          <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/45 to-transparent transition duration-700 group-hover:translate-x-full" />
          <span className="relative">ENTER UNIVERSE</span>
          <ChevronRight className="relative h-4 w-4 transition duration-300 group-hover:translate-x-1" />
        </motion.a>

        <Link
          href="/projects"
          className="inline-flex h-14 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] px-7 text-sm font-semibold text-white backdrop-blur-xl transition duration-300 hover:border-violet-300/45 hover:bg-white/[0.1]"
        >
          View Projects
        </Link>
      </motion.div>

      <motion.div
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.32, ease: "easeOut" }}
        className="mt-5 flex max-w-3xl flex-wrap gap-2"
      >
        {profileRoles.map((role) => (
          <span
            key={role}
            className="rounded-full border border-white/10 bg-white/[0.055] px-4 py-2 text-sm text-slate-200 shadow-[0_0_24px_rgba(168,85,247,0.08)] backdrop-blur-xl"
          >
            {role}
          </span>
        ))}
      </motion.div>

      <motion.p
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.4, ease: "easeOut" }}
        className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg"
      >
        I build polished web products, AI-powered workflows, full-stack systems,
        and high-end interfaces. Acrosshub / Jsites keeps the cinematic feeling
        while making the work easy for recruiters and clients to evaluate.
      </motion.p>

      <motion.div
        initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.48, ease: "easeOut" }}
        className="mt-8 grid gap-3 sm:grid-cols-3"
      >
        {metrics.map((metric, index) => {
          const tone = accentStyles[metric.tone];

          return (
            <motion.div
              key={metric.label}
              animate={reduceMotion ? { y: 0 } : { y: [0, -4, 0] }}
              transition={{
                duration: 7 + index,
                repeat: reduceMotion ? 0 : Infinity,
                ease: "easeInOut",
              }}
            >
              <GlassCard className="p-4">
                <div
                  className={cn(
                    "mb-3 h-1 w-12 rounded-full bg-gradient-to-r",
                    tone.gradient,
                  )}
                />
                <p className="text-3xl font-semibold text-white">{metric.value}</p>
                <p className="mt-1 text-sm text-slate-400">{metric.label}</p>
              </GlassCard>
            </motion.div>
          );
        })}
      </motion.div>

      <motion.a
        href="#dashboard"
        aria-label="Scroll to dashboard preview"
        animate={reduceMotion ? { y: 0 } : { y: [0, 6, 0] }}
        transition={{ duration: 2.8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
        className="mt-8 inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-cyan-100"
      >
        Explore the portfolio
        <ArrowDown className="h-4 w-4" />
      </motion.a>
    </motion.div>
  );
}

function UniverseCore() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.96, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.75, delay: reduceMotion ? 0 : 0.15, ease: "easeOut" }}
      className="relative mx-auto w-full max-w-xl"
    >
      <div className="absolute -inset-8 rounded-full bg-gradient-to-r from-cyan-400/18 via-violet-500/20 to-emerald-400/10 blur-3xl" />
      <motion.div
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={{ duration: 64, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
        className="absolute inset-7 rounded-full border border-dashed border-cyan-200/20 will-change-transform"
      />
      <motion.div
        animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
        transition={{ duration: 82, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
        className="absolute inset-20 rounded-full border border-dashed border-violet-200/20 will-change-transform"
      />

      <GlassCard className="relative overflow-hidden p-5">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/70 to-transparent" />
        <div className="mb-5 flex items-center justify-between">
          <div>
            <p className="text-sm text-cyan-200">Universe Core</p>
            <h2 className="mt-1 text-2xl font-semibold text-white">
              Developer Control Room
            </h2>
          </div>
          <span className="rounded-full bg-emerald-300/12 px-3 py-1 text-xs text-emerald-200">
            Live
          </span>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          {systemCards.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.label}
                animate={reduceMotion ? { y: 0 } : { y: [0, -3, 0] }}
                transition={{
                  duration: 7 + index,
                  repeat: reduceMotion ? 0 : Infinity,
                  ease: "easeInOut",
                }}
                className="rounded-[8px] border border-white/10 bg-slate-950/45 p-4"
              >
                <Icon className="mb-5 h-5 w-5 text-cyan-200" />
                <p className="text-xs text-slate-500">{item.label}</p>
                <p className="mt-1 text-lg font-semibold text-white">{item.value}</p>
              </motion.div>
            );
          })}
        </div>

        <div className="mt-4 rounded-[8px] border border-cyan-300/15 bg-slate-950/55 p-4">
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm font-medium text-slate-200">
              Cinematic build stream
            </p>
            <p className="text-xs text-slate-500">Jsites OS</p>
          </div>
          <div className="space-y-3">
            {["Featured projects", "AI experiment layer", "Professional profile"].map(
              (item, index) => (
                <div key={item}>
                  <div className="mb-2 flex justify-between text-xs text-slate-400">
                    <span>{item}</span>
                    <span>{86 + index * 5}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-white/8">
                    <motion.div
                      className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-violet-300 to-emerald-300"
                      initial={{ width: 0 }}
                      animate={{ scaleX: (86 + index * 5) / 100 }}
                      style={{ transformOrigin: "left" }}
                      transition={{ duration: reduceMotion ? 0 : 1, delay: reduceMotion ? 0 : 0.25 + index * 0.12 }}
                    />
                  </div>
                </div>
              ),
            )}
          </div>
        </div>

        <div className="mt-4 grid gap-3">
          {focusItems.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.label}
                className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4"
              >
                <Icon className="mb-4 h-5 w-5 text-violet-200" />
                <p className="text-sm text-slate-400">{item.label}</p>
                <p className="mt-2 text-xl font-semibold text-white">{item.value}</p>
              </div>
            );
          })}
        </div>
      </GlassCard>
    </motion.div>
  );
}

function ModuleCard({
  module,
  index,
}: {
  module: DashboardModule;
  index: number;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = module.icon;
  const accent = accentStyles[module.accent];

  return (
    <motion.article
      id={module.id}
      initial={reduceMotion ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 24, scale: 0.99 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: reduceMotion ? 0 : 0.55, delay: reduceMotion ? 0 : index * 0.05, ease: "easeOut" }}
      whileHover={reduceMotion ? undefined : { y: -7, scale: 1.012 }}
    >
      <GlassCard
        interactive
        className={cn(
          "group relative min-h-[310px] overflow-hidden p-6 shadow-2xl",
          accent.border,
          accent.glow,
        )}
      >
        <div
          className={cn(
            "absolute inset-x-0 top-0 h-px bg-gradient-to-r",
            accent.gradient,
          )}
        />
        <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:bg-cyan-300/18" />
        <div className="absolute bottom-0 left-0 h-px w-0 bg-gradient-to-r from-cyan-200 to-violet-300 transition-all duration-500 group-hover:w-full" />

        <div className="relative flex h-full flex-col">
          <div className="mb-8 flex items-start justify-between">
            <div>
              <p className={cn("text-sm", accent.text)}>{module.eyebrow}</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">
                {module.title}
              </h3>
            </div>
            <div
              className={cn(
                "grid h-12 w-12 place-items-center rounded-[8px] border border-white/12 bg-slate-950/55 transition duration-300 group-hover:scale-110",
                accent.surface,
              )}
            >
              <Icon className="h-5 w-5 text-cyan-100" />
            </div>
          </div>

          <p className="leading-7 text-slate-300">{module.body}</p>

          <div className="mt-auto flex flex-wrap gap-2 pt-8">
            {module.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs text-slate-300"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </GlassCard>
    </motion.article>
  );
}
