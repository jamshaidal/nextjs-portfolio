"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, MoveRight, Sparkles } from "lucide-react";
import { useMemo, useState } from "react";

import { GlassCard } from "@/components/ui/glass-card";
import { universeNodes } from "@/lib/site";
import { accentStyles, cn } from "@/lib/styles";

const starField = Array.from({ length: 30 }, (_, index) => ({
  id: index,
  left: `${(index * 29) % 100}%`,
  top: `${(index * 47) % 100}%`,
  size: index % 5 === 0 ? "h-1.5 w-1.5" : "h-1 w-1",
  delay: (index % 11) * 0.24,
  duration: 3.5 + (index % 7) * 0.6,
}));

const coreNode = {
  id: "core",
  label: "Acrosshub Core",
  orbit: "Central System",
  description:
    "The central portfolio layer connecting Jsites identity, featured projects, technical skills, AI experiments, and collaboration channels.",
  position: { x: 50, y: 50 },
} as const;

export function UniverseMap() {
  const reduceMotion = useReducedMotion();
  const [activeId, setActiveId] = useState("core");
  const activeNode = useMemo(
    () =>
      activeId === coreNode.id
        ? coreNode
        : (universeNodes.find((node) => node.id === activeId) ?? universeNodes[0]),
    [activeId],
  );

  const cameraX = (50 - activeNode.position.x) * 2.5;
  const cameraY = (50 - activeNode.position.y) * 2.2;

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden bg-[#030712] text-slate-100">
      <SpaceBackground />

      <div className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-5 sm:px-8 lg:px-10">
        <header className="flex items-center justify-between rounded-[8px] border border-white/10 bg-slate-950/55 px-4 py-3 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
          <Link
            href="/"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm font-medium text-slate-200 transition duration-300 hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <ArrowLeft className="h-4 w-4" />
            Dashboard
          </Link>
          <div className="hidden text-center sm:block">
            <p className="text-xs uppercase tracking-[0.34em] text-slate-500">
              Jsites Navigation Layer
            </p>
          <h1 className="mt-1 text-lg font-semibold text-white">Portfolio Map</h1>
          </div>
          <a
            href="mailto:hello@acrosshub.dev"
            className="inline-flex h-10 items-center gap-2 rounded-full border border-violet-300/25 bg-violet-300/10 px-4 text-sm font-medium text-violet-100 transition duration-300 hover:border-violet-200/60 hover:bg-violet-300/15"
          >
            Contact
            <MoveRight className="h-4 w-4" />
          </a>
        </header>

        <section className="grid flex-1 items-center gap-6 py-8 lg:grid-cols-[1fr_360px]">
          <div className="relative min-h-[660px] overflow-hidden rounded-[8px] border border-white/10 bg-white/[0.035] shadow-[0_30px_120px_rgba(0,0,0,0.45)] backdrop-blur-2xl">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(34,211,238,0.12),transparent_20%),radial-gradient(circle_at_80%_20%,rgba(168,85,247,0.16),transparent_28%),radial-gradient(circle_at_18%_80%,rgba(14,165,233,0.14),transparent_30%)]" />
            <motion.div
              className="absolute inset-0"
              animate={reduceMotion ? { x: 0, y: 0, scale: 1 } : { x: cameraX, y: cameraY, scale: activeNode.id === "contact" ? 1 : 1.06 }}
              transition={{ duration: reduceMotion ? 0 : 0.75, ease: [0.22, 1, 0.36, 1] }}
            >
              <OrbitSystem activeId={activeId} onSelect={setActiveId} />
            </motion.div>
          </div>

          <GlassCard className="relative overflow-hidden p-5">
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-200/60 to-transparent" />
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-cyan-300/20 bg-cyan-300/10 px-3 py-1.5 text-xs text-cyan-100">
              <Sparkles className="h-3.5 w-3.5" />
              Node focus
            </div>
            <p className="text-sm text-slate-400">{activeNode.orbit}</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">{activeNode.label}</h2>
            <p className="mt-4 leading-7 text-slate-300">{activeNode.description}</p>
            <div className="mt-6 grid grid-cols-2 gap-3">
              {universeNodes.slice(0, 6).map((node) => (
                <button
                  key={node.id}
                  onClick={() => setActiveId(node.id)}
                  aria-pressed={activeId === node.id}
                  className={cn(
                    "rounded-[8px] border px-3 py-3 text-left text-xs transition duration-300",
                    activeId === node.id
                      ? "border-cyan-200/45 bg-cyan-300/10 text-cyan-100"
                      : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-violet-200/30 hover:text-white",
                  )}
                >
                  {node.label}
                </button>
              ))}
            </div>
          </GlassCard>
        </section>
      </div>
    </main>
  );
}

function SpaceBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(8,47,73,0.42),transparent_34%),linear-gradient(180deg,#020617_0%,#030712_48%,#090218_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.035)_1px,transparent_1px)] bg-[size:86px_86px] [mask-image:radial-gradient(circle_at_center,black,transparent_82%)]" />
      {(reduceMotion ? starField.slice(0, 10) : starField).map((star) => (
        <motion.span
          key={star.id}
          className={cn(
            "absolute rounded-full bg-cyan-100/80 shadow-[0_0_18px_rgba(34,211,238,0.8)]",
            star.size,
          )}
          style={{ left: star.left, top: star.top }}
          animate={reduceMotion ? { opacity: 0.35, scale: 1 } : { opacity: [0.2, 0.75, 0.2], scale: [0.8, 1.4, 0.8] }}
          transition={{
            duration: reduceMotion ? 0 : star.duration + 1,
            delay: star.delay,
            repeat: reduceMotion ? 0 : Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function OrbitSystem({
  activeId,
  onSelect,
}: {
  activeId: string;
  onSelect: (id: string) => void;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <div className="absolute left-1/2 top-1/2 aspect-square w-[720px] max-w-[145vw] -translate-x-1/2 -translate-y-1/2">
      <motion.div
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={{ duration: 72, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
        className="absolute inset-[8%] rounded-full border border-dashed border-cyan-200/18 will-change-transform"
      />
      <motion.div
        animate={reduceMotion ? { rotate: 0 } : { rotate: -360 }}
        transition={{ duration: 96, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
        className="absolute inset-[19%] rounded-full border border-dashed border-violet-200/20 will-change-transform"
      />
      <motion.div
        animate={reduceMotion ? { rotate: 0 } : { rotate: 360 }}
        transition={{ duration: 120, repeat: reduceMotion ? 0 : Infinity, ease: "linear" }}
        className="absolute inset-[30%] rounded-full border border-dashed border-white/12 will-change-transform"
      />

      <button
        onClick={() => onSelect("core")}
        aria-pressed={activeId === "core"}
        className={cn(
          "absolute left-1/2 top-1/2 z-20 flex h-32 w-32 -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full border border-cyan-200/40 bg-cyan-300/12 text-center shadow-[0_0_70px_rgba(34,211,238,0.32)] backdrop-blur-2xl transition duration-300 hover:scale-105 hover:bg-cyan-300/18",
          activeId === "core" && "scale-105 bg-cyan-300/18",
        )}
      >
        <span className="text-xs uppercase tracking-[0.24em] text-cyan-100">Core</span>
        <span className="mt-1 text-lg font-semibold text-white">Acrosshub Core</span>
      </button>

      {universeNodes.map((node, index) => (
          <UniverseNode
            key={node.id}
            node={node}
            index={index}
            active={activeId === node.id}
            onSelect={() => onSelect(node.id)}
          />
        ))}
    </div>
  );
}

function UniverseNode({
  node,
  index,
  active,
  onSelect,
}: {
  node: (typeof universeNodes)[number];
  index: number;
  active: boolean;
  onSelect: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const Icon = node.icon;
  const accent = accentStyles[node.accent];

  return (
    <motion.button
      onClick={onSelect}
      aria-pressed={active}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={reduceMotion ? { opacity: 1, scale: active ? 1.08 : 1, y: 0 } : { opacity: 1, scale: active ? 1.1 : 1, y: [0, -5, 0] }}
      whileHover={reduceMotion ? undefined : { scale: 1.12 }}
      whileTap={reduceMotion ? undefined : { scale: 0.98 }}
      transition={{
        opacity: { duration: 0.5, delay: index * 0.08 },
        scale: { duration: 0.35 },
        y: { duration: 6 + index * 0.35, repeat: reduceMotion ? 0 : Infinity, ease: "easeInOut" },
      }}
      className="absolute z-10 -translate-x-1/2 -translate-y-1/2 text-left will-change-transform"
      style={{ left: `${node.position.x}%`, top: `${node.position.y}%` }}
    >
      <span
        className={cn(
          "group flex min-w-[172px] items-center gap-3 rounded-[8px] border bg-slate-950/55 px-3 py-3 shadow-2xl backdrop-blur-2xl transition duration-300",
          accent.border,
          active ? "shadow-[0_0_45px_rgba(34,211,238,0.28)]" : accent.glow,
        )}
      >
        <span
          className={cn(
            "grid h-10 w-10 shrink-0 place-items-center rounded-[8px] border border-white/10 transition duration-300 group-hover:scale-110",
            accent.surface,
          )}
        >
          <Icon className="h-5 w-5 text-cyan-100" />
        </span>
        <span>
          <span className={cn("block text-xs", accent.text)}>{node.orbit}</span>
          <span className="block text-sm font-semibold text-white">{node.label}</span>
        </span>
      </span>
    </motion.button>
  );
}
