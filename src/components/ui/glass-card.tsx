import { cn } from "@/lib/styles";

type GlassCardProps = React.HTMLAttributes<HTMLDivElement> & {
  interactive?: boolean;
};

export function GlassCard({
  className,
  interactive = false,
  children,
  ...props
}: GlassCardProps) {
  return (
    <div
      className={cn(
        "rounded-[8px] border border-white/10 bg-white/[0.055] shadow-[0_24px_90px_rgba(0,0,0,0.35)] backdrop-blur-2xl",
        interactive &&
          "transition duration-300 hover:-translate-y-1 hover:border-cyan-200/30 hover:bg-white/[0.075]",
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
