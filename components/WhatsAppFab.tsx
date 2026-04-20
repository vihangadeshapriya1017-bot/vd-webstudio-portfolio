"use client";

import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { site } from "@/lib/site";

export function WhatsAppFab() {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className="fixed bottom-6 right-5 z-[100] sm:bottom-8 sm:right-8"
      initial={reduce ? false : { opacity: 0, scale: 0.85, y: 16 }}
      animate={reduce ? undefined : { opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div
        whileHover={reduce ? undefined : { scale: 1.06 }}
        whileTap={reduce ? undefined : { scale: 0.96 }}
      >
        <Link
          href={site.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Chat on WhatsApp — ${site.whatsappDisplay}`}
          className="flex size-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-[0_12px_40px_-8px_rgba(37,211,102,0.65)] ring-4 ring-[#050508] transition-shadow hover:shadow-[0_16px_48px_-8px_rgba(37,211,102,0.75)] sm:size-[3.75rem]"
        >
          <MessageCircle className="size-7 sm:size-8" strokeWidth={1.75} />
        </Link>
      </motion.div>
    </motion.div>
  );
}
