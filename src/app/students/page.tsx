import { Navbar } from "@/components/layout/navbar";
import { SectionShell } from "@/components/portfolio/section-shell";
import { StudentHubContent } from "@/components/portfolio/student-hub";
import { AnimatedBackground } from "@/components/ui/animated-background";

export const metadata = {
  title: "Professional Resources",
  description:
    "Skill paths, technical notes, roadmaps, and compact guides from Muhammad Jamshaid Ali.",
  alternates: {
    canonical: "/students",
  },
};

export default function ResourcesPage() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <Navbar />
      <SectionShell
        className="pt-28"
        eyebrow="Professional Resources"
        title="Skill paths, notes, roadmaps, and compact technical guides."
        description="A secondary resource area for mentoring and documentation work, kept separate from the main recruiter-focused portfolio flow."
      >
        <StudentHubContent />
      </SectionShell>
    </main>
  );
}
