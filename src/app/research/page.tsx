import { Navbar } from "@/components/layout/navbar";
import { ResearchCard } from "@/components/portfolio/research-card";
import { SectionShell } from "@/components/portfolio/section-shell";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { researchExperiments } from "@/lib/portfolio";

export const metadata = {
  title: "AI Experiments",
  description:
    "Advanced AI systems, technical explorations, model workflows, and applied experiments by Muhammad Jamshaid Ali.",
  alternates: {
    canonical: "/research",
  },
};

export default function ResearchPage() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <Navbar />
      <SectionShell
        className="pt-28"
        eyebrow="AI Experiments"
        title="Advanced systems, AI prototypes, and technical explorations."
        description="A secondary lab for model workflows, datasets, methods, evaluation notes, and practical AI implementation ideas."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {researchExperiments.map((experiment) => (
            <ResearchCard key={experiment.slug} experiment={experiment} />
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
