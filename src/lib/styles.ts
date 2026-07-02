import type { Accent } from "@/lib/site";

export const accentStyles: Record<
  Accent,
  {
    border: string;
    glow: string;
    gradient: string;
    text: string;
    surface: string;
  }
> = {
  cyan: {
    border: "border-cyan-300/25",
    glow: "shadow-cyan-500/20",
    gradient: "from-cyan-300 via-sky-300 to-blue-400",
    text: "text-cyan-200",
    surface: "bg-cyan-300/10",
  },
  purple: {
    border: "border-violet-300/25",
    glow: "shadow-violet-500/20",
    gradient: "from-violet-300 via-fuchsia-300 to-purple-500",
    text: "text-violet-200",
    surface: "bg-violet-300/10",
  },
  emerald: {
    border: "border-emerald-300/25",
    glow: "shadow-emerald-500/20",
    gradient: "from-emerald-300 via-teal-300 to-cyan-400",
    text: "text-emerald-200",
    surface: "bg-emerald-300/10",
  },
  amber: {
    border: "border-amber-300/25",
    glow: "shadow-amber-500/20",
    gradient: "from-amber-200 via-orange-300 to-violet-400",
    text: "text-amber-200",
    surface: "bg-amber-300/10",
  },
};

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}
