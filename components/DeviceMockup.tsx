import Image from "next/image";
import type { ReactNode } from "react";
import { getShimmerDataUrl } from "@/lib/image";
import type { ShowcaseMockup } from "@/lib/showcase";

function ScreenContent({
  imageSrc,
  alt,
  aspectClass,
  priority = false,
}: {
  imageSrc: string;
  alt: string;
  aspectClass: string;
  priority?: boolean;
}) {
  return (
    <div
      className={`relative w-full overflow-hidden bg-zinc-950 ${aspectClass}`}
    >
      <Image
        src={imageSrc}
        alt={alt}
        fill
        className="object-cover object-top"
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        placeholder="blur"
        blurDataURL={getShimmerDataUrl()}
        priority={priority}
      />
    </div>
  );
}

function MacBookFrame({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative w-full select-none">
      <div
        className="relative rounded-[clamp(14px,2.4vw,20px)] border border-white/[0.12] bg-gradient-to-b from-zinc-600/80 via-zinc-800 to-zinc-900 p-[clamp(7px,1.1vw,11px)] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.85),0_0_0_1px_rgba(255,255,255,0.04)_inset]"
        style={{
          boxShadow:
            "0 32px 64px -16px rgba(0,0,0,0.85), inset 0 1px 0 rgba(255,255,255,0.12), inset 0 -1px 0 rgba(0,0,0,0.35)",
        }}
      >
        <div className="mb-[7px] flex justify-center">
          <div className="h-[5px] w-[min(18%,72px)] rounded-full bg-zinc-950/80 ring-1 ring-white/[0.06]" />
        </div>
        <div className="overflow-hidden rounded-[clamp(6px,1vw,10px)] ring-1 ring-black/60">
          {children}
        </div>
      </div>
      <div className="relative z-[1] mx-auto -mt-px flex flex-col items-center">
        <div className="h-[10px] w-[min(94%,420px)] rounded-b-[6px] bg-gradient-to-b from-zinc-700 via-zinc-800 to-zinc-900 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]" />
        <div className="h-[3px] w-[min(102%,460px)] rounded-[2px] bg-zinc-950 shadow-[0_8px_16px_rgba(0,0,0,0.5)]" />
      </div>
    </div>
  );
}

function MonitorFrame({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <div className="relative w-full select-none">
      <div className="rounded-[clamp(12px,2vw,16px)] border border-white/[0.1] bg-gradient-to-b from-zinc-600/70 via-zinc-800 to-zinc-900 p-[clamp(8px,1.2vw,12px)] shadow-[0_28px_56px_-12px_rgba(0,0,0,0.8)]">
        <div className="overflow-hidden rounded-[clamp(5px,0.8vw,8px)] ring-1 ring-black/55">
          {children}
        </div>
      </div>
      <div className="mx-auto mt-0 flex w-full flex-col items-center">
        <div className="h-[min(48px,8vw)] w-[min(22%,88px)] bg-gradient-to-b from-zinc-700 to-zinc-800 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]" />
        <div className="-mt-px h-[10px] w-[min(48%,220px)] rounded-sm border border-white/[0.06] bg-gradient-to-b from-zinc-800 to-zinc-900 shadow-[0_12px_24px_-8px_rgba(0,0,0,0.6)]" />
      </div>
    </div>
  );
}

export function DeviceMockup({
  type,
  imageSrc,
  imageAlt,
  priority = false,
}: {
  type: ShowcaseMockup;
  imageSrc: string;
  imageAlt: string;
  priority?: boolean;
}) {
  if (type === "macbook") {
    return (
      <MacBookFrame>
        <ScreenContent
          imageSrc={imageSrc}
          alt={imageAlt}
          aspectClass="aspect-[16/10]"
          priority={priority}
        />
      </MacBookFrame>
    );
  }

  return (
    <MonitorFrame>
      <ScreenContent
        imageSrc={imageSrc}
        alt={imageAlt}
        aspectClass="aspect-video"
        priority={priority}
      />
    </MonitorFrame>
  );
}
