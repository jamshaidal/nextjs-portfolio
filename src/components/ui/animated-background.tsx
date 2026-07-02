"use client";

import { motion, useReducedMotion } from "framer-motion";

const particles = Array.from({ length: 16 }, (_, index) => ({
  id: index,
  left: `${(index * 37) % 100}%`,
  top: `${(index * 53) % 100}%`,
  delay: (index % 9) * 0.35,
  duration: 7 + (index % 6),
}));

export function AnimatedBackground() {
  const reduceMotion = useReducedMotion();

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#030712]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_14%,rgba(34,211,238,0.18),transparent_30%),radial-gradient(circle_at_80%_18%,rgba(168,85,247,0.18),transparent_28%),radial-gradient(circle_at_50%_88%,rgba(16,185,129,0.1),transparent_34%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.055)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_84%)]" />
      <div className="absolute left-1/2 top-0 h-px w-2/3 -translate-x-1/2 bg-gradient-to-r from-transparent via-cyan-200/50 to-transparent" />
      {(reduceMotion ? particles.slice(0, 6) : particles).map((particle) => (
        <motion.span
          key={particle.id}
          className="absolute h-1 w-1 rounded-full bg-cyan-200/70 shadow-[0_0_18px_rgba(34,211,238,0.9)] will-change-transform"
          style={{ left: particle.left, top: particle.top }}
          animate={
            reduceMotion
              ? { opacity: 0.35 }
              : {
                  y: [-10, 14, -10],
                  opacity: [0.22, 0.78, 0.22],
                  scale: [1, 1.45, 1],
                }
          }
          transition={
            reduceMotion
              ? { duration: 0 }
              : {
                  duration: particle.duration + 2,
                  delay: particle.delay,
                  repeat: Infinity,
                  ease: "easeInOut",
                }
          }
        />
      ))}
    </div>
  );
}
