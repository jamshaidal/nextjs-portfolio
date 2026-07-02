"use client";

import { useMemo, useState } from "react";
import { BookOpen, Filter } from "lucide-react";

import { GlassCard } from "@/components/ui/glass-card";
import { learningPaths, roadmapSections, tutorials, type LearningPath } from "@/lib/portfolio";
import { accentStyles, cn } from "@/lib/styles";

const categories: Array<"All" | LearningPath["category"]> = [
  "All",
  "Frontend",
  "Backend",
  "AI/ML",
  "Career",
];

export function StudentHubContent() {
  const [category, setCategory] = useState<(typeof categories)[number]>("All");
  const filteredPaths = useMemo(
    () =>
      category === "All"
        ? learningPaths
        : learningPaths.filter((path) => path.category === category),
    [category],
  );
  const filteredTutorials = useMemo(
    () =>
      category === "All"
        ? tutorials
        : tutorials.filter((tutorial) => tutorial.category === category),
    [category],
  );

  return (
    <div className="space-y-8">
      <GlassCard className="p-4">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2 text-sm text-slate-300">
            <Filter className="h-4 w-4 text-cyan-200" />
            Filter skills
          </span>
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              aria-pressed={category === item}
              className={cn(
                "rounded-full border px-4 py-2 text-sm transition duration-300",
                category === item
                  ? "border-cyan-200/50 bg-cyan-300/12 text-cyan-100"
                  : "border-white/10 bg-white/[0.04] text-slate-400 hover:border-violet-200/40 hover:text-white",
              )}
            >
              {item}
            </button>
          ))}
        </div>
      </GlassCard>

      <div className="grid gap-4 lg:grid-cols-2">
        {filteredPaths.map((path) => {
          const accent = accentStyles[path.accent];

          return (
            <GlassCard key={path.slug} interactive className={cn("p-5", accent.border)}>
              <p className={cn("text-sm", accent.text)}>
                {path.category} - {path.level} - {path.duration}
              </p>
              <h3 className="mt-2 text-2xl font-semibold text-white">{path.title}</h3>
              <p className="mt-4 leading-7 text-slate-300">{path.summary}</p>
              <div className="mt-5 grid gap-2 sm:grid-cols-2">
                {path.modules.map((module) => (
                  <span
                    key={module}
                    className="rounded-[8px] border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300"
                  >
                    {module}
                  </span>
                ))}
              </div>
              <div className="mt-5 flex flex-wrap gap-2">
                {path.resources.map((resource) => (
                  <span
                    key={resource}
                    className="rounded-full border border-cyan-300/15 bg-cyan-300/8 px-3 py-1 text-xs text-cyan-100"
                  >
                    {resource}
                  </span>
                ))}
              </div>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid gap-4 lg:grid-cols-[0.9fr_1.1fr]">
        <GlassCard className="p-5">
          <p className="text-sm text-cyan-200">Roadmap System</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Professional growth path</h3>
          <div className="mt-6 space-y-4">
            {roadmapSections.map((section, index) => {
              const Icon = section.icon;

              return (
                <div key={section.title} className="relative rounded-[8px] border border-white/10 bg-slate-950/45 p-4">
                  <div className="mb-3 flex items-center gap-3">
                    <span className="grid h-10 w-10 place-items-center rounded-[8px] border border-cyan-300/20 bg-cyan-300/10">
                      <Icon className="h-5 w-5 text-cyan-100" />
                    </span>
                    <div>
                      <p className="text-xs text-slate-500">Step {String(index + 1).padStart(2, "0")}</p>
                      <h4 className="font-semibold text-white">{section.title}</h4>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {section.items.map((item) => (
                      <span key={item} className="rounded-full bg-white/[0.055] px-3 py-1 text-xs text-slate-300">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </GlassCard>

        <GlassCard className="p-5">
          <p className="inline-flex items-center gap-2 text-sm text-violet-200">
            <BookOpen className="h-4 w-4" />
            Tutorial Library
          </p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Technical notes and compact guides</h3>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {filteredTutorials.map((tutorial) => (
              <div key={tutorial.title} className="rounded-[8px] border border-white/10 bg-white/[0.04] p-4">
                <p className="text-xs text-slate-500">
                  {tutorial.category} - {tutorial.duration}
                </p>
                <h4 className="mt-2 font-semibold text-white">{tutorial.title}</h4>
                <p className="mt-3 text-sm leading-6 text-slate-400">{tutorial.summary}</p>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
