"use client";

import { useState } from "react";
import { TrendingUp, Package } from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { startupService } from "@/services/startupService";
import type { InvestmentProfile, BulkCapability } from "@/types";

const inp =
  "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] transition-colors";

interface InvestmentBulkPanelProps {
  startupId: string | null;
}

export function InvestmentBulkPanel({ startupId }: InvestmentBulkPanelProps) {
  const [invest, setInvest] = useState<InvestmentProfile>({
    enabled: false,
    fundingGoal: "",
    fundingUse: "",
    equityOffered: "",
    minInvestment: "",
    stage: "",
    highlights: [],
  });
  const [bulk, setBulk] = useState<BulkCapability>({
    enabled: false,
    minOrderQty: "",
    leadTimeDays: undefined,
    notes: "",
  });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const [err, setErr] = useState("");

  async function saveInvestment() {
    if (!startupId) return;
    setLoading(true);
    setErr("");
    setMsg("");
    const res = await startupService.updateInvestmentProfile(startupId, invest);
    setLoading(false);
    if (res.success) setMsg("Investment profile updated.");
    else setErr(res.message || "Could not save.");
  }

  async function saveBulk() {
    if (!startupId) return;
    setLoading(true);
    setErr("");
    setMsg("");
    const res = await startupService.updateBulkCapability(startupId, bulk);
    setLoading(false);
    if (res.success) setMsg("Bulk settings updated.");
    else setErr(res.message || "Could not save.");
  }

  if (!startupId) {
    return (
      <div className="rounded-xl border border-[var(--border)] bg-white p-6 text-sm text-[var(--muted-foreground)]">
        Load your business profile first to configure investment and bulk options.
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in">
      <div>
        <h2 className="font-heading mb-1 text-lg font-bold">Investment & bulk</h2>
        <p className="text-xs text-[var(--muted-foreground)]">
          Toggle <strong>Investment ready</strong> so investors can filter you. Enable bulk terms for B2B buyers.
        </p>
      </div>

      <ErrorAlert message={err} />
      {msg && <p className="text-xs font-medium text-emerald-600">{msg}</p>}

      <div className="rounded-xl border border-[var(--border)] bg-white p-6">
        <div className="mb-4 flex items-center gap-2">
          <TrendingUp size={18} className="text-amber-600" />
          <h3 className="font-heading font-semibold">Investment ready</h3>
        </div>
        <Toggle
          checked={invest.enabled}
          onChange={() => setInvest((i) => ({ ...i, enabled: !i.enabled }))}
          label="Show funding profile publicly"
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Funding stage</label>
            <input
              className={inp}
              value={invest.stage ?? ""}
              onChange={(e) => setInvest((i) => ({ ...i, stage: e.target.value }))}
              placeholder="e.g. Seed"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Funding goal</label>
            <input
              className={inp}
              value={invest.fundingGoal ?? ""}
              onChange={(e) => setInvest((i) => ({ ...i, fundingGoal: e.target.value }))}
              placeholder="e.g. $500K"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Min. investment</label>
            <input
              className={inp}
              value={invest.minInvestment ?? ""}
              onChange={(e) => setInvest((i) => ({ ...i, minInvestment: e.target.value }))}
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Equity offered (optional)</label>
            <input
              className={inp}
              value={invest.equityOffered ?? ""}
              onChange={(e) => setInvest((i) => ({ ...i, equityOffered: e.target.value }))}
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium">Use of funds</label>
            <textarea
              className={inp + " resize-none"}
              rows={2}
              value={invest.fundingUse ?? ""}
              onChange={(e) => setInvest((i) => ({ ...i, fundingUse: e.target.value }))}
            />
          </div>
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={() => void saveInvestment()}
          className="mt-4 rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 disabled:opacity-60"
        >
          Save investment profile
        </button>
      </div>

      <div className="rounded-xl border border-[var(--border)] bg-white p-6">
        <div className="mb-4 flex items-center gap-2">
          <Package size={18} className="text-orange-600" />
          <h3 className="font-heading font-semibold">Bulk / wholesale</h3>
        </div>
        <Toggle
          checked={bulk.enabled}
          onChange={() => setBulk((b) => ({ ...b, enabled: !b.enabled }))}
          label="We accept bulk orders"
        />
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-xs font-medium">Minimum order</label>
            <input
              className={inp}
              value={bulk.minOrderQty ?? ""}
              onChange={(e) => setBulk((b) => ({ ...b, minOrderQty: e.target.value }))}
              placeholder="e.g. 100 units"
            />
          </div>
          <div>
            <label className="mb-1 block text-xs font-medium">Lead time (days)</label>
            <input
              type="number"
              className={inp}
              value={bulk.leadTimeDays ?? ""}
              onChange={(e) =>
                setBulk((b) => ({ ...b, leadTimeDays: e.target.value ? Number(e.target.value) : undefined }))
              }
            />
          </div>
          <div className="sm:col-span-2">
            <label className="mb-1 block text-xs font-medium">Notes</label>
            <textarea
              className={inp + " resize-none"}
              rows={2}
              value={bulk.notes ?? ""}
              onChange={(e) => setBulk((b) => ({ ...b, notes: e.target.value }))}
            />
          </div>
        </div>
        <button
          type="button"
          disabled={loading}
          onClick={() => void saveBulk()}
          className="mt-4 rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-semibold hover:bg-[var(--muted)] disabled:opacity-60"
        >
          Save bulk settings
        </button>
      </div>
    </div>
  );
}
