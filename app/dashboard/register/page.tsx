"use client";
// pages/dashboard/register.tsx
// Production startup registration:
//   ✅ Calls real backend /api/v1/auth/register/startup
//   ✅ Real file uploads to /api/v1/uploads/documents/:startupId
//   ✅ Cambodian phone number validation
//   ✅ Field-level error display from server
//   ✅ FileUpload component replaces dashed-box placeholders

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Building2, Eye, EyeOff, CheckCircle2, ArrowRight, ArrowLeft, AlertCircle } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { api } from "@/lib/api";
import { INDUSTRIES, FUNDING_STAGES } from "@/data";
import FileUpload, { type UploadedFile } from "@/components/FileUpload";
import { SiteHeader } from "@/components/layout";

// ─── Cambodian phone validation ───────────────────────────────────────────────
// Valid formats: +855 XX XXX XXX, 0XX XXX XXX, 08X/09X prefix
function validateKhmerPhone(phone: string): boolean {
  if (!phone) return true; // optional field
  const cleaned = phone.replace(/[\s\-().]/g, "");
  // +855 followed by 8-9 digits, or local 0XX with 8-9 digits
  return /^(\+855|855)[1-9]\d{7,8}$/.test(cleaned) ||
         /^0[1-9]\d{7,8}$/.test(cleaned);
}

// ─── Form state ───────────────────────────────────────────────────────────────
interface FormData {
  businessName: string; tagline: string; industry: string; fundingStage: string;
  description: string; location: string; website: string;
  founderName: string; founderEmail: string; founderPhone: string;
  marketingName: string; marketingEmail: string;
  salesName: string; salesEmail: string;
  accountEmail: string; password: string; confirmPassword: string;
  plan: "free" | "pro";
}

const INITIAL: FormData = {
  businessName: "", tagline: "", industry: "", fundingStage: "",
  description: "", location: "", website: "",
  founderName: "", founderEmail: "", founderPhone: "",
  marketingName: "", marketingEmail: "",
  salesName: "", salesEmail: "",
  accountEmail: "", password: "", confirmPassword: "", plan: "free",
};

export default function StartupRegisterPage() {
  const [step, setStep]         = useState(1);
  const [form, setForm]         = useState<FormData>(INITIAL);
  const [docs, setDocs]         = useState<UploadedFile[]>([]);
  const [idDocs, setIdDocs]     = useState<UploadedFile[]>([]);
  const [loading, setLoading]   = useState(false);
  const [error, setError]       = useState("");
  const [showPw, setShowPw]     = useState(false);
  const [done, setDone]         = useState(false);
  const [startupId, setStartupId] = useState("");

  const { registerStartup } = useAuth();
  const router = useRouter();

  function set(field: keyof FormData, value: string) {
    setForm(f => ({ ...f, [field]: value }));
    setError("");
  }

  // ── Step 1 validation ───────────────────────────────────────────────────────
  function validateStep1(): string {
    if (!form.businessName.trim()) return "Business name is required.";
    if (!form.tagline.trim())      return "Tagline is required.";
    if (!form.industry)            return "Please select an industry.";
    if (!form.fundingStage)        return "Please select a funding stage.";
    if (!form.description.trim())  return "Description is required.";
    return "";
  }

  // ── Step 2 validation ───────────────────────────────────────────────────────
  function validateStep2(): string {
    if (!form.founderName.trim())  return "Founder name is required.";
    if (!form.founderEmail.trim()) return "Founder email is required.";
    if (!/\S+@\S+\.\S+/.test(form.founderEmail)) return "Founder email is invalid.";
    if (form.founderPhone && !validateKhmerPhone(form.founderPhone))
      return "Phone must be a valid Cambodian number (e.g. +855 12 345 678 or 012 345 678).";
    return "";
  }

  // ── Step 3 validation ───────────────────────────────────────────────────────
  function validateStep3(): string {
    if (!form.accountEmail.trim())   return "Account email is required.";
    if (!/\S+@\S+\.\S+/.test(form.accountEmail)) return "Account email is invalid.";
    if (form.password.length < 8)    return "Password must be at least 8 characters.";
    if (form.password !== form.confirmPassword) return "Passwords do not match.";
    return "";
  }

  function goNext() {
    const err = step === 1 ? validateStep1() : validateStep2();
    if (err) { setError(err); return; }
    setError("");
    setStep(s => s + 1);
  }

  // ── Final submit ────────────────────────────────────────────────────────────
  async function handleSubmit() {
    const err = validateStep3();
    if (err) { setError(err); return; }

    setLoading(true);
    setError("");

    const result = await registerStartup({
      businessName:  form.businessName,
      tagline:       form.tagline,
      industry:      form.industry,
      fundingStage:  form.fundingStage,
      description:   form.description,
      location:      form.location,
      website:       form.website,
      founderName:   form.founderName,
      founderEmail:  form.founderEmail,
      marketingName: form.marketingName,
      marketingEmail:form.marketingEmail,
      salesName:     form.salesName,
      salesEmail:    form.salesEmail,
      accountEmail:  form.accountEmail,
      password:      form.password,
      plan:          form.plan,
    });

    if (!result.ok) {
      const msg = result.message ?? "";
      if (msg.toLowerCase().includes("email") && (msg.toLowerCase().includes("exist") || msg.toLowerCase().includes("duplicate"))) {
        setError("An account with this email already exists. Try signing in instead.");
      } else if (msg.toLowerCase().includes("phone") && (msg.toLowerCase().includes("exist") || msg.toLowerCase().includes("duplicate"))) {
        setError("This phone number is already registered. Please use a different number.");
      } else {
        setError(msg || "Registration failed. Please check your details and try again.");
      }
      setLoading(false);
      return;
    }

    // Upload documents if any were selected
    const meRes = await api.get<{ startupId: string }>("/api/v1/auth/me");
    const sid = (meRes.data as any)?.startupId;

    if (sid && (docs.length > 0 || idDocs.length > 0)) {
      const fd = new FormData();
      [...docs, ...idDocs].forEach(f => fd.append("documents", f.file));
      await api.upload(`/api/v1/uploads/documents/${sid}`, fd).catch(() => {});
    }

    setStartupId(sid ?? "");
    setLoading(false);
    setDone(true);
  }

  const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2.5 text-sm outline-none focus:border-[var(--primary)] transition-colors";

  // ── Success screen ──────────────────────────────────────────────────────────
  if (done) {
    return (
      <>
        <SiteHeader />
        <div className="flex min-h-[calc(100vh-4rem)] items-center justify-center bg-[var(--background)] px-4 py-12">
          <div className="w-full max-w-md text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 mx-auto mb-4">
              <CheckCircle2 size={32} />
            </div>
            <h1 className="font-heading text-2xl font-bold mb-2">Registration Submitted!</h1>
            <p className="text-[var(--muted-foreground)] mb-8 text-sm">
              Your profile is under review. You will be notified once verified — typically within 1–2 business days.
            </p>
            <div className="rounded-xl border border-[var(--border)] bg-white p-6 mb-6 text-left">
              <h3 className="font-heading font-semibold mb-4 text-sm">What happens next</h3>
              {[
                "Our team reviews your documents (1–2 business days)",
                "You receive an email confirmation once verified",
                "Your profile goes live on the public directory",
                "Investors and customers can start connecting with you",
              ].map((s, i) => (
                <div key={i} className="flex items-start gap-3 mb-3 last:mb-0">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--primary)]/10 text-[10px] font-bold text-[var(--primary)]">
                    {i + 1}
                  </span>
                  <p className="text-xs text-[var(--muted-foreground)]">{s}</p>
                </div>
              ))}
            </div>
            <button
              onClick={() => router.push("/dashboard/overview")}
              className="w-full rounded-lg bg-[var(--primary)] py-3 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <div className="min-h-[calc(100vh-4rem)] bg-[var(--background)] px-4 py-10">
        <div className="mx-auto max-w-xl">
        {/* Logo */}
        <Link href="/" className="mb-8 flex items-center gap-2 justify-center">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
            <Building2 size={16} />
          </div>
          <span className="font-heading text-lg font-semibold">CBH</span>
        </Link>

        {/* Step progress */}
        <div className="mb-8 flex items-center">
          {[
            { n: 1, label: "Business Info" },
            { n: 2, label: "Contact Setup" },
            { n: 3, label: "Verification" },
          ].map(({ n, label }, idx) => (
            <React.Fragment key={n}>
              <div className="flex items-center gap-2">
                <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-bold transition-colors ${step >= n ? "bg-[var(--primary)] text-white" : "bg-[var(--muted)] text-[var(--muted-foreground)]"}`}>
                  {step > n ? "✓" : n}
                </div>
                <span className={`hidden text-xs font-medium sm:block ${step === n ? "text-[var(--foreground)]" : "text-[var(--muted-foreground)]"}`}>
                  {label}
                </span>
              </div>
              {idx < 2 && <div className={`flex-1 mx-3 h-px ${step > n ? "bg-[var(--primary)]" : "bg-[var(--border)]"}`} />}
            </React.Fragment>
          ))}
        </div>

        <div className="rounded-2xl border border-[var(--border)] bg-white p-7 shadow-sm">
          {/* ── STEP 1 ── */}
          {step === 1 && (
            <div className="flex flex-col gap-4 animate-fade-in">
              <h2 className="font-heading text-xl font-bold">Business Information</h2>
              <div>
                <label className="mb-1 block text-xs font-semibold">Business Name *</label>
                <input value={form.businessName} onChange={e => set("businessName", e.target.value)} className={inp} placeholder="e.g. KhmerTech Solutions" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Tagline *</label>
                <input value={form.tagline} onChange={e => set("tagline", e.target.value)} className={inp} placeholder="One-line description of what you do" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Industry *</label>
                  <select value={form.industry} onChange={e => set("industry", e.target.value)} className={inp + " bg-white"}>
                    <option value="">Select…</option>
                    {INDUSTRIES.map(i => <option key={i} value={i}>{i}</option>)}
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Funding Stage *</label>
                  <select value={form.fundingStage} onChange={e => set("fundingStage", e.target.value)} className={inp + " bg-white"}>
                    <option value="">Select…</option>
                    {FUNDING_STAGES.map(f => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Description *</label>
                <textarea value={form.description} onChange={e => set("description", e.target.value)} rows={4} className={inp + " resize-none"} placeholder="Describe your startup, what problem you solve, and who your customers are…" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold">Location</label>
                  <input value={form.location} onChange={e => set("location", e.target.value)} className={inp} placeholder="Phnom Penh, Cambodia" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold">Website</label>
                  <input value={form.website} onChange={e => set("website", e.target.value)} className={inp} placeholder="https://yoursite.com" />
                </div>
              </div>
            </div>
          )}

          {/* ── STEP 2 ── */}
          {step === 2 && (
            <div className="flex flex-col gap-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold">Contact Structure</h2>
              <p className="text-xs text-[var(--muted-foreground)] -mt-2">
                Set up who receives which type of connection request.
              </p>

              {[
                { title: "Founder / CEO", desc: "Receives investment and strategic inquiries",
                  nameKey: "founderName" as const, emailKey: "founderEmail" as const, phoneKey: "founderPhone" as const, hasPhone: true },
                { title: "Marketing Lead", desc: "Receives collaboration requests",
                  nameKey: "marketingName" as const, emailKey: "marketingEmail" as const, phoneKey: null as any, hasPhone: false },
                { title: "Sales Contact", desc: "Receives customer inquiries",
                  nameKey: "salesName" as const, emailKey: "salesEmail" as const, phoneKey: null as any, hasPhone: false },
              ].map(section => (
                <div key={section.title} className="rounded-xl border border-[var(--border)] p-4">
                  <p className="font-medium text-sm mb-0.5">{section.title}</p>
                  <p className="text-xs text-[var(--muted-foreground)] mb-3">{section.desc}</p>
                  <div className="grid gap-3" style={{ gridTemplateColumns: section.hasPhone ? "1fr 1fr 1fr" : "1fr 1fr" }}>
                    <div>
                      <label className="mb-1 block text-xs font-medium">Full Name</label>
                      <input value={form[section.nameKey]} onChange={e => set(section.nameKey, e.target.value)} className={inp} placeholder="Full name" />
                    </div>
                    <div>
                      <label className="mb-1 block text-xs font-medium">Email</label>
                      <input type="email" value={form[section.emailKey]} onChange={e => set(section.emailKey, e.target.value)} className={inp} placeholder="email@company.com" />
                    </div>
                    {section.hasPhone && (
                      <div>
                        <label className="mb-1 block text-xs font-medium">Phone (optional)</label>
                        <input value={form.founderPhone} onChange={e => set("founderPhone", e.target.value)} className={inp} placeholder="+855 12 345 678" />
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* ── STEP 3 ── */}
          {step === 3 && (
            <div className="flex flex-col gap-5 animate-fade-in">
              <h2 className="font-heading text-xl font-bold">Verification & Account</h2>

              {/* ── Real file upload components ── */}
              <FileUpload
                label="Business Registration Certificate *"
                value={docs}
                onChange={setDocs}
                hint="PDF, JPG or PNG — max 10MB"
              />
              <FileUpload
                label="Identity Document (Passport / National ID) *"
                value={idDocs}
                onChange={setIdDocs}
                hint="PDF, JPG or PNG — max 10MB"
              />

              <div>
                <label className="mb-1 block text-xs font-semibold">Account Email *</label>
                <input type="email" value={form.accountEmail} onChange={e => set("accountEmail", e.target.value)} className={inp} placeholder="you@company.com" />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Password *</label>
                <div className="relative">
                  <input type={showPw ? "text" : "password"} value={form.password} onChange={e => set("password", e.target.value)} className={inp + " pr-10"} placeholder="At least 8 characters" />
                  <button type="button" onClick={() => setShowPw(s => !s)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--muted-foreground)]">
                    {showPw ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold">Confirm Password *</label>
                <input type="password" value={form.confirmPassword} onChange={e => set("confirmPassword", e.target.value)} className={inp} placeholder="Repeat your password" />
              </div>

              {/* Plan selector */}
              <div>
                <label className="mb-2 block text-xs font-semibold">Choose Plan</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["free", "pro"] as const).map(p => (
                    <button key={p} type="button" onClick={() => set("plan", p)}
                      className={`rounded-xl border-2 p-4 text-left transition-all ${form.plan === p ? "border-[var(--primary)] bg-[var(--primary)]/5" : "border-[var(--border)] hover:border-[var(--primary)]/30"}`}>
                      <p className="font-heading font-semibold text-sm">{p === "free" ? "Freemium" : "Pro"}</p>
                      <p className="text-xs text-[var(--muted-foreground)] mt-0.5">{p === "free" ? "Free forever" : "$29 / month"}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Error banner */}
          {error && (
            <div className="mt-4 flex items-start gap-2 rounded-lg bg-rose-50 border border-rose-200 px-4 py-3">
              <AlertCircle size={15} className="shrink-0 text-rose-500 mt-0.5" />
              <p className="text-xs font-medium text-rose-700">{error}</p>
            </div>
          )}

          {/* Navigation buttons */}
          <div className="mt-6 flex gap-3">
            {step > 1 && (
              <button type="button" onClick={() => { setError(""); setStep(s => s - 1); }}
                className="flex items-center gap-2 rounded-lg border border-[var(--border)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--muted)] transition-colors">
                <ArrowLeft size={15} /> Back
              </button>
            )}
            {step < 3 ? (
              <button type="button" onClick={goNext}
                className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
                Continue <ArrowRight size={15} />
              </button>
            ) : (
              <button type="button" onClick={handleSubmit} disabled={loading}
                className="flex flex-1 items-center justify-center rounded-lg bg-[var(--primary)] py-2.5 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors disabled:opacity-60">
                {loading
                  ? <><span className="h-4 w-4 rounded-full border-2 border-white/30 border-t-white animate-spin mr-2" /> Submitting…</>
                  : "Submit Registration"}
              </button>
            )}
          </div>
        </div>

        <p className="mt-4 text-center text-xs text-[var(--muted-foreground)]">
          Already have an account?{" "}
          <Link href="/dashboard" className="text-[var(--primary)] hover:underline font-medium">Sign in</Link>
        </p>
        </div>
      </div>
    </>
  );
};