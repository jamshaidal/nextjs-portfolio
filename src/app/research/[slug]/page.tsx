import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";

import { AnimatedBackground } from "@/components/ui/animated-background";
import { GlassCard } from "@/components/ui/glass-card";
import { researchExperiments } from "@/lib/portfolio";
import { accentStyles, cn } from "@/lib/styles";

export function generateStaticParams() {
  return researchExperiments.map((experiment) => ({ slug: experiment.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const experiment = researchExperiments.find((item) => item.slug === slug);

  if (!experiment) {
    return {};
  }

  return {
    title: experiment.title,
    description: experiment.summary,
    alternates: {
      canonical: `/research/${experiment.slug}`,
    },
    openGraph: {
      title: `${experiment.title} | AI Experiment`,
      description: experiment.summary,
      url: `/research/${experiment.slug}`,
      type: "article",
    },
  };
}

export default async function ResearchDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const experiment = researchExperiments.find((item) => item.slug === slug);

  if (!experiment) {
    notFound();
  }

  const Icon = experiment.icon;
  const accent = accentStyles[experiment.accent];

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Link
          href="/research"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm text-slate-200 backdrop-blur-xl transition hover:border-cyan-200/40 hover:text-cyan-100"
        >
          <ArrowLeft className="h-4 w-4" />
          AI Experiments
        </Link>

        <section className="grid items-center gap-8 py-12 lg:grid-cols-[1fr_0.84fr]">
          <div>
            <p className={cn("text-sm font-medium", accent.text)}>{experiment.field}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-6xl">
              {experiment.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {experiment.description}
            </p>
          </div>
          <GlassCard className={cn("relative overflow-hidden p-5", accent.border)}>
            <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r", accent.gradient)} />
            <span className={cn("grid h-14 w-14 place-items-center rounded-[8px] border border-white/10", accent.surface)}>
              <Icon className="h-6 w-6 text-cyan-100" />
            </span>
            <Info label="Model" value={experiment.model} />
            <Info label="Publication" value={`${experiment.publication.type} - ${experiment.publication.venue} - ${experiment.publication.status}`} />
          </GlassCard>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <ListPanel title="Dataset References" items={experiment.datasets} tone="cyan" />
          <ListPanel title="Methods" items={experiment.methods} tone="violet" />
          <ListPanel title="Outcomes" items={experiment.outcomes} tone="emerald" />
        </section>

        <section className="py-16">
          <div className="mb-6">
            <p className="text-sm text-cyan-200">Experiment Timeline</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Technical exploration phases</h2>
          </div>
          <div className="relative">
            <div className="absolute left-5 top-0 hidden h-full w-px bg-gradient-to-b from-cyan-200 via-violet-300 to-emerald-200 md:block" />
            <div className="space-y-4">
              {experiment.timeline.map((item, index) => (
                <GlassCard key={item.phase} className="relative ml-0 p-5 md:ml-12">
                  <span className="absolute -left-[3.25rem] top-6 hidden h-10 w-10 place-items-center rounded-full border border-cyan-200/30 bg-cyan-300/10 text-sm text-cyan-100 md:grid">
                    {index + 1}
                  </span>
                  <p className="text-sm text-slate-500">{item.date}</p>
                  <h3 className="mt-2 text-xl font-semibold text-white">{item.phase}</h3>
                  <p className="mt-3 leading-7 text-slate-300">{item.detail}</p>
                </GlassCard>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="mt-5 rounded-[8px] border border-white/10 bg-slate-950/45 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-200">{value}</p>
    </div>
  );
}

function ListPanel({
  title,
  items,
  tone,
}: {
  title: string;
  items: string[];
  tone: "cyan" | "violet" | "emerald";
}) {
  const toneClass = {
    cyan: "text-cyan-200",
    violet: "text-violet-200",
    emerald: "text-emerald-200",
  }[tone];

  return (
    <GlassCard className="p-5">
      <p className={cn("text-sm", toneClass)}>{title}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {items.map((item) => (
          <span key={item} className="rounded-full border border-white/10 bg-white/[0.055] px-3 py-1 text-sm text-slate-300">
            {item}
          </span>
        ))}
      </div>
    </GlassCard>
  );
}
