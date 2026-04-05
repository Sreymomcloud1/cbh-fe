"use client";
// app/page.tsx
// UPDATED: Full ecosystem homepage — Trust, Eco, Bulk B2B, Investment, Tiered Access

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight, BadgeCheck, Shield, Leaf, Package, TrendingUp,
  CheckCircle2, Star, Building2, Monitor, UtensilsCrossed,
  GraduationCap, Landmark, ShoppingBag, Heart, Sprout,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SiteHeader, SiteFooter } from "@/components/layout";
import { FeaturedStartups, PricingSection } from "@/components/home";
import { Avatar } from "@/components/ui/Avatar";
import { startupService } from "@/services/startupService";
import { TESTIMONIALS, CATEGORIES, MEMBERSHIP_TIERS } from "@/data";
import { cn, avatarColor } from "@/lib/utils";
import type { Startup } from "@/types";

const ICON_MAP: Record<string, LucideIcon> = {
  Monitor, UtensilsCrossed, GraduationCap, Landmark, ShoppingBag, Heart, Sprout, Building2,
};

// Updated to 4 steps reflecting the full ecosystem
const HOW_IT_WORKS = [
  { step: "01", icon: Shield,     title: "Register & Get Listed",   desc: "Create your business profile. SMEs, startups, and buyers all join the same trusted ecosystem." },
  { step: "02", icon: BadgeCheck, title: "Get Verified & Trusted",  desc: "Upload ID or Tax Patent. Admin approval unlocks higher tiers, more features, and greater visibility." },
  { step: "03", icon: Leaf,       title: "Declare Your Eco Score",  desc: "Select your sustainable practices. Earn an Eco badge that signals to buyers you care about the planet." },
  { step: "04", icon: TrendingUp, title: "Connect & Grow",          desc: "Investors find your investment profile. Buyers place bulk orders. Partners collaborate — all in one place." },
];

// 4 core pillars of the platform
const PILLARS = [
  { icon: Shield,     color: "bg-blue-50 text-blue-600",    title: "Trust-Based Verification",   desc: "Four-tier membership — from Basic Member to Investment Ready. Every business earns its badge through real documents and actions." },
  { icon: Leaf,       color: "bg-emerald-50 text-emerald-600", title: "Eco-Conscious Business",   desc: "Businesses declare sustainable practices and earn Eco badges. Buyers can filter for green, responsible suppliers." },
  { icon: Package,    color: "bg-orange-50 text-orange-600", title: "B2B Bulk Transactions",     desc: "Built for wholesale. Hotels, restaurants, and distributors place large-quantity orders directly with certified suppliers." },
  { icon: TrendingUp, color: "bg-amber-50 text-amber-600",  title: "Startup Investment Hub",     desc: "Startups enable investment profiles with funding goals. Investors browse verified, investment-ready opportunities across every industry." },
];

// Who the platform serves
const WHO_IT_SERVES = [
  { emoji: "🏢", title: "SMEs & Local Businesses", desc: "Showcase products, find buyers, get verified, earn eco badges." },
  { emoji: "🚀", title: "Startups",                desc: "Get discovered, attract investors, grow with real connections." },
  { emoji: "🛒", title: "Buyers & Distributors",   desc: "Hotels, restaurants, event organizers — source and order in bulk." },
  { emoji: "💰", title: "Investors",                desc: "Browse verified, investment-ready startups across all industries." },
];

export default function HomePage() {
  const [featured, setFeatured] = useState<Startup[]>([]);

  useEffect(() => {
    const params = new URLSearchParams({ limit: "3", verified: "true" });
    startupService.list(params).then((res) => {
      const items = Array.isArray(res.data) ? res.data : (res as any).data ?? [];
      setFeatured(items.slice(0, 3));
    }).catch(() => {});
  }, []);

  return (
    <>
      <SiteHeader />
      <main>

        {/* ── HERO ──────────────────────────────────────────────── */}
        <section className="relative overflow-hidden bg-stone-900 px-4 py-24 lg:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_#c84b0030_0%,_transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#2d6a4f20_0%,_transparent_60%)]" />
          <div className="relative mx-auto max-w-4xl text-center">
            {/* Ecosystem pill */}
            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-800/60 px-4 py-1.5 text-xs text-stone-400">
              <Leaf size={12} className="text-emerald-400" />
              Trust-based · Eco-conscious · B2B Ecosystem
            </div>
            <h1 className="font-heading mb-5 text-4xl font-bold leading-tight tracking-tight text-white md:text-5xl lg:text-6xl">
              Cambodia's<br />
              <span className="text-[var(--primary)]">Business</span> &{" "}
              <span className="text-emerald-400">Startup</span> Hub
            </h1>
            <p className="mx-auto mb-8 max-w-2xl text-base text-stone-400 md:text-lg">
              The B2B platform that connects Cambodian SMEs, startups, buyers, and investors —
              with verified trust, eco scoring, bulk transactions, and investment profiles.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              <Link href="/businesses"
                className="flex items-center gap-2 rounded-xl bg-[var(--primary)] px-6 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
                Explore Businesses <ArrowRight size={15} />
              </Link>
              <Link href="/dashboard/register"
                className="rounded-xl border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-200 hover:bg-stone-800 transition-colors">
                Register Your Business
              </Link>
              <Link href="/customer/register"
                className="rounded-xl border border-stone-700 px-6 py-3 text-sm font-semibold text-stone-200 hover:bg-stone-800 transition-colors">
                Buyer / Investor
              </Link>
            </div>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-6 text-sm text-stone-500">
              {[["200+", "Businesses Listed"], ["4", "Trust Tiers"], ["100%", "Verified Profiles"], ["500+", "Real Connections"]].map(([n, l]) => (
                <div key={l} className="flex items-center gap-2">
                  <BadgeCheck size={14} className="text-[var(--primary)]" />
                  <span><strong className="text-stone-300">{n}</strong> {l}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── WHO IT SERVES ─────────────────────────────────────── */}
        <section className="px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <h2 className="font-heading mb-2 text-2xl font-bold md:text-3xl">Built for Everyone in the Ecosystem</h2>
              <p className="text-[var(--muted-foreground)]">One platform. Four types of users. Real business connections.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {WHO_IT_SERVES.map((w) => (
                <div key={w.title} className="rounded-xl border border-[var(--border)] bg-white p-5 text-center">
                  <div className="mb-3 text-3xl">{w.emoji}</div>
                  <h3 className="font-heading mb-1.5 font-semibold text-sm">{w.title}</h3>
                  <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{w.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 4 PILLARS ─────────────────────────────────────────── */}
        <section className="bg-[var(--muted)] px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <h2 className="font-heading mb-2 text-2xl font-bold md:text-3xl">What Makes CBH Different</h2>
              <p className="text-[var(--muted-foreground)]">Not just a directory — a complete B2B ecosystem with built-in trust</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {PILLARS.map((p) => (
                <div key={p.title} className="rounded-xl border border-[var(--border)] bg-white p-6">
                  <div className={cn("mb-4 flex h-11 w-11 items-center justify-center rounded-xl", p.color)}>
                    <p.icon size={20} />
                  </div>
                  <h3 className="font-heading mb-2 font-semibold text-sm">{p.title}</h3>
                  <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{p.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── HOW IT WORKS ──────────────────────────────────────── */}
        <section className="px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-10 text-center">
              <h2 className="font-heading mb-2 text-2xl font-bold md:text-3xl">How It Works</h2>
              <p className="text-[var(--muted-foreground)]">Get set up and connected in four steps</p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {HOW_IT_WORKS.map((card) => (
                <div key={card.step} className="rounded-xl border border-[var(--border)] bg-white p-6">
                  <div className="mb-3 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--primary)]/10 text-[var(--primary)]">
                      <card.icon size={18} />
                    </div>
                    <span className="font-heading text-xs font-bold text-[var(--muted-foreground)]">{card.step}</span>
                  </div>
                  <h3 className="font-heading mb-2 font-semibold text-sm">{card.title}</h3>
                  <p className="text-xs text-[var(--muted-foreground)] leading-relaxed">{card.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── TIERED ACCESS ─────────────────────────────────────── */}
        <section className="bg-stone-900 px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-5xl">
            <div className="mb-10 text-center">
              <h2 className="font-heading mb-2 text-2xl font-bold text-white md:text-3xl">
                Verification Unlocks Opportunity
              </h2>
              <p className="text-stone-400">Four tiers of trust. Each level unlocks more features and visibility.</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {MEMBERSHIP_TIERS.map((tier) => (
                <div key={tier.tier} className="rounded-xl border border-stone-700 bg-stone-800 p-5">
                  <div className="mb-3 text-2xl">{tier.badge}</div>
                  <h3 className="font-heading mb-1 font-semibold text-white text-sm">{tier.label}</h3>
                  <p className="mb-4 text-xs text-stone-400 leading-relaxed">{tier.description}</p>
                  <ul className="flex flex-col gap-1.5">
                    {tier.unlockedFeatures.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[11px] text-stone-300">
                        <CheckCircle2 size={11} className="mt-0.5 shrink-0 text-emerald-400" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── FEATURED ──────────────────────────────────────────── */}
        <FeaturedStartups startups={featured} />

        {/* ── BROWSE BY INDUSTRY ────────────────────────────────── */}
        <section className="px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <h2 className="font-heading mb-2 text-2xl font-bold md:text-3xl">Browse by Industry</h2>
              <p className="text-[var(--muted-foreground)]">Find businesses and startups in your sector</p>
            </div>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
              {CATEGORIES.map((cat) => {
                const Icon = ICON_MAP[cat.icon] ?? Building2;
                return (
                  <Link key={cat.name} href={`/businesses?industry=${encodeURIComponent(cat.name)}`}
                    className="flex flex-col items-center gap-2 rounded-xl border border-[var(--border)] bg-white p-4 text-center hover:border-orange-200 hover:shadow-sm transition-all group">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--muted)] text-[var(--primary)] group-hover:bg-[var(--primary)]/10 transition-colors">
                      <Icon size={18} />
                    </div>
                    <p className="text-xs font-medium leading-tight">{cat.name}</p>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── TESTIMONIALS ──────────────────────────────────────── */}
        <section className="bg-[var(--muted)] px-4 py-16 lg:py-20">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 text-center">
              <h2 className="font-heading mb-2 text-2xl font-bold md:text-3xl">
                Trusted by Cambodian Business Leaders
              </h2>
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="rounded-xl border border-[var(--border)] bg-white p-6">
                  <div className="mb-3 flex items-center gap-0.5">
                    {[1,2,3,4,5].map((i) => <Star key={i} size={12} className="fill-amber-400 text-amber-400" />)}
                  </div>
                  <p className="mb-4 text-sm text-[var(--muted-foreground)] leading-relaxed italic">"{t.quote}"</p>
                  <div className="flex items-center gap-3">
                    <Avatar initials={t.avatar} size="md" />
                    <div>
                      <p className="text-sm font-semibold">{t.name}</p>
                      <p className="text-xs text-[var(--muted-foreground)]">{t.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <PricingSection />

        {/* ── CTA ────────────────────────────────────────────────── */}
        <section className="bg-[var(--primary)] px-4 py-20">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-heading mb-3 text-3xl font-bold text-white md:text-4xl">
              Ready to join Cambodia's business ecosystem?
            </h2>
            <p className="mb-8 text-orange-100 leading-relaxed">
              Whether you're a business seeking buyers, a startup seeking investors,
              or a buyer sourcing sustainable Cambodian products — CBH is your platform.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Link href="/dashboard/register"
                className="rounded-xl bg-white px-7 py-3 text-sm font-semibold text-[var(--primary)] hover:bg-orange-50 transition-colors">
                Register Your Business
              </Link>
              <Link href="/customer/register"
                className="rounded-xl border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                Join as Buyer / Investor
              </Link>
              <Link href="/businesses"
                className="rounded-xl border border-white/30 px-7 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors">
                Explore Directory
              </Link>
            </div>
          </div>
        </section>

      </main>
      <SiteFooter />
    </>
  );
}
