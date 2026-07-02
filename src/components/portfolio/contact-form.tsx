"use client";

import { useState } from "react";
import { Send } from "lucide-react";

import { GlassCard } from "@/components/ui/glass-card";

export function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  return (
    <GlassCard className="p-5">
      <form
        className="space-y-4"
        onSubmit={(event) => {
          event.preventDefault();
          const form = new FormData(event.currentTarget);
          const name = String(form.get("name") ?? "");
          const email = String(form.get("email") ?? "");
          const message = String(form.get("message") ?? "");
          const subject = encodeURIComponent(`Acrosshub inquiry from ${name}`);
          const body = encodeURIComponent(`${message}\n\nFrom: ${name}\nEmail: ${email}`);

          window.location.href = `mailto:hello@acrosshub.dev?subject=${subject}&body=${body}`;
          setSubmitted(true);
        }}
      >
        <div>
          <label className="text-sm text-slate-300" htmlFor="name">
            Name
          </label>
          <input
            id="name"
            name="name"
            required
            className="mt-2 h-12 w-full rounded-[8px] border border-white/10 bg-slate-950/55 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50"
            placeholder="Your name"
          />
        </div>
        <div>
          <label className="text-sm text-slate-300" htmlFor="email">
            Email
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            className="mt-2 h-12 w-full rounded-[8px] border border-white/10 bg-slate-950/55 px-4 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50"
            placeholder="you@example.com"
          />
        </div>
        <div>
          <label className="text-sm text-slate-300" htmlFor="message">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={6}
            className="mt-2 w-full resize-none rounded-[8px] border border-white/10 bg-slate-950/55 px-4 py-3 text-sm text-white outline-none transition placeholder:text-slate-600 focus:border-cyan-200/50"
            placeholder="Tell me about the project, mentorship, research, or collaboration."
          />
        </div>
        <button
          type="submit"
          className="inline-flex h-12 items-center gap-2 rounded-full bg-cyan-300 px-6 text-sm font-bold tracking-[0.14em] text-slate-950 transition hover:bg-cyan-200"
        >
          Send Signal
          <Send className="h-4 w-4" />
        </button>
        {submitted ? (
          <p className="rounded-[8px] border border-emerald-300/20 bg-emerald-300/10 px-4 py-3 text-sm text-emerald-100">
            Your email app should open with a drafted message. Connect this to an email API later for direct inbox delivery.
          </p>
        ) : null}
      </form>
    </GlassCard>
  );
}
