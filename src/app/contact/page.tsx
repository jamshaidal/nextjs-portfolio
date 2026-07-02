import { Code2, Download, Mail, Network } from "lucide-react";

import { Navbar } from "@/components/layout/navbar";
import { ContactForm } from "@/components/portfolio/contact-form";
import { SectionShell } from "@/components/portfolio/section-shell";
import { AnimatedBackground } from "@/components/ui/animated-background";
import { GlassCard } from "@/components/ui/glass-card";
import { contactLinks, resume } from "@/lib/portfolio";

const socialIcons = {
  GitHub: Code2,
  LinkedIn: Network,
  Email: Mail,
};

export const metadata = {
  title: "Contact",
  description:
    "Contact Muhammad Jamshaid Ali for full-stack development, AI engineering, UI/UX development, and software collaboration.",
  alternates: {
    canonical: "/contact",
  },
};

export default function ContactPage() {
  return (
    <main id="main-content" className="relative min-h-screen overflow-hidden text-slate-100">
      <AnimatedBackground />
      <Navbar />
      <SectionShell
        className="pt-28"
        eyebrow="Contact Ecosystem"
        title="Open a channel for projects, mentoring, research, or collaboration."
        description="The contact layer includes a working form UI, social links, and a resume download area ready for your final PDF."
      >
        <div className="grid gap-5 lg:grid-cols-[1fr_0.8fr]">
          <ContactForm />
          <div className="space-y-5">
            <GlassCard className="p-5">
              <p className="text-sm text-cyan-200">Social Links</p>
              <div className="mt-5 grid gap-3">
                {contactLinks.map((link) => {
                  const Icon = socialIcons[link.label as keyof typeof socialIcons] ?? Mail;

                  return (
                    <a
                      key={link.label}
                      href={link.href}
                      className="flex items-center justify-between rounded-[8px] border border-white/10 bg-white/[0.04] px-4 py-3 text-slate-200 transition hover:border-cyan-200/40 hover:text-cyan-100"
                    >
                      <span className="inline-flex items-center gap-3">
                        <Icon className="h-4 w-4" />
                        {link.label}
                      </span>
                      <span className="text-xs text-slate-500">Open</span>
                    </a>
                  );
                })}
              </div>
            </GlassCard>

            <GlassCard className="p-5">
              <p className="text-sm text-violet-200">Resume</p>
              <h3 className="mt-2 text-2xl font-semibold text-white">Professional profile PDF</h3>
              <p className="mt-3 text-sm leading-6 text-slate-400">{resume.note}</p>
              <a
                href={resume.href}
                className="mt-5 inline-flex h-12 items-center gap-2 rounded-full bg-cyan-300 px-6 text-sm font-bold tracking-[0.14em] text-slate-950 transition hover:bg-cyan-200"
              >
                <Download className="h-4 w-4" />
                {resume.label}
              </a>
            </GlassCard>
          </div>
        </div>
      </SectionShell>
    </main>
  );
}
