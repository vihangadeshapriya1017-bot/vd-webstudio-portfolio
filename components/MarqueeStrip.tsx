function Row({
  labels,
  direction,
}: {
  labels: readonly string[];
  direction: "left" | "right";
}) {
  const cells = labels.map((label, i) => (
    <span
      key={`a-${i}`}
      className="flex shrink-0 items-center gap-4 text-sm font-medium text-zinc-500 sm:text-base"
    >
      <span>{label}</span>
      <span className="text-cyan-400" aria-hidden>
        •
      </span>
    </span>
  ));

  const dup = labels.map((label, i) => (
    <span
      key={`b-${i}`}
      className="flex shrink-0 items-center gap-4 text-sm font-medium text-zinc-500 sm:text-base"
    >
      <span>{label}</span>
      <span className="text-cyan-400" aria-hidden>
        •
      </span>
    </span>
  ));

  return (
    <div className="border-y border-white/[0.06] bg-white/[0.02] py-4 backdrop-blur-sm">
      <div className="overflow-hidden">
        <div
          className={
            direction === "left"
              ? "vd-marquee-left flex w-max"
              : "vd-marquee-right flex w-max"
          }
        >
          {cells}
          {dup}
        </div>
      </div>
    </div>
  );
}

const rowNiches = [
  "Business Websites",
  "E-commerce",
  "Travel",
  "Educational",
  "Hotel Systems",
] as const;

const rowTech = [
  "Next.js",
  "Tailwind CSS",
  "Supabase",
  "React",
  "Node.js",
] as const;

export function MarqueeStrip() {
  return (
    <section aria-label="Focus areas and stack">
      <Row labels={rowNiches} direction="left" />
      <Row labels={rowTech} direction="right" />
    </section>
  );
}
