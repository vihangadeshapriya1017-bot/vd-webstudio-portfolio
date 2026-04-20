"use client";

import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from "framer-motion";
import { useCallback, useRef } from "react";

const spring = { stiffness: 280, damping: 28, mass: 0.8 };

export function HeroInteractiveVisual() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const springOpts = reduce ? { stiffness: 500, damping: 50 } : spring;
  const rx = useSpring(0, springOpts);
  const ry = useSpring(0, springOpts);

  const glowX = useSpring(mx, { stiffness: 120, damping: 35 });
  const glowY = useSpring(my, { stiffness: 120, damping: 35 });
  const background = useMotionTemplate`radial-gradient(420px circle at ${glowX}px ${glowY}px, rgba(34,211,238,0.14), transparent 65%)`;

  const onMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      if (reduce || !ref.current) return;
      const r = ref.current.getBoundingClientRect();
      const px = e.clientX - r.left;
      const py = e.clientY - r.top;
      mx.set(px);
      my.set(py);
      const nx = (px / r.width - 0.5) * 2;
      const ny = (py / r.height - 0.5) * 2;
      ry.set(nx * 9);
      rx.set(-ny * 7);
    },
    [mx, my, rx, ry, reduce],
  );

  const onLeave = useCallback(() => {
    rx.set(0);
    ry.set(0);
  }, [rx, ry]);

  return (
    <div
      ref={ref}
      className="relative mx-auto aspect-square w-full max-w-[min(100%,420px)] sm:max-w-[min(100%,480px)] lg:mx-0 lg:max-w-none lg:aspect-auto lg:h-[min(72vh,520px)]"
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <motion.div
        className="absolute inset-0 rounded-[2rem] opacity-80"
        style={{ background }}
      />

      <motion.div
        className="relative flex h-full items-center justify-center [perspective:1200px]"
        style={
          reduce
            ? undefined
            : {
                rotateX: rx,
                rotateY: ry,
                transformStyle: "preserve-3d",
              }
        }
      >
        <div
          className="relative w-[88%] max-w-[400px] [transform-style:preserve-3d] lg:w-[92%] lg:max-w-[440px]"
          style={{ transform: "translateZ(40px)" }}
        >
          <motion.div
            className="absolute -left-4 top-10 z-0 hidden w-[72%] rounded-2xl border border-white/[0.07] bg-zinc-900/50 p-4 shadow-2xl backdrop-blur-md sm:block"
            style={{ transform: "translateZ(-30px) rotateY(8deg)" }}
            animate={
              reduce
                ? undefined
                : { y: [0, -6, 0], rotateZ: [0, 0.6, 0] }
            }
            transition={{
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="flex items-center gap-2 text-[10px] font-mono text-zinc-500">
              <span className="size-2 rounded-full bg-emerald-400/90" />
              <span className="size-2 rounded-full bg-amber-400/90" />
              <span className="size-2 rounded-full bg-red-400/80" />
              <span className="ml-2 tracking-wider">terminal — zsh</span>
            </div>
            <pre className="mt-3 overflow-hidden text-[11px] leading-relaxed text-zinc-300">
              <span className="text-cyan-400">➜</span> npm run build{"\n"}
              <span className="text-emerald-400/90">✓</span> Compiled in 842ms
              {"\n"}
              <span className="text-zinc-500">○</span> Static generation…{"\n"}
              <span className="text-cyan-300/80">λ</span> edge-ready routes
            </pre>
          </motion.div>

          <motion.div
            className="relative z-10 overflow-hidden rounded-2xl border border-white/[0.1] bg-gradient-to-br from-zinc-900/90 via-zinc-950 to-black shadow-[0_32px_64px_-20px_rgba(0,0,0,0.85)] ring-1 ring-white/[0.04]"
            style={{ transform: "translateZ(60px)" }}
            animate={
              reduce
                ? undefined
                : { y: [0, -10, 0] }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <div className="flex items-center justify-between border-b border-white/[0.06] bg-white/[0.03] px-4 py-2.5">
              <div className="flex gap-1.5">
                <span className="size-2 rounded-full bg-red-400/80" />
                <span className="size-2 rounded-full bg-amber-400/80" />
                <span className="size-2 rounded-full bg-emerald-400/80" />
              </div>
              <span className="text-[10px] font-medium uppercase tracking-[0.2em] text-zinc-500">
                app / page.tsx
              </span>
            </div>
            <div className="p-4 font-mono text-[11px] leading-6 sm:text-xs sm:leading-7">
              <p>
                <span className="text-violet-400">import</span>{" "}
                <span className="text-cyan-300">motion</span>{" "}
                <span className="text-violet-400">from</span>{" "}
                <span className="text-emerald-300/90">&quot;framer-motion&quot;</span>
                ;
              </p>
              <p className="mt-2 text-zinc-500">
                <span className="text-zinc-600">{"// Ship interfaces that feel"}</span>
              </p>
              <p className="text-zinc-500">
                <span className="text-zinc-600">{"// engineered, not decorated"}</span>
              </p>
              <p className="mt-3">
                <span className="text-violet-400">export default</span>{" "}
                <span className="text-amber-200/90">function</span>{" "}
                <span className="text-cyan-200">Studio</span>
                <span className="text-zinc-400">() {"{"}</span>
              </p>
              <p className="pl-3 text-zinc-300">
                <span className="text-violet-400">return</span>{" "}
                <span className="text-zinc-400">(</span>
              </p>
              <p className="pl-6 text-cyan-400/90">
                &lt;Experience precision=&quot;pixel&quot; /&gt;
              </p>
              <p className="pl-3 text-zinc-400">);</p>
              <p className="text-zinc-400">{"}"}</p>
            </div>
            <div className="pointer-events-none absolute -right-8 bottom-16 h-28 w-28 rounded-full bg-cyan-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -left-10 top-20 h-24 w-24 rounded-full bg-violet-500/15 blur-3xl" />
          </motion.div>

          <motion.div
            className="absolute -bottom-2 -right-2 z-20 rounded-xl border border-cyan-400/25 bg-cyan-400/10 px-3 py-2 text-[10px] font-semibold uppercase tracking-widest text-cyan-200 shadow-lg backdrop-blur-md sm:-bottom-3 sm:-right-4 sm:px-4 sm:text-[11px]"
            style={{ transform: "translateZ(90px)" }}
            animate={
              reduce
                ? undefined
                : { y: [0, 5, 0], x: [0, -3, 0] }
            }
            transition={{
              duration: 5.5,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            Next.js · Tailwind
          </motion.div>
        </div>
      </motion.div>

      <p className="sr-only">
        Interactive preview: move your pointer over the scene to tilt the 3D
        stack.
      </p>
    </div>
  );
}
