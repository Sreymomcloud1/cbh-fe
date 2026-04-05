import Link from "next/link";

export default function CTASection() {
  return (
    <section className="bg-stone-900 px-4 py-20">
      <div className="mx-auto max-w-2xl text-center">
        <h2 className="font-heading mb-4 text-3xl font-bold text-white">
          Ready to join Cambodia's fastest-growing startup network?
        </h2>

        <p className="mb-8 text-stone-400">
          Whether you're a founder looking for investors, or an investor searching for your next opportunity — CBH is your platform.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/dashboard/register"
            className="rounded-xl bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
          >
            Register Your Startup
          </Link>

          <Link
            href="/contact"
            className="rounded-xl border border-stone-700 px-7 py-3 text-sm font-semibold text-stone-300 hover:bg-stone-800 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </section>
  );
}