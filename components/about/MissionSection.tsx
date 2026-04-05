import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function MissionSection() {
  return (
    <section className="px-4 py-20 lg:py-24">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
          {/* Text */}
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
              Our Mission
            </p>
            <h2 className="font-heading mb-5 text-3xl font-bold">
              Cambodia's startup ecosystem deserves a world-class platform
            </h2>
            <p className="mb-4 text-[var(--muted-foreground)] leading-relaxed">
              We founded CBH in 2023 after watching talented Cambodian founders struggle to connect with the right
              partners — not because they lacked ambition or ideas, but because the infrastructure didn't exist. Investors
              couldn't find verified, trustworthy profiles. Founders had no credible place to showcase their work.
            </p>
            <p className="mb-6 text-[var(--muted-foreground)] leading-relaxed">
              CBH changes that. By combining rigorous verification, a clean discovery experience, and a direct
              messaging system, we ensure that every connection made on the platform is meaningful — and every startup
              listed has been vetted by our team.
            </p>
            <Link
              href="/businesses"
              className="inline-flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
            >
              Explore Our Startups <ArrowRight size={15} />
            </Link>
          </div>

          {/* Visual cards */}
          <div className="grid grid-cols-2 gap-4">
            {[
              { label: "Year Founded", value: "2023", sub: "Phnom Penh, Cambodia" },
              { label: "Verification Rate", value: "100%", sub: "Every profile reviewed" },
              { label: "Avg. Time to First Connection", value: "< 7 days", sub: "For verified startups" },
              { label: "Industries Covered", value: "8+", sub: "And growing monthly" },
            ].map((card) => (
              <div key={card.label} className="rounded-xl border border-[var(--border)] bg-white p-5">
                <p className="font-heading text-2xl font-bold text-[var(--primary)] mb-1">{card.value}</p>
                <p className="text-xs font-semibold mb-0.5">{card.label}</p>
                <p className="text-[11px] text-[var(--muted-foreground)]">{card.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}