"use client";

import Image from "next/image";
import Link from "next/link";
import {
  motion,
  useMotionValueEvent,
  useScroll,
  useReducedMotion,
} from "framer-motion";
import { useState } from "react";
import { LinkButton } from "@/components/ui/button";
import { site } from "@/lib/site";

const nav = [
  { href: "#top", label: "Home" },
  { href: "#our-services", label: "Services" },
  { href: "#work", label: "Work" },
  { href: "#contact", label: "Contact" },
] as const;

export function SiteHeader() {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (y) => {
    setScrolled(y > 24);
  });

  return (
    <motion.header
      className="sticky top-0 z-50 border-b border-transparent"
      initial={false}
      animate={
        reduce
          ? {}
          : {
              borderColor: scrolled
                ? "rgba(255, 255, 255, 0.08)"
                : "rgba(255, 255, 255, 0)",
              backgroundColor: scrolled
                ? "rgba(14, 18, 24, 0.78)"
                : "rgba(14, 18, 24, 0)",
            }
      }
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      style={{
        backdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
        WebkitBackdropFilter: scrolled ? "blur(20px)" : "blur(0px)",
      }}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 gap-y-3 px-5 py-4 sm:px-8 sm:py-5">
        <Link
          href="#top"
          className="relative block h-9 w-36 shrink-0 sm:h-10 sm:w-40"
        >
          <span className="sr-only">{site.name} — Home</span>
          <Image
            src={site.logoSrc}
            alt=""
            fill
            className="vd-logo-blend object-left"
            sizes="160px"
            priority
          />
        </Link>

        <div className="flex flex-1 flex-wrap items-center justify-end gap-x-3 gap-y-2 sm:gap-x-5 md:gap-x-7">
          <nav className="flex flex-wrap justify-end gap-x-4 gap-y-2 sm:gap-x-6 md:gap-x-8">
            {nav.map(({ href, label }, i) => (
              <motion.div
                key={href}
                initial={reduce ? false : { opacity: 0, y: -8 }}
                animate={reduce ? undefined : { opacity: 1, y: 0 }}
                transition={{
                  delay: 0.05 * i,
                  duration: 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <Link
                  href={href}
                  className="text-sm font-medium text-zinc-400 transition-colors hover:text-cyan-400"
                >
                  {label}
                </Link>
              </motion.div>
            ))}
          </nav>

          <motion.div
            initial={reduce ? false : { opacity: 0, scale: 0.94 }}
            animate={reduce ? undefined : { opacity: 1, scale: 1 }}
            transition={{
              delay: 0.2,
              duration: 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="shrink-0"
          >
            <LinkButton
              href="#contact"
              size="sm"
              className="h-10 px-5 text-sm tracking-wide"
              motionSafe={false}
            >
              Request a Quote
            </LinkButton>
          </motion.div>
        </div>
      </div>
    </motion.header>
  );
}
