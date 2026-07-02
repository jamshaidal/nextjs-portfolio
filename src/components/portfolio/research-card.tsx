import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { GlassCard } from "@/components/ui/glass-card";
import type { ResearchExperiment } from "@/lib/portfolio";
import { accentStyles, cn } from "@/lib/styles";

export function ResearchCard({ experiment }: { experiment: ResearchExperiment }) {
  const Icon = experiment.icon;
  const accent = accentStyles[experiment.accent];

  return (
    <GlassCard interactive className={cn("relative overflow-hidden p-5", accent.border)}>
      <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r", accent.gradient)} />
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className={cn("text-sm", accent.text)}>{experiment.field}</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">{experiment.title}</h3>
        </div>
        <span className={cn("grid h-12 w-12 place-items-center rounded-[8px] border border-white/10", accent.surface)}>
          <Icon className="h-5 w-5 text-cyan-100" />
        </span>
      </div>
      <p className="mt-5 leading-7 text-slate-300">{experiment.summary}</p>
      <div className="mt-6 rounded-[8px] border border-white/10 bg-slate-950/45 p-4">
        <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Model</p>
        <p className="mt-2 text-sm text-slate-200">{experiment.model}</p>
      </div>
      <Link
        href={`/research/${experiment.slug}`}
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-cyan-100 transition hover:text-white"
      >
        Open experiment
        <ArrowRight className="h-4 w-4" />
      </Link>
    </GlassCard>
  );
}
