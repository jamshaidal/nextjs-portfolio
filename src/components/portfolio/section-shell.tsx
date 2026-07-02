import { Sparkles } from "lucide-react";

import { cn } from "@/lib/styles";

type SectionShellProps = {
  id?: string;
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
  className?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
}: SectionShellProps) {
  return (
    <section
      id={id}
      className={cn("mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:px-10", className)}
    >
      <div className="mb-8 flex flex-col justify-between gap-5 md:flex-row md:items-end">
        <div>
          <p className="inline-flex items-center gap-2 text-sm font-medium text-cyan-200">
            <Sparkles className="h-4 w-4" />
            {eyebrow}
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-semibold leading-tight text-white sm:text-4xl lg:text-5xl">
            {title}
          </h2>
        </div>
        <p className="max-w-xl text-sm leading-7 text-slate-400">{description}</p>
      </div>
      {children}
    </section>
  );
}
