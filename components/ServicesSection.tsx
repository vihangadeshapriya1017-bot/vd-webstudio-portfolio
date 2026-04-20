"use client";

import { motion, useReducedMotion } from "framer-motion";

const services = [
  {
    title: "Business Websites",
    body: "Corporate presence, positioning, and conversion-ready structure.",
  },
  {
    title: "E-commerce Websites",
    body: "Storefronts with catalog discipline and checkout you can operate—including builds like tgfashion.lk.",
  },
  {
    title: "Travel / Tour Websites",
    body: "Itineraries, availability, and flows built for operators—not brochure pages.",
  },
  {
    title: "Portfolio & Blog Websites",
    body: "Editorial layouts, case studies, and publishing that stays fast.",
  },
  {
    title: "Hotel / Agency Websites",
    body: "Rooms, bookings, and brand-grade hospitality UX.",
  },
  {
    title: "Educational Websites",
    body: "Portals, courses, and access control that match how you teach.",
  },
] as const;

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item = {
  hidden: { opacity: 0, y: 28 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
  },
};

export function ServicesSection() {
  const reduce = useReducedMotion();

  return (
    <section
      id="services"
      className="scroll-mt-6 px-5 py-20 sm:px-8 sm:py-28 md:py-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.5rem]">
            Services
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-zinc-400 md:text-lg">
            Six niches we deliver with the same engineering standards—tight
            scope, refined UI, production-ready code.
          </p>
        </motion.div>

        <motion.ul
          className="mt-14 grid list-none grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
          variants={reduce ? undefined : container}
          initial={reduce ? false : "hidden"}
          whileInView={reduce ? undefined : "show"}
          viewport={{ once: true, margin: "-40px" }}
        >
          {services.map((s) => (
            <motion.li
              key={s.title}
              variants={reduce ? undefined : item}
              className="vd-glass group rounded-2xl px-7 py-9 transition-colors duration-300 hover:border-cyan-400/20"
            >
              <div className="mb-4 h-px w-8 bg-gradient-to-r from-cyan-400 to-transparent opacity-80 transition-all duration-300 group-hover:w-12" />
              <h3 className="text-lg font-semibold tracking-tight text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {s.body}
              </p>
            </motion.li>
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
