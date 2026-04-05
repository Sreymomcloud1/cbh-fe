"use client";
import React, { useState, useEffect, Suspense } from "react";
import { useParams, useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  ArrowLeft, MapPin, Calendar, Users, Globe, BadgeCheck,
  Briefcase, Handshake, DollarSign, ShoppingCart,
} from "lucide-react";
import SiteHeader from "@/components/layout/SiteHeader";
import SiteFooter from "@/components/layout/SiteFooter";
import { ConnectionModal, GuidedRequestModal } from "@/components/startup";
import { api } from "@/lib/api";
import { avatarColor, cn } from "@/lib/utils";
import type { Startup } from "@/types";

export default function StartupProfilePage() {
  return (
    <Suspense fallback={
      <>
        <SiteHeader />
        <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
          <div className="animate-pulse">
            <div className="h-4 bg-stone-200 rounded w-32 mb-6" />
            <div className="rounded-xl border border-[var(--border)] bg-white p-8 mb-6 h-40" />
          </div>
        </main>
      </>
    }>
      <StartupProfileInner />
    </Suspense>
  );
}

function StartupProfileInner() {
  const params       = useParams();
  const searchParams = useSearchParams();

  const [startup, setStartup]         = useState<Startup | null>(null);
  const [loading, setLoading]         = useState(true);
  const [notFound, setNotFound]       = useState(false);
  const [modalPurpose, setModalPurpose] = useState<string | null>(null);
  const [guidedOpen, setGuidedOpen] = useState(false);

  const slugOrId = Array.isArray(params?.id) ? params.id[0] : params?.id;

  // After login: guided flow takes precedence over quick openModal
  useEffect(() => {
    if (searchParams.get("guided") === "1") {
      setGuidedOpen(true);
      return;
    }
    const openModal = searchParams.get("openModal");
    if (openModal) setModalPurpose(decodeURIComponent(openModal));
  }, [searchParams]);

  useEffect(() => {
    if (!slugOrId) return;
    api.get<Startup>(`/api/v1/startups/${slugOrId}`)
      .then(res => {
        if (res.success && res.data) setStartup(res.data);
        else setNotFound(true);
      })
      .catch(() => setNotFound(true))
      .finally(() => setLoading(false));
  }, [slugOrId]);

  if (loading) return (
    <>
      <SiteHeader />
      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <div className="animate-pulse">
          <div className="h-4 bg-stone-200 rounded w-32 mb-6" />
          <div className="rounded-xl border border-[var(--border)] bg-white p-8 mb-6">
            <div className="flex gap-4">
              <div className="h-16 w-16 rounded-2xl bg-stone-200" />
              <div className="flex-1">
                <div className="h-5 bg-stone-200 rounded w-1/3 mb-2" />
                <div className="h-3 bg-stone-100 rounded w-1/2 mb-3" />
                <div className="h-3 bg-stone-100 rounded w-2/3" />
              </div>
            </div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="rounded-xl border border-[var(--border)] bg-white p-6 lg:col-span-2 h-48" />
            <div className="rounded-xl border border-[var(--border)] bg-white p-6 h-48" />
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );

  if (notFound || !startup) return (
    <>
      <SiteHeader />
      <div className="flex flex-col items-center justify-center gap-4 py-32 px-4 text-center">
        <h1 className="font-heading text-2xl font-bold">Startup not found</h1>
        <p className="text-[var(--muted-foreground)]">
          This startup may have been removed or the link is incorrect.
        </p>
        <Link href="/businesses" className="rounded-lg bg-[var(--primary)] px-5 py-2.5 text-sm font-semibold text-white">
          ← Back to directory
        </Link>
      </div>
      <SiteFooter />
    </>
  );

  return (
    <>
      <SiteHeader />

      {modalPurpose !== null && (
        <ConnectionModal
          startupId={startup.id}
          startupName={startup.name}
          defaultPurpose={modalPurpose}
          onClose={() => setModalPurpose(null)}
          isBulkCapable={startup.bulkCapable === true}
        />
      )}
      {guidedOpen && (
        <GuidedRequestModal
          startupId={startup.id}
          startupName={startup.name}
          onClose={() => setGuidedOpen(false)}
        />
      )}

      <main className="mx-auto max-w-7xl px-4 py-8 lg:px-8">
        <Link
          href="/businesses"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors"
        >
          <ArrowLeft size={15} /> Back to directory
        </Link>

        {/* Header card */}
        <div className="mb-6 rounded-xl border border-[var(--border)] bg-white p-6 lg:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className={cn("flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-xl font-bold", avatarColor(startup.logo))}>
                {startup.logo}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h1 className="font-heading text-2xl font-bold">{startup.name}</h1>
                  {startup.verified && <BadgeCheck size={20} className="text-emerald-500" />}
                </div>
                <p className="text-[var(--muted-foreground)] mb-3">{startup.tagline}</p>
                <div className="flex flex-wrap gap-3 text-xs text-[var(--muted-foreground)]">
                  {startup.location  && <span className="flex items-center gap-1"><MapPin size={11} />{startup.location}</span>}
                  {startup.founded   && <span className="flex items-center gap-1"><Calendar size={11} />Founded {startup.founded}</span>}
                  {startup.employees && <span className="flex items-center gap-1"><Users size={11} />{startup.employees} employees</span>}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium">{startup.industry}</span>
              <span className="rounded-lg bg-[var(--muted)] px-3 py-1.5 text-xs font-medium">{startup.fundingStage}</span>
              {startup.verified && (
                <span className="rounded-lg bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700">✓ Verified</span>
              )}
              {startup.website && (
                <a
                  href={startup.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--muted)] transition-colors"
                >
                  <Globe size={12} /> Website
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main content */}
          <div className="flex flex-col gap-5 lg:col-span-2">
            <div className="rounded-xl border border-[var(--border)] bg-white p-6">
              <h2 className="font-heading mb-4 font-semibold">About</h2>
              <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">{startup.description}</p>
            </div>

            {startup.services && startup.services.length > 0 && (
              <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                <h2 className="font-heading mb-4 font-semibold">Services</h2>
                <div className="grid gap-2 sm:grid-cols-2">
                  {startup.services.map(svc => (
                    <div key={String(svc)} className="flex items-center gap-2.5 rounded-lg bg-[var(--muted)] px-3 py-2.5">
                      <Briefcase size={13} className="shrink-0 text-[var(--primary)]" />
                      <span className="text-sm">{typeof svc === "string" ? svc : svc.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {startup.team && startup.team.length > 0 && (
              <div className="rounded-xl border border-[var(--border)] bg-white p-6">
                <h2 className="font-heading mb-4 font-semibold">Team</h2>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {startup.team.map(member => (
                    <div key={member.name} className="flex items-center gap-3 rounded-lg border border-[var(--border)] p-3">
                      <div className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold", avatarColor(member.image))}>
                        {member.image}
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{member.name}</p>
                        <p className="text-xs text-[var(--muted-foreground)] truncate">{member.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="flex flex-col gap-5">
            {/* Connect card */}
            <div className="rounded-xl border border-[var(--border)] bg-white p-5">
              <h3 className="font-heading mb-1 font-semibold">Connect with {startup.name}</h3>
              <p className="mb-4 text-xs text-[var(--muted-foreground)]">
                Quick connect or use the guided form (buy / collaborate / invest) with preview and confirmation.
              </p>
              <button
                type="button"
                onClick={() => setGuidedOpen(true)}
                className="mb-3 w-full rounded-lg bg-[var(--primary)] px-4 py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
              >
                Guided request (recommended)
              </button>
              <div className="flex flex-col gap-2">
                {[
                  { label: "Collaborate",     icon: Handshake,   purpose: "Collaborate"     },
                  { label: "Invest",          icon: DollarSign,  purpose: "Invest"          },
                  { label: "Become Customer", icon: ShoppingCart, purpose: "Become Customer" },
                ].map(btn => (
                  <button
                    key={btn.purpose}
                    onClick={() => setModalPurpose(btn.purpose)}
                    className="flex items-center gap-2.5 rounded-lg border border-[var(--border)] px-4 py-3 text-sm font-medium text-left hover:border-[var(--primary)]/40 hover:bg-[var(--muted)] transition-all"
                  >
                    <btn.icon size={15} className="shrink-0 text-[var(--primary)]" />
                    {btn.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick info */}
            <div className="rounded-xl border border-[var(--border)] bg-white p-5">
              <h3 className="font-heading mb-4 font-semibold">Quick Info</h3>
              <dl className="flex flex-col gap-3">
                {[
                  ["Industry",      startup.industry],
                  ["Funding Stage", startup.fundingStage],
                  ["Location",      startup.location],
                  ["Founded",       startup.founded],
                  ["Team Size",     startup.employees],
                ].filter(([, v]) => v).map(([k, v]) => (
                  <div key={k} className="flex items-center justify-between border-b border-[var(--border)] pb-2.5 last:border-0 last:pb-0">
                    <dt className="text-xs text-[var(--muted-foreground)]">{k}</dt>
                    <dd className="text-xs font-medium text-right">{v}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
