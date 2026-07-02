import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, Code2, ExternalLink } from "lucide-react";

import { AnimatedBackground } from "@/components/ui/animated-background";
import { GlassCard } from "@/components/ui/glass-card";
import { projects } from "@/lib/portfolio";
import { accentStyles, cn } from "@/lib/styles";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return {};
  }

  return {
    title: project.title,
    description: project.summary,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} | Project Case Study`,
      description: project.summary,
      url: `/projects/${project.slug}`,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    notFound();
  }

  const accent = accentStyles[project.accent];
  const Icon = project.icon;

  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <div className="mx-auto w-full max-w-7xl px-5 py-8 sm:px-8 lg:px-10">
        <Link
          href="/projects"
          className="inline-flex h-11 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-4 text-sm text-slate-200 backdrop-blur-xl transition hover:border-cyan-200/40 hover:text-cyan-100"
        >
          <ArrowLeft className="h-4 w-4" />
          Projects
        </Link>

        <section className="grid min-h-[72vh] items-center gap-8 py-12 lg:grid-cols-[1fr_0.82fr]">
          <div>
            <p className={cn("text-sm font-medium", accent.text)}>{project.eyebrow}</p>
            <h1 className="mt-4 text-4xl font-semibold leading-tight text-white sm:text-6xl">
              {project.title}
            </h1>
            <p className="mt-6 max-w-3xl text-lg leading-8 text-slate-300">
              {project.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a
                href={project.githubUrl}
                className="inline-flex h-12 items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-5 text-sm text-slate-200 transition hover:border-cyan-200/40"
              >
                <Code2 className="h-4 w-4" />
                GitHub
              </a>
              <a
                href={project.demoUrl}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-cyan-300 px-5 text-sm font-bold tracking-[0.12em] text-slate-950 transition hover:bg-cyan-200"
              >
                Live Demo
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </div>

          <GlassCard className={cn("relative overflow-hidden p-5", accent.border)}>
            <div className={cn("absolute inset-x-0 top-0 h-px bg-gradient-to-r", accent.gradient)} />
            <span className={cn("grid h-14 w-14 place-items-center rounded-[8px] border border-white/10", accent.surface)}>
              <Icon className="h-6 w-6 text-cyan-100" />
            </span>
            <div className="mt-6 grid gap-3">
              <Info label="Role" value={project.role} />
              <Info label="Status" value={project.status} />
              <Info label="Stack" value={project.stack.join(" / ")} />
            </div>
          </GlassCard>
        </section>

        <section className="grid gap-4 lg:grid-cols-3">
          <CaseBlock title="Challenge" body={project.challenge} />
          <CaseBlock title="Solution" body={project.solution} />
          <GlassCard className="p-5">
            <p className="text-sm text-emerald-200">Results</p>
            <ul className="mt-4 space-y-3">
              {project.results.map((result) => (
                <li key={result} className="rounded-[8px] border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-slate-300">
                  {result}
                </li>
              ))}
            </ul>
          </GlassCard>
        </section>

        <section className="py-16">
          <div className="mb-6">
            <p className="text-sm text-cyan-200">Gallery Support</p>
            <h2 className="mt-2 text-3xl font-semibold text-white">Screenshots and product moments</h2>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {project.screenshots.map((shot, index) => (
              <GlassCard key={shot.title} className="min-h-56 overflow-hidden p-5">
                <div className="mb-5 grid h-28 place-items-center rounded-[8px] border border-white/10 bg-slate-950/55">
                  <span className="text-4xl font-semibold text-white/20">0{index + 1}</span>
                </div>
                <h3 className="text-xl font-semibold text-white">{shot.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-400">{shot.description}</p>
              </GlassCard>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

function Info({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-[8px] border border-white/10 bg-slate-950/45 p-4">
      <p className="text-xs uppercase tracking-[0.18em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm leading-6 text-slate-200">{value}</p>
    </div>
  );
}

function CaseBlock({ title, body }: { title: string; body: string }) {
  return (
    <GlassCard className="p-5">
      <p className="text-sm text-cyan-200">{title}</p>
      <p className="mt-4 leading-7 text-slate-300">{body}</p>
    </GlassCard>
  );
}
