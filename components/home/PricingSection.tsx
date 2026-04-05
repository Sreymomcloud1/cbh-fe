import Link from "next/link";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { PRICING_PLANS } from "@/data";

export function PricingSection() {
  return (
    <section id="pricing" className="px-4 py-20 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <div className="mb-10 text-center">
          <h2 className="font-heading mb-3 text-2xl font-bold md:text-3xl">Simple, Transparent Pricing</h2>
          <p className="text-[var(--muted-foreground)]">Start free. Upgrade when you're ready to grow.</p>
        </div>
        <div className="grid gap-5 sm:grid-cols-2">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.name}
              className={cn(
                "relative rounded-xl border p-8",
                plan.popular ? "border-[var(--primary)] bg-stone-900 text-white" : "border-[var(--border)] bg-white"
              )}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-[var(--primary)] px-3 py-0.5 text-xs font-bold text-white">
                  Most Popular
                </span>
              )}
              <h3 className="font-heading mb-1 text-lg font-bold">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-3xl font-bold">${plan.price}</span>
                <span className={cn("text-sm", plan.popular ? "text-stone-400" : "text-[var(--muted-foreground)]")}>
                  /{plan.period}
                </span>
              </div>
              <ul className="mb-7 flex flex-col gap-3">
                {plan.features.map((f) => (
                  <li key={f} className="flex items-start gap-2.5 text-sm">
                    <Check size={14} className={cn("mt-0.5 shrink-0", plan.popular ? "text-[var(--primary)]" : "text-[var(--secondary)]")} />
                    <span className={plan.popular ? "text-stone-300" : "text-[var(--muted-foreground)]"}>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/dashboard/register"
                className={cn(
                  "block rounded-lg py-2.5 text-center text-sm font-semibold transition-colors",
                  plan.popular
                    ? "bg-[var(--primary)] text-white hover:bg-[var(--primary)]/90"
                    : "border border-[var(--border)] hover:bg-[var(--muted)]"
                )}
              >
                Get Started Free
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
