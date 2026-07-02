import Link from "next/link";
import { Code2, MonitorPlay } from "lucide-react";

import { GlassCard } from "@/components/ui/glass-card";
import type { Project } from "@/lib/portfolio";
import { accentStyles, cn } from "@/lib/styles";

export function ProjectCard({ project }: { project: Project }) {
  const Icon = project.icon;
  const accent = accentStyles[project.accent];

  return (
    <GlassCard
      interactive
      className={cn("group relative flex min-h-[390px] flex-col overflow-hidden p-5", accent.border)}
    >
      <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r", accent.gradient)} />
      <div className="absolute -right-16 -top-16 h-44 w-44 rounded-full bg-white/10 blur-3xl transition duration-500 group-hover:bg-cyan-300/18" />

      <div className="relative mb-5 flex items-start justify-between gap-4">
        <div>
          <p className={cn("text-sm", accent.text)}>{project.eyebrow}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{project.title}</h3>
        </div>
        <span className={cn("grid h-12 w-12 place-items-center rounded-[8px] border border-white/10", accent.surface)}>
          <Icon className="h-5 w-5 text-cyan-100" />
        </span>
      </div>

      <p className="relative leading-7 text-slate-300">{project.summary}</p>

      <div className="relative mt-5 flex flex-wrap gap-2">
        {project.stack.slice(0, 5).map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-xs text-slate-300"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="relative mt-auto pt-8">
        <div className="mb-4 grid grid-cols-3 gap-2">
          {project.screenshots.slice(0, 3).map((shot, index) => (
            <div
              key={shot.title}
              className="min-h-20 rounded-[8px] border border-white/10 bg-slate-950/45 p-3"
            >
              <span className="text-xs text-slate-500">0{index + 1}</span>
              <p className="mt-2 text-xs font-medium text-slate-200">{shot.title}</p>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex h-11 items-center justify-center rounded-full bg-cyan-300 px-5 text-sm font-bold tracking-[0.12em] text-slate-950 transition hover:bg-cyan-200"
          >
            Case Study
          </Link>
          <a
            href={project.githubUrl}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm text-slate-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
          >
            <Code2 className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={project.demoUrl}
            className="inline-flex h-11 items-center gap-2 rounded-full border border-violet-300/25 bg-violet-300/10 px-4 text-sm text-violet-100 transition hover:border-violet-200/50"
          >
            <MonitorPlay className="h-4 w-4" />
            Demo
          </a>
        </div>
      </div>
    </GlassCard>
  );
}
