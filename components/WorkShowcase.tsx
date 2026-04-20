"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { DeviceMockup } from "@/components/DeviceMockup";
import { LinkButton } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { showcaseProjects } from "@/lib/showcase";

function ClientMark({
  client,
  logoSrc,
}: {
  client: string;
  logoSrc?: string;
}) {
  if (logoSrc) {
    return (
      <div className="relative mx-auto h-9 w-[7.5rem]">
        <Image
          src={logoSrc}
          alt={`${client} logo`}
          fill
          className="object-contain object-center"
          sizes="120px"
        />
      </div>
    );
  }

  return (
    <p className="text-center text-base font-semibold tracking-tight text-white">
      {client}
    </p>
  );
}

export function WorkShowcase() {
  const reduce = useReducedMotion();

  return (
    <section
      id="work"
      className="scroll-mt-6 px-5 py-28 sm:px-8 sm:py-32 md:px-12 md:py-40"
    >
      <div className="mx-auto max-w-[1200px]">
        <header className="mx-auto mb-20 max-w-2xl text-center md:mb-28">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400/90">
            Selected work
          </p>
          <h2 className="mt-5 text-3xl font-bold tracking-tight sm:text-4xl md:text-[2.65rem] md:leading-[1.1]">
            Work Showcase
          </h2>
          <p className="mt-6 text-base leading-relaxed text-zinc-400 md:text-lg">
            VD WEBSTUDIO Portfolio: live client projects built with custom web
            development in Sri Lanka and delivered as high-quality business websites.
          </p>
        </header>

        <ul className="mx-auto grid max-w-5xl list-none grid-cols-1 gap-y-20 gap-x-10 md:grid-cols-2 md:gap-x-12 md:gap-y-24">
          {showcaseProjects.map((project, index) => {
            return (
              <motion.li
                key={project.id}
                className="flex flex-col"
                initial={reduce ? false : { opacity: 0, y: 32 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-12%" }}
                transition={{
                  duration: 0.55,
                  delay: reduce ? 0 : index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <motion.div
                  className="flex flex-col"
                  whileHover={
                    reduce
                      ? undefined
                      : {
                          y: -12,
                          rotateX: -2,
                          rotateY: 2,
                          filter: "drop-shadow(0 22px 36px rgba(0,0,0,0.45))",
                          transition: {
                            type: "spring",
                            stiffness: 380,
                            damping: 26,
                            mass: 0.65,
                          },
                        }
                  }
                  whileTap={
                    reduce ? undefined : { scale: 0.992, y: -6 }
                  }
                >
                  <DeviceMockup
                    type={project.mockup}
                    imageSrc={project.imageSrc}
                    imageAlt={`${project.client} — ${project.title}`}
                    priority={index < 2}
                  />
                  <Card className="mt-10 bg-white/[0.02]">
                    <CardContent className="flex flex-col items-center gap-3 px-4 text-center">
                      <ClientMark
                        client={project.client}
                        logoSrc={project.logoSrc}
                      />
                      <p className="max-w-[18rem] text-base font-semibold leading-snug tracking-tight text-zinc-200">
                        {project.title}
                      </p>
                      <p className="max-w-[19rem] text-sm leading-relaxed text-zinc-500">
                        {project.summary}
                      </p>
                      <LinkButton
                        href={project.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        size="md"
                        className="mt-2 h-10 px-5 text-sm"
                      >
                        Live Demo
                      </LinkButton>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
