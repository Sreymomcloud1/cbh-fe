import Link from "next/link";
import { ArrowRight, BadgeCheck } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-stone-900 px-4 py-28 lg:py-36">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#c84b0025_0%,_transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <h1 className="font-heading mb-6 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
          Connecting Cambodian<br />
          <span className="text-[var(--primary)]">Startups</span> with Real Opportunities
        </h1>
        <p className="mx-auto mb-10 max-w-2xl text-base text-stone-400 md:text-lg">
          The premier B2B directory for Cambodian startups and SMEs. Get discovered
          by investors, collaborators, and customers worldwide.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/businesses"
            className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-7 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
            Explore Startups <ArrowRight size={15} />
          </Link>
          <Link href="/dashboard/register"
            className="rounded-xl border border-stone-700 px-7 py-3 text-sm font-semibold text-stone-200 hover:bg-stone-800 transition-colors">
            Register Startup
          </Link>
          <Link href="/customer/register"
            className="rounded-xl border border-stone-700 px-7 py-3 text-sm font-semibold text-stone-200 hover:bg-stone-800 transition-colors">
            Investor / Customer
          </Link>
        </div>
        <div className="mt-12 flex flex-wrap items-center justify-center gap-8 text-sm text-stone-500">
          {[["200+", "Startups Listed"], ["100%", "Verified Profiles"], ["500+", "Real Connections"]].map(([n, l]) => (
            <div key={l} className="flex items-center gap-2">
              <BadgeCheck size={15} className="text-[var(--primary)]" />
              <span><strong className="text-stone-300">{n}</strong> {l}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
