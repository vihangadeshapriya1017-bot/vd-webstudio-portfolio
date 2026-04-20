"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AppWindow,
  ArrowUpRight,
  Mail,
  Megaphone,
  MessageCircle,
  Palette,
  Smartphone,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";
import { Card, CardContent } from "@/components/ui/card";

const quickLinks = [
  { href: "#top", label: "Home" },
  { href: "#work", label: "Work Showcase" },
  { href: "#our-services", label: "Our Services" },
  { href: "#contact", label: "Contact Us" },
] as const;

const socials = [
  { href: site.socials.linkedin, label: "LinkedIn", Icon: AppWindow },
  { href: site.socials.instagram, label: "Instagram", Icon: Palette },
  { href: site.socials.facebook, label: "Facebook", Icon: Megaphone },
  { href: site.socials.github, label: "GitHub", Icon: Smartphone },
] as const;

export function SiteFooter() {
  const reduce = useReducedMotion();

  return (
    <footer
      id="footer"
      className="scroll-mt-6 border-t border-white/[0.06] px-5 py-18 sm:px-8 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr]"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        >
          <Card className="h-full">
            <CardContent className="flex h-full flex-col justify-between gap-6 p-7">
              <div>
                <div className="relative h-10 w-40">
                  <Image
                    src={site.logoSrc}
                    alt={`${site.name} logo`}
                    fill
                    className="vd-logo-blend object-left"
                    sizes="160px"
                  />
                </div>
                <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
                  We design and engineer premium digital products for ambitious
                  brands that care about speed, quality, and growth.
                </p>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {socials.map(({ href, label, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${site.name} on ${label}`}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-zinc-300 transition-colors hover:border-cyan-400/45 hover:text-cyan-300"
                  >
                    <Icon className="size-4" strokeWidth={1.9} />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardContent className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Quick Links
              </p>
              <nav aria-label="Footer quick links">
                <ul className="mt-5 space-y-3">
                  {quickLinks.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group inline-flex items-center gap-2 text-sm text-zinc-300 transition-colors hover:text-cyan-300"
                      >
                        {item.label}
                        <ArrowUpRight className="size-3.5 opacity-0 transition group-hover:opacity-100" />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </CardContent>
          </Card>

          <Card className="h-full">
            <CardContent className="p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                Contact
              </p>
              <div className="mt-5 space-y-4">
                <a
                  href={site.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-sm text-zinc-300 transition-colors hover:text-cyan-300"
                >
                  <MessageCircle className="size-4 text-cyan-400" strokeWidth={2} aria-hidden />
                  {site.whatsappDisplay}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center gap-2.5 break-all text-sm text-zinc-300 transition-colors hover:text-cyan-300"
                >
                  <Mail className="size-4 text-cyan-400" strokeWidth={2} aria-hidden />
                  {site.email}
                </a>
                <p className="text-sm text-zinc-500">{site.officeAddress}</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        <motion.p
          className="mt-10 border-t border-white/[0.06] pt-8 text-center text-xs text-zinc-500"
          initial={reduce ? false : { opacity: 0 }}
          whileInView={reduce ? undefined : { opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          © {new Date().getFullYear()} {site.name}. Crafted with precision.
        </motion.p>
      </div>
    </footer>
  );
}
