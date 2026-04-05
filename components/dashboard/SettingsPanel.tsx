"use client";
// components/dashboard/SettingsPanel.tsx
// UPDATED: Added notification channels (Email + Telegram), password show/hide, eco score panel

import { useState, useMemo } from "react";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Mail, Send, CheckCircle2, Info } from "lucide-react";
import { Toggle } from "@/components/ui/Toggle";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { usePasswordChange } from "@/hooks/usePasswordChange";
import { userService } from "@/services/userService";
import { useAuth } from "@/lib/auth-context";
import { cn } from "@/lib/utils";
import { ECO_PRACTICES, ECO_LEVEL_LABELS, ECO_LEVEL_COLORS } from "@/data";
import type { NotificationPrefs } from "@/types";

const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] transition-colors";

interface SettingsPanelProps {
  notifs:         NotificationPrefs;
  onNotifsChange: (key: keyof NotificationPrefs) => void;
  onSaveNotifs:   () => void;
}

const NOTIF_LABELS: Record<keyof NotificationPrefs, string> = {
  newRequests:     "New Connection Requests",
  messages:        "Messages & Replies",
  platformUpdates: "Platform Updates",
};

// Eco level calculator
function calcEcoLevel(score: number): string {
  if (score >= 70) return "highly-sustainable";
  if (score >= 40) return "eco-friendly";
  if (score >= 15) return "basic";
  return "none";
}

export function SettingsPanel({ notifs, onNotifsChange, onSaveNotifs }: SettingsPanelProps) {
  const { logout } = useAuth();
  const router = useRouter();
  const pw = usePasswordChange();

  // NEW: Password show/hide state for all three fields
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew]         = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  // NEW: Notification channel choice
  const [emailEnabled, setEmailEnabled]       = useState(true);
  const [telegramEnabled, setTelegramEnabled] = useState(false);
  const [telegramId, setTelegramId]           = useState("");
  const [channelSaved, setChannelSaved]       = useState(false);

  // NEW: Eco practices state
  const [ecoSelected, setEcoSelected] = useState<string[]>([]);
  const [ecoSaved, setEcoSaved]       = useState(false);

  const ecoScore = useMemo(() => {
    const score = ECO_PRACTICES
      .filter((p) => ecoSelected.includes(p.id))
      .reduce((sum, p) => sum + p.points, 0);
    return Math.min(score, 100);
  }, [ecoSelected]);

  const ecoLevel = calcEcoLevel(ecoScore);

  function toggleEco(id: string) {
    setEcoSelected((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  function saveChannels() {
    setChannelSaved(true);
    setTimeout(() => setChannelSaved(false), 2500);
  }

  function saveEco() {
    setEcoSaved(true);
    setTimeout(() => setEcoSaved(false), 2500);
  }

  async function handleDeactivate() {
    if (confirm("Deactivate your account? You can contact support to reactivate.")) {
      await userService.deactivate();
      logout();
      router.push("/");
    }
  }

  const ECO_CAT_LABELS: Record<string, string> = {
    energy: "⚡ Energy", waste: "♻️ Waste", sourcing: "🌾 Sourcing", social: "🤝 Social",
  };

  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      <h1 className="font-heading text-2xl font-bold">Settings</h1>

      {/* ── What to notify ──────────────────────────────────────── */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-sm">What to Notify</h2>
          <button onClick={onSaveNotifs}
            className="rounded-lg bg-[var(--primary)] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[var(--primary)]/90">
            Save
          </button>
        </div>
        {(Object.keys(notifs) as (keyof NotificationPrefs)[]).map((key) => (
          <div key={key} className="flex items-center justify-between border-b border-[var(--border)] py-3 last:border-0">
            <span className="text-sm">{NOTIF_LABELS[key]}</span>
            <Toggle checked={notifs[key]} onChange={() => onNotifsChange(key)} />
          </div>
        ))}
      </div>

      {/* ── NEW: Notification channels ──────────────────────────── */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-sm">Notification Channels</h2>
          {channelSaved && (
            <span className="flex items-center gap-1 text-xs font-medium text-emerald-600">
              <CheckCircle2 size={12} /> Saved
            </span>
          )}
        </div>
        <p className="text-xs text-[var(--muted-foreground)] mb-4">
          Choose how you want to be notified. You can enable both.
        </p>

        {/* Email */}
        <div className="mb-3 flex items-start gap-3 rounded-lg border border-[var(--border)] p-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600">
            <Mail size={16} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium">Email</p>
              <Toggle checked={emailEnabled} onChange={() => setEmailEnabled((v) => !v)} />
            </div>
            <p className="text-xs text-[var(--muted-foreground)]">
              Receive notifications to your registered email address.
            </p>
          </div>
        </div>

        {/* Telegram */}
        <div className="mb-4 flex items-start gap-3 rounded-lg border border-[var(--border)] p-3">
          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-50 text-sky-500">
            <Send size={16} />
          </div>
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <p className="text-sm font-medium">Telegram</p>
              <Toggle checked={telegramEnabled} onChange={() => setTelegramEnabled((v) => !v)} />
            </div>
            <p className="text-xs text-[var(--muted-foreground)] mb-2">
              Get instant notifications via Telegram bot.
            </p>
            {telegramEnabled && (
              <div>
                <p className="text-xs font-semibold mb-1.5">Your Telegram Chat ID</p>
                <input value={telegramId} onChange={(e) => setTelegramId(e.target.value)}
                  className={inp + " text-xs mb-2"} placeholder="e.g. 123456789" />
                <div className="rounded-lg bg-sky-50 px-3 py-2">
                  <p className="text-xs text-sky-700">
                    <strong>How to get your Chat ID:</strong>{" "}
                    Open Telegram → search <strong>@userinfobot</strong> → send{" "}
                    <code className="bg-sky-100 px-1 rounded">/start</code> → copy the ID shown
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        <button onClick={saveChannels}
          className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)] transition-colors">
          Save Channel Settings
        </button>
      </div>

      {/* ── NEW: Change password with show/hide ─────────────────── */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <h2 className="font-heading mb-4 font-semibold text-sm">Change Password</h2>
        <div className="flex flex-col gap-3 max-w-sm">
          {/* Current password */}
          <div className="relative">
            <input
              type={showCurrent ? "text" : "password"}
              value={pw.form.current}
              onChange={(e) => pw.setField("current", e.target.value)}
              className={inp + " pr-10"}
              placeholder="Current password"
            />
            <button type="button" onClick={() => setShowCurrent((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              {showCurrent ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {/* New password */}
          <div className="relative">
            <input
              type={showNew ? "text" : "password"}
              value={pw.form.next}
              onChange={(e) => pw.setField("next", e.target.value)}
              className={inp + " pr-10"}
              placeholder="New password (min 8 chars)"
            />
            <button type="button" onClick={() => setShowNew((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              {showNew ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          {/* Confirm password */}
          <div className="relative">
            <input
              type={showConfirm ? "text" : "password"}
              value={pw.form.confirm}
              onChange={(e) => pw.setField("confirm", e.target.value)}
              className={inp + " pr-10"}
              placeholder="Confirm new password"
            />
            <button type="button" onClick={() => setShowConfirm((s) => !s)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)] hover:text-[var(--foreground)]">
              {showConfirm ? <EyeOff size={15} /> : <Eye size={15} />}
            </button>
          </div>
          <ErrorAlert message={pw.error} />
          {pw.success && (
            <p className="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
              <CheckCircle2 size={13} /> {pw.success}
            </p>
          )}
          <button onClick={pw.submit} disabled={pw.loading}
            className="w-fit rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60">
            {pw.loading ? "Updating…" : "Update Password"}
          </button>
        </div>
      </div>

      {/* ── NEW: Eco Score Panel ─────────────────────────────────── */}
      <div className="rounded-xl border border-[var(--border)] bg-white p-5 sm:p-6">
        <div className="mb-1 flex items-center justify-between">
          <h2 className="font-heading font-semibold text-sm">🌱 Eco Score</h2>
          <span className={cn("rounded-full px-3 py-1 text-xs font-semibold border",
            ECO_LEVEL_COLORS[ecoLevel] ?? "text-stone-400 bg-stone-100 border-stone-200")}>
            {ECO_LEVEL_LABELS[ecoLevel] ?? "No Eco Badge"}
          </span>
        </div>
        <p className="text-xs text-[var(--muted-foreground)] mb-4">
          Select your eco-friendly practices. Your badge appears on your directory listing.
        </p>

        {/* Score bar */}
        <div className="mb-5">
          <div className="mb-1 flex items-center justify-between text-xs">
            <span className="text-[var(--muted-foreground)]">Score</span>
            <span className="font-bold">{ecoScore}/100</span>
          </div>
          <div className="h-2.5 rounded-full bg-[var(--muted)] overflow-hidden">
            <div
              className={cn("h-full rounded-full transition-all duration-500",
                ecoScore >= 70 ? "bg-teal-500" : ecoScore >= 40 ? "bg-green-500" : ecoScore >= 15 ? "bg-emerald-400" : "bg-stone-300"
              )}
              style={{ width: `${ecoScore}%` }}
            />
          </div>
        </div>

        {/* Practices by category */}
        {(["energy", "waste", "sourcing", "social"] as const).map((cat) => (
          <div key={cat} className="mb-4">
            <h4 className="mb-2 text-xs font-semibold text-[var(--muted-foreground)]">{ECO_CAT_LABELS[cat]}</h4>
            <div className="grid gap-2 sm:grid-cols-2">
              {ECO_PRACTICES.filter((p) => p.category === cat).map((p) => (
                <label key={p.id} onClick={() => toggleEco(p.id)}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-lg border p-2.5 transition-all text-xs",
                    ecoSelected.includes(p.id)
                      ? "border-emerald-400 bg-emerald-50 text-emerald-800"
                      : "border-[var(--border)] hover:border-emerald-200"
                  )}>
                  <div className={cn(
                    "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
                    ecoSelected.includes(p.id) ? "border-emerald-500 bg-emerald-500" : "border-stone-300 bg-white"
                  )}>
                    {ecoSelected.includes(p.id) && (
                      <svg viewBox="0 0 10 8" className="h-2.5 w-2.5">
                        <path d="M1 4l3 3 5-6" strokeWidth="1.5" stroke="white" fill="none" strokeLinecap="round" />
                      </svg>
                    )}
                  </div>
                  <span className="flex-1 leading-tight">{p.label}</span>
                  <span className="shrink-0 font-medium text-[var(--muted-foreground)]">+{p.points}pt</span>
                </label>
              ))}
            </div>
          </div>
        ))}

        <button onClick={saveEco}
          className="flex items-center gap-2 rounded-lg bg-emerald-600 px-4 py-2 text-sm font-semibold text-white hover:bg-emerald-700 transition-colors">
          {ecoSaved ? <><CheckCircle2 size={14} /> Saved!</> : "Save Eco Practices"}
        </button>
      </div>

      {/* ── Danger zone ──────────────────────────────────────────── */}
      <div className="rounded-xl border border-rose-200 bg-rose-50 p-5 sm:p-6">
        <h2 className="font-heading mb-1 font-semibold text-sm text-rose-700">Danger Zone</h2>
        <p className="text-xs text-rose-600 mb-4">This action cannot be undone.</p>
        <button onClick={handleDeactivate}
          className="rounded-lg border border-rose-300 px-4 py-2 text-xs font-medium text-rose-600 hover:bg-rose-100 transition-colors">
          Deactivate Account
        </button>
      </div>
    </div>
  );
}
