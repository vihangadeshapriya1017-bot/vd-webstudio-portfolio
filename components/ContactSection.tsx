"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Mail, MapPin, MessageCircle, Send } from "lucide-react";
import { useState } from "react";
import { useForm, type UseFormRegisterReturn } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { site } from "@/lib/site";

type ContactFormValues = {
  name: string;
  email: string;
  message: string;
};

type SubmitStatus = {
  type: "success" | "error";
  message: string;
} | null;

export function ContactSection() {
  const reduce = useReducedMotion();
  const [status, setStatus] = useState<SubmitStatus>(null);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormValues>({
    defaultValues: {
      name: "",
      email: "",
      message: "",
    },
    mode: "onBlur",
  });

  const onSubmit = async (values: ContactFormValues) => {
    setStatus(null);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(values),
      });

      const data: { ok?: boolean; message?: string } = await response.json();

      if (!response.ok || !data.ok) {
        setStatus({
          type: "error",
          message: data.message ?? "Unable to send your message right now.",
        });
        return;
      }

      const waMessage = [
        "Hello VD WEBSTUDIO, I submitted a project inquiry.",
        `Full Name: ${values.name}`,
        `Email Address: ${values.email}`,
        `Project Brief: ${values.message}`,
      ].join("\n");
      const waUrl = `${site.whatsappHref}?text=${encodeURIComponent(waMessage)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      setStatus({
        type: "success",
        message:
          data.message ??
          "Message sent successfully to both WhatsApp and Email!",
      });
      reset();
    } catch {
      setStatus({
        type: "error",
        message: "Network error. Please try again in a moment.",
      });
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-6 px-5 pb-24 pt-8 sm:px-8 sm:pb-28 md:px-12 md:pb-32"
    >
      <div className="mx-auto max-w-6xl">
        <motion.div
          className="mb-10 max-w-2xl"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400/90">
            Contact Us
          </p>
          <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl">
            Let&apos;s Build Something Exceptional
          </h2>
        </motion.div>

        <div className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <Card className="h-full">
              <CardContent className="p-7 sm:p-8">
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
                  <Field
                    id="name"
                    label="Full Name"
                    placeholder="Enter full name"
                    error={errors.name?.message}
                    registration={register("name", {
                      required: "Full name is required.",
                      minLength: {
                        value: 2,
                        message: "Name must have at least 2 characters.",
                      },
                    })}
                  />
                  <Field
                    id="email"
                    label="Email Address"
                    type="email"
                    placeholder="Enter email address"
                    error={errors.email?.message}
                    registration={register("email", {
                      required: "Email address is required.",
                      pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Enter a valid email address.",
                      },
                    })}
                  />
                  <Field
                    id="message"
                    label="Project Brief"
                    placeholder="Tell us about your project goals"
                    isTextarea
                    error={errors.message?.message}
                    registration={register("message", {
                      required: "Project brief is required.",
                      minLength: {
                        value: 20,
                        message: "Please provide at least 20 characters.",
                      },
                    })}
                  />

                  <div className="pt-2">
                    <Button
                      type="submit"
                      size="lg"
                      className="h-12 w-full gap-2 text-sm tracking-wide"
                      aria-label="Submit contact form"
                      disabled={isSubmitting}
                    >
                      {isSubmitting ? "Submitting..." : "Submit"}
                      <Send className="size-4" strokeWidth={2} />
                    </Button>
                  </div>
                  {status ? (
                    <motion.p
                      className={
                        status.type === "success"
                          ? "text-sm text-emerald-300"
                          : "text-sm text-rose-300"
                      }
                      initial={reduce ? false : { opacity: 0, y: 6 }}
                      animate={reduce ? undefined : { opacity: 1, y: 0 }}
                    >
                      {status.message}
                    </motion.p>
                  ) : null}
                </form>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10%" }}
            transition={{
              duration: 0.55,
              delay: reduce ? 0 : 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <Card className="h-full">
              <CardContent className="flex h-full flex-col justify-between gap-7 p-7 sm:p-8">
                <div>
                  <h3 className="text-xl font-semibold text-zinc-100">Agency Office</h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                    Share your goals, timeline, and scope. We usually reply within
                    one business day.
                  </p>
                </div>

                <div className="space-y-4">
                  <InfoRow icon={MapPin} label="Location" value={site.officeAddress} />
                  <InfoRow
                    icon={Mail}
                    label="Email"
                    value={site.email}
                    href={`mailto:${site.email}`}
                  />
                  <InfoRow
                    icon={MessageCircle}
                    label="WhatsApp"
                    value={site.whatsappDisplay}
                    href={site.whatsappHref}
                  />
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-white/[0.02] px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    Office Hours
                  </p>
                  <p className="mt-2 text-sm text-zinc-300">{site.officeHours}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function InfoRow({
  icon: Icon,
  label,
  value,
  href,
}: {
  icon: typeof MapPin;
  label: string;
  value: string;
  href?: string;
}) {
  const content = (
    <div className="flex items-start gap-3">
      <div className="mt-0.5 inline-flex size-8 items-center justify-center rounded-lg bg-cyan-400/10 text-cyan-300 ring-1 ring-cyan-400/20">
        <Icon className="size-4" strokeWidth={1.9} />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-zinc-500">{label}</p>
        <p className="mt-1 text-sm text-zinc-200">{value}</p>
      </div>
    </div>
  );

  if (!href) return content;

  return (
    <a
      href={href}
      target={href.startsWith("http") ? "_blank" : undefined}
      rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      className="block rounded-lg transition hover:bg-white/[0.02]"
    >
      {content}
    </a>
  );
}

type FieldProps = {
  id: string;
  label: string;
  placeholder: string;
  type?: "text" | "email";
  isTextarea?: boolean;
  error?: string;
  registration: UseFormRegisterReturn;
};

function Field({
  id,
  label,
  placeholder,
  type = "text",
  isTextarea = false,
  error,
  registration,
}: FieldProps) {
  const className =
    "w-full rounded-xl border border-white/[0.12] bg-white/[0.02] px-4 py-3 text-sm text-zinc-100 placeholder:text-zinc-500 outline-none transition-[border-color,box-shadow,background-color] duration-300 focus:border-cyan-400/65 focus:bg-white/[0.04] focus:shadow-[0_0_0_3px_rgba(34,211,238,0.15)]";

  return (
    <label htmlFor={id} className="block">
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-zinc-500">
        {label}
      </span>
      {isTextarea ? (
        <textarea id={id} rows={6} className={className} placeholder={placeholder} {...registration} />
      ) : (
        <input id={id} type={type} className={className} placeholder={placeholder} {...registration} />
      )}
      {error ? <span className="mt-2 block text-xs text-rose-300">{error}</span> : null}
    </label>
  );
}
