"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

export function GetStartedSection() {
  const reduce = useReducedMotion();

  return (
    <section className="px-5 pb-18 pt-2 sm:px-8 sm:pb-24 md:px-12">
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="overflow-hidden">
            <CardContent className="relative p-8 sm:p-10 md:p-12">
              <div className="pointer-events-none absolute -right-12 top-1/2 h-44 w-44 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
              <div className="relative flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-cyan-400/90">
                    Get Started
                  </p>
                  <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
                    Ready to launch your next digital experience?
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-zinc-400">
                    Tell us what you need. We will map a clear execution plan and
                    deliver a production-ready product with premium craft.
                  </p>
                </div>
                <LinkButton
                  href="#contact"
                  size="lg"
                  className="h-12 min-w-[11rem] gap-2"
                >
                  Get Started
                  <ArrowRight className="size-4" strokeWidth={2} />
                </LinkButton>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
