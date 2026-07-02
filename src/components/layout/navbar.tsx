"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Menu, Rocket, TerminalSquare } from "lucide-react";
import Link from "next/link";

import { siteConfig } from "@/lib/site";

export function Navbar() {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={reduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: reduceMotion ? 0 : 0.45, ease: "easeOut" }}
      className="sticky top-5 z-30 mx-auto w-full max-w-7xl px-5 sm:px-8 lg:px-10"
    >
      <nav aria-label="Primary navigation" className="flex items-center justify-between rounded-[8px] border border-white/10 bg-slate-950/70 px-4 py-3 shadow-[0_20px_70px_rgba(0,0,0,0.35)] backdrop-blur-2xl">
        <Link href="/#home" className="flex items-center gap-3 rounded-[8px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-200">
          <span className="grid h-10 w-10 place-items-center rounded-[8px] border border-cyan-300/25 bg-cyan-300/10 shadow-[0_0_30px_rgba(34,211,238,0.22)]">
            <TerminalSquare className="h-5 w-5 text-cyan-200" />
          </span>
          <span>
            <span className="block text-sm font-semibold text-white">
              {siteConfig.name}
            </span>
            <span className="block text-xs text-slate-400">
              {siteConfig.brand} Portfolio OS
            </span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 lg:flex">
          {siteConfig.nav.map((item) => (
            <Link
              key={item.label}
              href={item.href.startsWith("#") ? `/${item.href}` : item.href}
              className="rounded-full px-4 py-2 text-sm text-slate-300 transition duration-300 hover:bg-white/[0.07] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200"
            >
              {item.label}
            </Link>
          ))}
        </div>

        <Link
          href="/contact"
          className="hidden h-10 items-center gap-2 rounded-full border border-violet-300/25 bg-violet-300/10 px-4 text-sm font-medium text-violet-100 transition duration-300 hover:border-violet-200/60 hover:bg-violet-300/15 sm:inline-flex"
        >
          <Rocket className="h-4 w-4" />
          Contact
        </Link>
        <Link
          href="#dashboard"
          aria-label="Open dashboard preview"
          className="grid h-10 w-10 place-items-center rounded-[8px] border border-white/10 bg-white/[0.06] text-slate-200 backdrop-blur-xl transition duration-300 hover:border-cyan-200/40 hover:text-cyan-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-200 lg:hidden"
        >
          <Menu className="h-5 w-5" />
        </Link>
      </nav>
    </motion.header>
  );
}
