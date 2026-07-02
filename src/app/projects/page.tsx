import { Navbar } from "@/components/layout/navbar";
import { ProjectCard } from "@/components/portfolio/project-card";
import { SectionShell } from "@/components/portfolio/section-shell";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { projects } from "@/lib/portfolio";

export const metadata = {
  title: "Projects",
  description:
    "Professional project case studies by Muhammad Jamshaid Ali with stack details, GitHub links, demos, and results.",
  alternates: {
    canonical: "/projects",
  },
};

export default function ProjectsPage() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <Navbar />
      <SectionShell
        className="pt-28"
        eyebrow="Project Showcase"
        title="Professional case studies for products, dashboards, AI tools, and UI systems."
        description="Each project includes stack badges, links, gallery notes, and a structured challenge, solution, and results story."
      >
        <div className="grid gap-4 lg:grid-cols-3">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </SectionShell>
    </main>
  );
}
