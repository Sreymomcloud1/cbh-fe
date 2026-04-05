"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  Lock,
  ShoppingCart,
  Handshake,
  DollarSign,
  Send,
} from "lucide-react";
import Link from "next/link";
import { Modal } from "@/components/ui/Modal";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { Spinner } from "@/components/ui/Spinner";
import { useAuth } from "@/lib/auth-context";
import { connectionService, type StructuredRequestMeta } from "@/services/connectionService";

type Kind = "buy" | "collaborate" | "invest";

interface GuidedRequestModalProps {
  startupId: string;
  startupName: string;
  onClose: () => void;
}

const KINDS: { id: Kind; label: string; Icon: typeof ShoppingCart; desc: string }[] = [
  { id: "buy", label: "Buy", Icon: ShoppingCart, desc: "Product, quantity, delivery" },
  { id: "collaborate", label: "Collaborate", Icon: Handshake, desc: "Partnership & meetings" },
  { id: "invest", label: "Invest", Icon: DollarSign, desc: "Investor profile & budget" },
];

const INVESTOR_TYPES = ["Angel", "VC / Fund", "Corporate", "Family office", "Other"];

export function GuidedRequestModal({ startupId, startupName, onClose }: GuidedRequestModalProps) {
  const { user, isLoggedIn } = useAuth();
  const router = useRouter();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [kind, setKind] = useState<Kind | "">("");
  const [form, setForm] = useState({
    fullName: user?.name ?? "",
    companyName: user?.company ?? "",
    email: user?.email ?? "",
    phone: user?.phone ?? "",
    product: "",
    quantity: "",
    preferredDate: "",
    deliveryLocation: "",
    eventName: "",
    organization: "",
    purposeDetail: "",
    sharedVision: "",
    meetingDate: "",
    investorType: "",
    interestAreas: "",
    budget: "",
    details: "",
  });
  const [emailOk, setEmailOk] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const pathname = typeof window !== "undefined" ? window.location.pathname : "";

  function setField(key: keyof typeof form, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
  }

  function buildStructured(): StructuredRequestMeta | undefined {
    if (!kind) return undefined;
    const base: StructuredRequestMeta = { requestKind: kind };
    if (kind === "buy") {
      return {
        ...base,
        product: form.product || undefined,
        quantity: form.quantity || undefined,
        preferredDate: form.preferredDate || undefined,
        deliveryLocation: form.deliveryLocation || undefined,
        eventName: form.eventName || undefined,
      };
    }
    if (kind === "collaborate") {
      return {
        ...base,
        organization: form.organization || undefined,
        collaborationPurpose: form.purposeDetail || undefined,
        sharedVision: form.sharedVision || undefined,
        meetingDate: form.meetingDate || undefined,
      };
    }
    return {
      ...base,
      investorType: form.investorType || undefined,
      interestAreas: form.interestAreas || undefined,
    };
  }

  function buildMessage(): string {
    if (!kind) return form.details;
    if (kind === "buy") {
      return [
        form.product && `Product / service: ${form.product}`,
        form.quantity && `Quantity: ${form.quantity}`,
        form.preferredDate && `Preferred date: ${form.preferredDate}`,
        form.deliveryLocation && `Location: ${form.deliveryLocation}`,
        form.eventName && `Event / context: ${form.eventName}`,
        form.details && `Notes: ${form.details}`,
      ]
        .filter(Boolean)
        .join("\n");
    }
    if (kind === "collaborate") {
      return [
        form.organization && `Organization: ${form.organization}`,
        form.purposeDetail && `Purpose: ${form.purposeDetail}`,
        form.sharedVision && `Shared vision: ${form.sharedVision}`,
        form.meetingDate && `Proposed meeting: ${form.meetingDate}`,
        form.details && `Details: ${form.details}`,
      ]
        .filter(Boolean)
        .join("\n");
    }
    return [
      form.investorType && `Investor type: ${form.investorType}`,
      form.interestAreas && `Interest: ${form.interestAreas}`,
      form.budget && `Budget: ${form.budget}`,
      form.details && `Details: ${form.details}`,
    ]
      .filter(Boolean)
      .join("\n");
  }

  function purposeLabel(): string {
    if (kind === "buy") return "Become Customer";
    if (kind === "collaborate") return "Collaborate";
    return "Invest";
  }

  function validateStep2(): string | null {
    if (!form.fullName.trim()) return "Full name is required.";
    if (!form.email.trim()) return "Email is required.";
    if (kind === "buy") {
      if (!form.product.trim()) return "Product or service is required.";
      if (!form.quantity.trim()) return "Quantity is required.";
    }
    if (kind === "collaborate") {
      if (!form.organization.trim()) return "Organization is required.";
      if (!form.purposeDetail.trim()) return "Purpose is required.";
      if (!form.sharedVision.trim()) return "Shared vision is required.";
    }
    if (kind === "invest") {
      if (!form.investorType) return "Investor type is required.";
      if (!form.interestAreas.trim()) return "Interest areas are required.";
    }
    const msg = buildMessage();
    if (msg.trim().length < 10) return "Please add enough detail in the fields (at least 10 characters total).";
    return null;
  }

  async function submit() {
    if (!emailOk) {
      setError("Please confirm your email is correct.");
      return;
    }
    const v = validateStep2();
    if (v) {
      setError(v);
      return;
    }
    setLoading(true);
    setError("");
    const res = await connectionService.send({
      startupId,
      fullName: form.fullName.trim(),
      companyName: form.companyName.trim() || undefined,
      email: form.email.trim(),
      phone: form.phone.trim() || undefined,
      purpose: purposeLabel(),
      budget: kind === "invest" ? form.budget || undefined : undefined,
      message: buildMessage(),
      structured: buildStructured(),
      emailConfirmed: true,
    });
    setLoading(false);
    if (!res.success) {
      setError(res.message || "Failed to send.");
      return;
    }
    setDone(true);
  }

  const inp =
    "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] transition-colors";

  if (!isLoggedIn) {
    const signInHref =
      pathname ? `/dashboard?redirect=${encodeURIComponent(pathname)}&guided=1` : "/dashboard?guided=1";
    return (
      <Modal title={undefined} onClose={onClose}>
        <div className="flex flex-col items-center gap-5 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-600">
            <Lock size={26} />
          </div>
          <div>
            <h3 className="font-heading mb-1 text-lg font-semibold">Sign in for a structured request</h3>
            <p className="max-w-xs text-sm text-[var(--muted-foreground)]">
              Buying, collaborating, and investing require an account. After sign-in you get a short guided form and
              preview.
            </p>
          </div>
          <div className="flex w-full max-w-xs flex-col gap-2">
            <Link
              href={signInHref}
              onClick={onClose}
              className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-center text-sm font-semibold text-white hover:bg-[var(--primary)]/90"
            >
              Sign in
            </Link>
            <Link
              href="/customer/register"
              onClick={onClose}
              className="rounded-lg border border-[var(--border)] px-6 py-2.5 text-center text-sm font-semibold hover:bg-[var(--muted)]"
            >
              Create buyer / investor account
            </Link>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="flex items-center gap-1.5 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
          >
            <ArrowLeft size={12} /> Back
          </button>
        </div>
      </Modal>
    );
  }

  if (done) {
    return (
      <Modal title={undefined} onClose={onClose}>
        <div className="flex flex-col items-center gap-4 px-6 py-12 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
            <CheckCircle2 size={28} />
          </div>
          <div>
            <h3 className="font-heading mb-1 text-lg font-semibold">Request submitted</h3>
            <p className="text-sm text-[var(--muted-foreground)]">
              Your structured {kind} request was sent to <strong>{startupName}</strong>.
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              onClose();
              router.push("/inbox");
            }}
            className="rounded-lg bg-[var(--primary)] px-6 py-2.5 text-sm font-semibold text-white"
          >
            View inbox
          </button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal title={`Guided request — ${startupName}`} onClose={onClose}>
      <div className="flex flex-col gap-4 px-6 py-5">
        <div className="flex gap-2 text-xs font-medium text-[var(--muted-foreground)]">
          <span className={step >= 1 ? "text-[var(--primary)]" : ""}>1. Type</span>
          <span>→</span>
          <span className={step >= 2 ? "text-[var(--primary)]" : ""}>2. Details</span>
          <span>→</span>
          <span className={step >= 3 ? "text-[var(--primary)]" : ""}>3. Preview</span>
        </div>

        {step === 1 && (
          <div className="flex flex-col gap-3">
            <p className="text-sm text-[var(--muted-foreground)]">What would you like to do?</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {KINDS.map(({ id, label, Icon, desc }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setKind(id);
                    setStep(2);
                  }}
                  className="flex flex-col items-start gap-1 rounded-xl border-2 border-[var(--border)] p-3 text-left transition-all hover:border-[var(--primary)]/50"
                >
                  <Icon size={16} className="text-[var(--primary)]" />
                  <span className="text-sm font-semibold">{label}</span>
                  <span className="text-[11px] text-[var(--muted-foreground)]">{desc}</span>
                </button>
              ))}
            </div>
          </div>
        )}

        {step === 2 && kind && (
          <form
            className="flex flex-col gap-3"
            onSubmit={(e) => {
              e.preventDefault();
              const v = validateStep2();
              if (v) {
                setError(v);
                return;
              }
              setStep(3);
            }}
          >
            <button
              type="button"
              onClick={() => {
                setStep(1);
                setError("");
              }}
              className="flex w-fit items-center gap-1 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <ArrowLeft size={12} /> Change type
            </button>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold">Full name *</label>
                <input
                  className={inp}
                  value={form.fullName}
                  onChange={(e) => setField("fullName", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Organization</label>
                <input
                  className={inp}
                  value={form.companyName}
                  onChange={(e) => setField("companyName", e.target.value)}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="mb-1 block text-xs font-semibold">Email *</label>
                <input
                  type="email"
                  className={inp}
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Phone</label>
                <input className={inp} value={form.phone} onChange={(e) => setField("phone", e.target.value)} />
              </div>
            </div>

            {kind === "buy" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Product / service *</label>
                  <input className={inp} value={form.product} onChange={(e) => setField("product", e.target.value)} />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Quantity *</label>
                    <input
                      className={inp}
                      value={form.quantity}
                      onChange={(e) => setField("quantity", e.target.value)}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-semibold">Preferred date</label>
                    <input
                      type="date"
                      className={inp}
                      value={form.preferredDate}
                      onChange={(e) => setField("preferredDate", e.target.value)}
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Delivery / venue location</label>
                  <input
                    className={inp}
                    value={form.deliveryLocation}
                    onChange={(e) => setField("deliveryLocation", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Event or project name</label>
                  <input className={inp} value={form.eventName} onChange={(e) => setField("eventName", e.target.value)} />
                </div>
              </>
            )}

            {kind === "collaborate" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Organization *</label>
                  <input
                    className={inp}
                    value={form.organization}
                    onChange={(e) => setField("organization", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Purpose *</label>
                  <input
                    className={inp}
                    value={form.purposeDetail}
                    onChange={(e) => setField("purposeDetail", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Shared vision *</label>
                  <textarea
                    className={inp + " resize-none"}
                    rows={3}
                    value={form.sharedVision}
                    onChange={(e) => setField("sharedVision", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Proposed meeting date</label>
                  <input
                    type="date"
                    className={inp}
                    value={form.meetingDate}
                    onChange={(e) => setField("meetingDate", e.target.value)}
                  />
                </div>
              </>
            )}

            {kind === "invest" && (
              <>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Investor type *</label>
                  <select
                    className={inp + " bg-white"}
                    value={form.investorType}
                    onChange={(e) => setField("investorType", e.target.value)}
                  >
                    <option value="">Select…</option>
                    {INVESTOR_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Interest / sector focus *</label>
                  <input
                    className={inp}
                    value={form.interestAreas}
                    onChange={(e) => setField("interestAreas", e.target.value)}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Budget range</label>
                  <input className={inp} value={form.budget} onChange={(e) => setField("budget", e.target.value)} />
                </div>
              </>
            )}

            <div>
              <label className="mb-1 block text-xs font-semibold">Additional details</label>
              <textarea
                className={inp + " resize-none"}
                rows={3}
                value={form.details}
                onChange={(e) => setField("details", e.target.value)}
                placeholder="Anything else the business should know…"
              />
            </div>

            <ErrorAlert message={error} />
            <button
              type="submit"
              className="rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90"
            >
              Preview request
            </button>
          </form>
        )}

        {step === 3 && kind && (
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={() => {
                setStep(2);
                setError("");
              }}
              className="flex w-fit items-center gap-1 text-xs text-[var(--muted-foreground)] hover:text-[var(--foreground)]"
            >
              <ArrowLeft size={12} /> Edit details
            </button>
            <div className="rounded-xl border border-[var(--border)] bg-[var(--muted)]/50 p-4 text-sm whitespace-pre-wrap">
              {buildMessage()}
            </div>
            <label className="flex cursor-pointer items-start gap-2 text-sm">
              <input
                type="checkbox"
                checked={emailOk}
                onChange={(e) => setEmailOk(e.target.checked)}
                className="mt-1 h-4 w-4 rounded border-[var(--border)]"
              />
              <span>I confirm this email is mine and valid.</span>
            </label>
            <ErrorAlert message={error} />
            <button
              type="button"
              disabled={loading}
              onClick={() => void submit()}
              className="flex items-center justify-center gap-2 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 disabled:opacity-60"
            >
              {loading ? <Spinner size="sm" /> : <Send size={14} />}
              {loading ? "Sending…" : "Send request"}
            </button>
          </div>
        )}
      </div>
    </Modal>
  );
}
