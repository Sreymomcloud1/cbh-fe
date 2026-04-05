"use client";
// components/startup/ConnectionModal.tsx
// UPDATED: Added Buy in Bulk purpose, quantity field, inbox redirect on success

import { useState } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { Send, CheckCircle2, Lock, ArrowLeft, Inbox, Handshake, DollarSign, ShoppingCart, Package } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/lib/auth-context";
import { connectionService } from "@/services/connectionService";

interface ConnectionModalProps {
  startupId:      string;
  startupName:    string;
  onClose:        () => void;
  defaultPurpose?: string;
  isBulkCapable?:  boolean; // NEW: controls whether Buy in Bulk button shows
}

// UPDATED: Four purposes including Buy in Bulk
const PURPOSES = [
  { id: "Collaborate",     label: "Collaborate",     Icon: Handshake,    desc: "Partnership or co-development" },
  { id: "Invest",          label: "Invest",           Icon: DollarSign,   desc: "Investment inquiry"            },
  { id: "Become Customer", label: "Become Customer",  Icon: ShoppingCart, desc: "Individual purchase/service"   },
  { id: "Buy in Bulk",     label: "Buy in Bulk",      Icon: Package,      desc: "Wholesale / large quantity"    },
] as const;

export function ConnectionModal({
  startupId, startupName, onClose, defaultPurpose = "", isBulkCapable = false,
}: ConnectionModalProps) {
  const { user, isLoggedIn } = useAuth();
  const pathname = usePathname();
  const router   = useRouter();

  const [form, setForm] = useState({
    fullName:    user?.name    ?? "",
    companyName: user?.company ?? "",
    role:        user?.title   ?? "",
    email:       user?.email   ?? "",
    phone:       user?.phone   ?? "",
    purpose:     defaultPurpose,
    budget:      "",
    quantity:    "", // NEW: for Buy in Bulk
    message:     "",
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError]     = useState("");

  function setField(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!form.purpose)                   { setError("Please select a purpose."); return; }
    if (!form.fullName.trim())           { setError("Full name is required."); return; }
    if (!form.email.trim())              { setError("Email is required."); return; }
    if (!form.message.trim())            { setError("Message is required."); return; }
    if (form.message.trim().length < 10) { setError("Message must be at least 10 characters."); return; }

    setLoading(true);
    setError("");
    const res = await connectionService.send({
      startupId,
      fullName:    form.fullName,
      companyName: form.companyName || undefined,
      role:        form.role        || undefined,
      email:       form.email,
      phone:       form.phone       || undefined,
      purpose:     form.purpose,
      budget:      form.purpose === "Invest" ? form.budget || undefined : undefined,
      // For bulk orders, prepend quantity to message
      message: form.purpose === "Buy in Bulk" && form.quantity
        ? `[Quantity: ${form.quantity}]\n\n${form.message}`
        : form.message,
    });
    setLoading(false);
    if (!res.success) { setError(res.message || "Failed to send request. Please try again."); return; }
    setSuccess(true);
  }

  const signInHref = `/dashboard?redirect=${encodeURIComponent(pathname)}&purpose=${encodeURIComponent(defaultPurpose)}`;
  const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] transition-colors";

  return (
    <Modal title={isLoggedIn ? `Connect with ${startupName}` : undefined} onClose={onClose}>

      {/* ── Guest gate ───────────────────────────────────────────── */}
      {!isLoggedIn ? (
        <div className="flex flex-col items-center gap-5 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Lock size={26} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-1">Sign in to connect</h3>
            <p className="text-sm text-[var(--muted-foreground)] max-w-xs">
              You need an account to send a <strong>{defaultPurpose || "connection"}</strong> request to{" "}
              <strong>{startupName}</strong>.
            </p>
          </div>
          <div className="flex flex-col w-full gap-2 max-w-xs">
            <Link href={signInHref} onClick={onClose}
              className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors text-center">
              Sign In
            </Link>
            <Link href="/customer/register" onClick={onClose}
              className="rounded-lg border border-[var(--border)] px-6 py-2.5 text-sm font-semibold hover:bg-[var(--muted)] transition-colors text-center">
              Create Free Account
            </Link>
          </div>
          <button onClick={onClose}
            className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            <ArrowLeft size={12} /> Back to profile
          </button>
        </div>

      ) : success ? (
        /* ── Success — redirect to inbox ───────────────────────── */
        <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <h3 className="font-heading text-lg font-semibold mb-1">Request Sent!</h3>
            <p className="text-sm text-[var(--muted-foreground)] mb-1">
              Your <strong>{form.purpose}</strong> request has been delivered to <strong>{startupName}</strong>.
            </p>
            <p className="text-xs text-[var(--muted-foreground)]">
              You'll hear back within 2–3 business days.
            </p>
          </div>
          {/* NEW: Primary action goes to inbox */}
          <button onClick={() => { onClose(); router.push("/inbox"); }}
            className="flex items-center gap-2 rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
            <Inbox size={15} /> View in Inbox
          </button>
          <button onClick={onClose}
            className="text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
            Stay on this page
          </button>
        </div>

      ) : (
        /* ── Connection form ─────────────────────────────────── */
        <form onSubmit={handleSubmit} className="flex flex-col gap-4 px-6 py-5">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Full Name *</label>
              <input value={form.fullName} onChange={(e) => setField("fullName", e.target.value)} className={inp} placeholder="Your name" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Company</label>
              <input value={form.companyName} onChange={(e) => setField("companyName", e.target.value)} className={inp} placeholder="Your company" />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-semibold">Email *</label>
              <input type="email" value={form.email} onChange={(e) => setField("email", e.target.value)} className={inp} placeholder="you@email.com" />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Phone</label>
              <input value={form.phone} onChange={(e) => setField("phone", e.target.value)} className={inp} placeholder="+855 12 345 678" />
            </div>
          </div>

          {/* UPDATED: Purpose selector with 4 options */}
          <div>
            <label className="mb-1.5 block text-xs font-semibold">Purpose *</label>
            <div className="grid grid-cols-2 gap-2">
              {PURPOSES
                .filter((p) => p.id !== "Buy in Bulk" || isBulkCapable)
                .map((p) => (
                  <button key={p.id} type="button" onClick={() => setField("purpose", p.id)}
                    className={`flex items-center gap-2 rounded-lg border-2 px-3 py-2.5 text-left transition-all ${
                      form.purpose === p.id
                        ? "border-[var(--primary)] bg-[var(--primary)]/5 text-[var(--primary)]"
                        : "border-[var(--border)] text-[var(--muted-foreground)] hover:border-[var(--primary)]/40"
                    }`}>
                    <p.Icon size={14} className="shrink-0" />
                    <div>
                      <p className="text-xs font-semibold leading-tight">{p.label}</p>
                      <p className="text-[10px] leading-tight opacity-70">{p.desc}</p>
                    </div>
                  </button>
                ))}
            </div>
          </div>

          {/* Conditional: Budget for Invest */}
          {form.purpose === "Invest" && (
            <div>
              <label className="mb-1 block text-xs font-semibold">Budget Range</label>
              <input value={form.budget} onChange={(e) => setField("budget", e.target.value)}
                className={inp} placeholder="e.g. $50,000 – $200,000" />
            </div>
          )}

          {/* NEW: Quantity for Buy in Bulk */}
          {form.purpose === "Buy in Bulk" && (
            <div>
              <label className="mb-1 block text-xs font-semibold">Quantity / Volume Required</label>
              <input value={form.quantity} onChange={(e) => setField("quantity", e.target.value)}
                className={inp} placeholder="e.g. 500 units / 200 kg per month" />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-semibold">Message *</label>
            <textarea value={form.message} onChange={(e) => setField("message", e.target.value)}
              rows={4} className={inp + " resize-none"}
              placeholder="Introduce yourself and describe what you're looking for…" />
            <p className="mt-1 text-[11px] text-[var(--muted-foreground)]">{form.message.length}/1000</p>
          </div>

          <ErrorAlert message={error} />

          <button type="submit" disabled={loading}
            className="flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60">
            {loading ? <Spinner size="sm" /> : <Send size={14} />}
            {loading ? "Sending…" : "Send Request"}
          </button>
        </form>
      )}
    </Modal>
  );
}
