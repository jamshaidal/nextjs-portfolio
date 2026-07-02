"use client";

import Link from "next/link";
import {
  ArrowLeft,
  BrainCircuit,
  Code2,
  Compass,
  GraduationCap,
  Mail,
  Orbit,
  Rocket,
  Sparkles,
  Telescope,
} from "lucide-react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { GlassCard } from "@/components/ui/glass-card";
import { cn } from "@/lib/styles";

const chapters = [
  {
    title: "Origin",
    kicker: "Chapter 01 - Who I am",
    icon: Sparkles,
    quote: "Muhammad Jamshaid Ali enters as the signal behind the system.",
    body: "A full stack developer, AI/ML researcher, software engineer, educator, and UI/UX developer shaped into one cinematic identity layer.",
    signal: "Identity ignition",
    glow: "from-cyan-300/30 via-blue-500/10 to-transparent",
  },
  {
    title: "Skills Awakening",
    kicker: "Chapter 02",
    icon: Code2,
    quote: "The stack turns into an instrument panel.",
    body: "Full-stack engineering, UI/UX systems, cloud logic, and software architecture come online as practical tools for building production-grade experiences.",
    signal: "Capability field",
    glow: "from-cyan-300/25 via-emerald-400/10 to-transparent",
  },
  {
    title: "Projects Evolution",
    kicker: "Chapter 03",
    icon: Rocket,
    quote: "Ideas leave the lab and become working systems.",
    body: "Dashboards, SaaS concepts, automation engines, and polished web products evolve through iteration, clarity, and cinematic interface craft.",
    signal: "Prototype acceleration",
    glow: "from-violet-300/30 via-fuchsia-500/10 to-transparent",
  },
  {
    title: "AI Experiments",
    kicker: "Chapter 04",
    icon: BrainCircuit,
    quote: "Intelligence becomes part of the interface.",
    body: "Agents, retrieval, evaluations, and model workflows become practical systems for smarter products and automation.",
    signal: "AI systems layer",
    glow: "from-cyan-300/25 via-violet-400/15 to-transparent",
  },
  {
    title: "Engineering Practice",
    kicker: "Chapter 05",
    icon: GraduationCap,
    quote: "Skills become visible through shipped interfaces and clear decisions.",
    body: "Technical notes, mentoring habits, roadmaps, and documentation support the work while the main portfolio stays focused on professional proof.",
    signal: "Professional growth",
    glow: "from-amber-200/25 via-cyan-300/10 to-transparent",
  },
  {
    title: "Acrosshub Vision",
    kicker: "Chapter 06",
    icon: Compass,
    quote: "The portfolio becomes a premium developer control surface.",
    body: "Acrosshub connects projects, skills, experience, AI experiments, and collaboration into one recruiter-friendly interface.",
    signal: "Ecosystem alignment",
    glow: "from-emerald-300/20 via-cyan-300/15 to-transparent",
  },
  {
    title: "Future Expansion",
    kicker: "Chapter 07",
    icon: Telescope,
    quote: "The system is designed to keep unfolding.",
    body: "The next layer points toward AI-native tools, stronger case studies, deeper technical explorations, and client-ready product systems.",
    signal: "Expansion path",
    glow: "from-violet-300/25 via-cyan-300/15 to-transparent",
  },
  {
    title: "Contact / Connection",
    kicker: "Chapter 08",
    icon: Mail,
    quote: "Open the channel. Build the next signal.",
    body: "For collaborations, mentoring, research, product builds, and creative systems, the story continues through a direct connection.",
    signal: "Transmission ready",
    glow: "from-cyan-300/30 via-violet-400/20 to-transparent",
  },
] as const;

const storyStars = Array.from({ length: 36 }, (_, index) => ({
  id: index,
  left: `${(index * 31) % 100}%`,
  top: `${(index * 43) % 100}%`,
  delay: (index % 13) * 0.18,
  duration: 3.8 + (index % 8) * 0.5,
}));

export function CinematicStory() {
  const reduceMotion = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  const cameraY = useTransform(scrollYProgress, [0, 1], ["0%", "-14%"]);
  const progressHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <main
      id="main-content"
      ref={containerRef}
      className="relative overflow-x-hidden bg-[#030712] text-slate-100"
    >
      <StoryBackdrop cameraY={cameraY} reduceMotion={Boolean(reduceMotion)} />

      <header className="fixed left-1/2 top-5 z-40 w-[calc(100%-40px)] max-w-7xl -translate-x-1/2">
        <nav className="flex items-center justify-between rounded-[8px] border border-white/10 bg-slate-950/55 px-4 py-3 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm font-medium text-slate-200 transition duration-300 hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <div className="hidden text-center sm:block">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-500">
              Digital Documentary of Identity
            </p>
            <h1 className="mt-1 text-lg font-semibold text-white">Jsites Storyline</h1>
          </div>
          <Link
            href="/universe"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-cyan-300/25 bg-cyan-300/10 px-4 text-sm font-medium text-cyan-100 transition duration-300 hover:border-cyan-200/60 hover:bg-cyan-300/15"
          >
            <Orbit className="h-4 w-4" />
            Universe
          </Link>
        </nav>
      </header>

      <aside className="fixed left-6 top-1/2 z-30 hidden -translate-y-1/2 lg:block">
        <div className="relative h-72 w-px bg-white/10">
          <motion.div
            className="absolute left-0 top-0 w-px bg-gradient-to-b from-cyan-200 via-violet-300 to-cyan-200"
            style={{ height: progressHeight }}
          />
        </div>
      </aside>

      {chapters.map((chapter, index) => (
        <StoryScene
          key={chapter.title}
          chapter={chapter}
          index={index}
          total={chapters.length}
        />
      ))}
    </main>
  );
}

function StoryBackdrop({
  cameraY,
  reduceMotion,
}: {
  cameraY: ReturnType<typeof useTransform<string | number, string>>;
  reduceMotion: boolean;
}) {
  return (
    <motion.div
      className="pointer-events-none fixed inset-0 overflow-hidden"
      style={{ y: cameraY }}
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(34,211,238,0.15),transparent_30%),radial-gradient(circle_at_70%_60%,rgba(168,85,247,0.14),transparent_34%),linear-gradient(180deg,#020617_0%,#030712_46%,#080218_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:92px_92px] [mask-image:radial-gradient(circle_at_center,black,transparent_84%)]" />
      {(reduceMotion ? storyStars.slice(0, 12) : storyStars).map((star) => (
        <motion.span
          key={star.id}
          className="absolute h-1 w-1 rounded-full bg-cyan-100/80 shadow-[0_0_18px_rgba(34,211,238,0.75)] will-change-transform"
          style={{ left: star.left, top: star.top }}
          animate={reduceMotion ? { opacity: 0.35, scale: 1 } : { opacity: [0.15, 0.75, 0.15], scale: [0.8, 1.45, 0.8] }}
          transition={{
            duration: reduceMotion ? 0 : star.duration + 1,
            delay: star.delay,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </motion.div>
  );
}

function StoryScene({
  chapter,
  index,
  total,
}: {
  chapter: (typeof chapters)[number];
  index: number;
  total: number;
}) {
  const reduceMotion = useReducedMotion();
  const sceneRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ["start end", "end start"],
  });
  const opacity = useTransform(scrollYProgress, [0, 0.22, 0.62, 1], [0, 1, 1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.5, 1], [90, 0, -110]);
  const scale = useTransform(scrollYProgress, [0, 0.48, 1], [0.94, 1, 0.97]);
  const sceneDrift = useTransform(scrollYProgress, [0, 1], ["8%", "-8%"]);
  const Icon = chapter.icon;

  return (
    <section
      ref={sceneRef}
      className="relative flex min-h-screen items-center overflow-hidden px-5 py-28 sm:px-8 lg:px-10"
    >
      <motion.div
        className={cn(
          "absolute left-1/2 top-1/2 h-[52rem] w-[52rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br blur-3xl",
          chapter.glow,
        )}
        style={{ x: sceneDrift }}
        animate={reduceMotion ? { rotate: 0, opacity: 0.32 } : { rotate: [0, 8, 0], opacity: [0.24, 0.38, 0.24] }}
        transition={{ duration: 12, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
      />

      <motion.div
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-8 lg:grid-cols-[0.92fr_1.08fr]"
        style={{ opacity, y, scale }}
      >
        <div className="order-2 lg:order-1">
          <GlassCard className="relative overflow-hidden p-5">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
            <div className="mb-5 flex items-center justify-between">
              <span className="rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-100">
                Scene {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
              </span>
              <span className="text-xs uppercase tracking-[0.24em] text-slate-500">
                {chapter.signal}
              </span>
            </div>
            <div className="grid min-h-72 place-items-center rounded-[8px] border border-white/10 bg-slate-950/45">
              <motion.div
                animate={reduceMotion ? { y: 0, rotate: 0 } : { y: [0, -9, 0], rotate: [0, 3, 0] }}
                transition={{ duration: 8, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" }}
                className="grid h-36 w-36 place-items-center rounded-full border border-cyan-200/30 bg-cyan-300/10 shadow-[0_0_80px_rgba(34,211,238,0.25)] will-change-transform"
              >
                <Icon className="h-14 w-14 text-cyan-100" />
              </motion.div>
            </div>
          </GlassCard>
        </div>

        <div className="order-1 lg:order-2">
          <p className="text-sm font-medium uppercase tracking-[0.38em] text-cyan-200">
            {chapter.kicker}
          </p>
          <h2 className="mt-4 text-5xl font-semibold leading-[1.02] text-white sm:text-6xl lg:text-7xl">
            {chapter.title}
          </h2>
          <p className="mt-6 max-w-3xl text-2xl font-medium leading-snug text-slate-100">
            {chapter.quote}
          </p>
          <p className="mt-5 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
            {chapter.body}
          </p>
          {chapter.title === "Contact / Connection" ? (
            <a
              href="mailto:hello@acrosshub.dev"
              className="mt-8 inline-flex h-12 items-center justify-center rounded-full bg-cyan-300 px-6 text-sm font-bold tracking-[0.16em] text-slate-950 shadow-[0_0_45px_rgba(34,211,238,0.35)] transition hover:bg-cyan-200"
            >
              OPEN TRANSMISSION
            </a>
          ) : (
            <div className="mt-8 h-px w-48 bg-gradient-to-r from-cyan-200 via-violet-300 to-transparent" />
          )}
        </div>
      </motion.div>
    </section>
  );
}
