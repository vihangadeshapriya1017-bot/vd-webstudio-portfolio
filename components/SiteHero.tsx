"use client";

import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { HeroInteractiveVisual } from "@/components/HeroInteractiveVisual";
import { LinkButton } from "@/components/ui/button";

export function SiteHero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative px-5 pb-20 pt-10 sm:px-8 sm:pb-28 sm:pt-14 md:pb-32 md:pt-16"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1fr_min(44%,480px)] lg:gap-12 xl:gap-16">
        <div className="max-w-xl lg:max-w-none">
          <motion.p
            className="mb-6 inline-flex rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-cyan-400/90 backdrop-blur-md"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            VD WEBSTUDIO
          </motion.p>

          <motion.h1
            className="text-[clamp(2rem,5vw,3.75rem)] font-extrabold leading-[0.98] tracking-[-0.03em] text-white"
            initial={reduce ? false : { opacity: 0, y: 28 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.72,
              delay: 0.05,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <span className="block">WE SHAPE</span>
            <span className="mt-1 block bg-gradient-to-r from-white via-cyan-100 to-cyan-400 bg-clip-text text-transparent sm:mt-1.5">
              THE PERFECT
            </span>
            <span className="mt-1 block text-zinc-100 sm:mt-1.5">SOLUTIONS</span>
          </motion.h1>

          <motion.p
            className="mt-8 max-w-md text-base font-medium leading-relaxed text-zinc-400 sm:text-lg"
            initial={reduce ? false : { opacity: 0, y: 20 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            Best Web Designer in Sri Lanka for teams that need custom web
            development, professional web design in Matara, and high-quality
            business websites that convert.
          </motion.p>

          <motion.div
            className="mt-10 flex flex-wrap items-center gap-4"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.2,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <LinkButton
              href="#contact"
              variant="ghost"
              size="lg"
              className="px-7"
            >
              Start a project
            </LinkButton>
            <Link
              href="#work"
              className="text-sm font-semibold text-zinc-400 underline-offset-4 transition-colors hover:text-white hover:underline"
            >
              View work
            </Link>
          </motion.div>

          <motion.div
            className="mt-12 h-px max-w-xs bg-gradient-to-r from-cyan-400/55 via-white/20 to-transparent"
            initial={reduce ? false : { scaleX: 0, opacity: 0 }}
            animate={reduce ? undefined : { scaleX: 1, opacity: 1 }}
            transition={{
              duration: 0.85,
              delay: 0.32,
              ease: [0.22, 1, 0.36, 1],
            }}
            style={{ originX: 0 }}
          />
        </div>

        <motion.div
          className="relative flex min-h-[280px] justify-center lg:min-h-0 lg:justify-end"
          initial={reduce ? false : { opacity: 0, x: 36 }}
          animate={reduce ? undefined : { opacity: 1, x: 0 }}
          transition={{
            duration: 0.75,
            delay: 0.15,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <HeroInteractiveVisual />
        </motion.div>
      </div>
    </section>
  );
}
