"use client";

import { motion, useReducedMotion } from "framer-motion";
import { AppWindow, Megaphone, Palette, Smartphone } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    title: "Web Design",
    description: "Conversion-focused brand websites with premium UI composition.",
    icon: Palette,
  },
  {
    title: "App Development",
    description: "Scalable web and mobile app products engineered for growth.",
    icon: Smartphone,
  },
  {
    title: "Digital Marketing",
    description: "Performance campaigns and funnels aligned with business goals.",
    icon: Megaphone,
  },
  {
    title: "UI/UX Designing",
    description: "Research-led interaction systems with polished user journeys.",
    icon: AppWindow,
  },
] as const;

export function OurServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="our-services"
      className="scroll-mt-6 px-5 py-24 sm:px-8 sm:py-28 md:px-12 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mx-auto max-w-2xl text-center"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400/90">
            Our Services
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            End-to-End Digital Execution
          </h2>
          <p className="mt-5 text-base leading-relaxed text-zinc-400 sm:text-lg">
            A compact, senior-led stack covering design, engineering, and growth
            across Sri Lanka with execution quality trusted by modern brands.
          </p>
        </motion.div>

        <ul className="mt-14 grid list-none gap-5 sm:grid-cols-2 lg:gap-6">
          {services.map((service, index) => (
            <motion.li
              key={service.title}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10%" }}
              transition={{
                duration: 0.5,
                delay: reduce ? 0 : index * 0.06,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <Card className="h-full transition-colors hover:border-cyan-400/25">
                <CardContent className="flex h-full flex-col gap-4 p-7 sm:p-8">
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-cyan-400/12 text-cyan-300 ring-1 ring-cyan-400/25">
                    <service.icon className="size-5" strokeWidth={1.9} />
                  </div>
                  <h3 className="text-lg font-semibold text-zinc-100">{service.title}</h3>
                  <p className="text-sm leading-relaxed text-zinc-400">{service.description}</p>
                </CardContent>
              </Card>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}
