import Link from "next/link";
import { Shield, BadgeCheck, Leaf, TrendingUp, CheckCircle2 } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { MEMBERSHIP_TIERS } from "@/data";

const STEPS = [
  {
    step: "01",
    icon: Shield,
    title: "Browse freely",
    desc: "Explore businesses, SMEs, startups, and companies without an account. Compare eco scores, verification, and bulk capacity.",
  },
  {
    step: "02",
    icon: BadgeCheck,
    title: "Sign in to act",
    desc: "Create an account when you buy, collaborate, or invest. Use the guided request flow with preview and email confirmation.",
  },
  {
    step: "03",
    icon: Leaf,
    title: "Trust & sustainability",
    desc: "Businesses earn eco badges and verification tiers. Featured listings reward honest eco claims and documentation.",
  },
  {
    step: "04",
    icon: TrendingUp,
    title: "Grow together",
    desc: "Upload proof of purchase for points, leave feedback, and unlock loyalty discounts. Investors find investment-ready startups.",
  },
];

export default function HowItWorksPage() {
  return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-4xl px-4 py-12 lg:px-8">
        <h1 className="font-heading mb-3 text-3xl font-bold md:text-4xl">How it works</h1>
        <p className="mb-10 text-[var(--muted-foreground)]">
          Cambodia Business Hub connects buyers, SMEs, startups, companies, and investors — with structured messaging,
          verification, and eco transparency.
        </p>
        <div className="mb-14 grid gap-5 sm:grid-cols-2">
          {STEPS.map((card) => (
            <div key={card.step} className="rounded-xl border border-[var(--border)] bg-white p-6">
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                  <card.icon size={18} />
                </div>
                <span className="font-heading text-xs font-bold text-[var(--muted-foreground)]">{card.step}</span>
              </div>
              <h2 className="font-heading mb-2 font-semibold">{card.title}</h2>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{card.desc}</p>
            </div>
          ))}
        </div>
        <h2 className="font-heading mb-4 text-xl font-bold">Membership tiers</h2>
        <div className="mb-10 grid gap-3 sm:grid-cols-2">
          {MEMBERSHIP_TIERS.map((tier) => (
            <div key={tier.tier} className="rounded-xl border border-[var(--border)] bg-white p-5">
              <div className="mb-2 text-xl">{tier.badge}</div>
              <h3 className="font-heading font-semibold">{tier.label}</h3>
              <p className="mt-1 text-xs text-[var(--muted-foreground)]">{tier.description}</p>
              <ul className="mt-3 space-y-1">
                {tier.unlockedFeatures.slice(0, 3).map((f) => (
                  <li key={f} className="flex items-start gap-2 text-xs text-[var(--foreground)]">
                    <CheckCircle2 size={12} className="mt-0.5 shrink-0 text-emerald-500" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/businesses"
            className="rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90"
          >
            Explore businesses
          </Link>
          <Link
            href="/dashboard/register"
            className="rounded-xl border border-[var(--border)] px-6 py-3 text-sm font-semibold hover:bg-[var(--muted)]"
          >
            List your business
          </Link>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
