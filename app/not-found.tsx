import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center px-6 py-20">
      <section className="vd-glass mx-auto w-full max-w-xl rounded-2xl p-8 text-center sm:p-12">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-cyan-400/90">
          404 Error
        </p>
        <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
          Page not found
        </h1>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-base">
          The page you are looking for does not exist or may have been moved.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex h-11 items-center rounded-full bg-gradient-to-r from-cyan-500 to-cyan-400 px-6 text-sm font-semibold text-zinc-950 shadow-[0_8px_28px_-6px_rgba(34,211,238,0.45)] ring-1 ring-white/10"
        >
          Back to Home
        </Link>
      </section>
    </main>
  );
}
