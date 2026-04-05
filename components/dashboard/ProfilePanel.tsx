"use client";
import { Plus, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { ErrorAlert } from "@/components/ui/ErrorAlert";
import { INDUSTRIES, FUNDING_STAGES } from "@/data";
import type { StartupProfile, Service } from "@/types";

interface EditForm {
  tagline: string;
  description: string;
  location: string;
  website: string;
  industry: string;
  fundingStage: string;
}

interface ProfilePanelProps {
  profile: StartupProfile | null;
  editMode: boolean;
  editForm: EditForm;
  newService: string;
  saving: boolean;
  saveMsg: string;
  onEdit: () => void;
  onSave: () => void;
  onCancel: () => void;
  onFormChange: (key: keyof EditForm, value: string) => void;
  onNewServiceChange: (value: string) => void;
  onAddService: () => void;
  onRemoveService: (svc: Service) => void;
}

const inp = "w-full rounded-lg border border-[var(--border)] px-3 py-2 text-sm outline-none focus:border-[var(--primary)] disabled:bg-[var(--muted)] disabled:text-[var(--muted-foreground)] transition-colors";

export function ProfilePanel({
  profile, editMode, editForm, newService, saving, saveMsg,
  onEdit, onSave, onCancel, onFormChange, onNewServiceChange, onAddService, onRemoveService,
}: ProfilePanelProps) {
  return (
    <div className="flex flex-col gap-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h1 className="font-heading text-2xl font-bold">Your Profile</h1>
        <div className="flex items-center gap-2">
          {saveMsg && (
            <span className={cn("text-xs font-medium", saveMsg === "Saved!" ? "text-emerald-600" : "text-rose-600")}>
              {saveMsg}
            </span>
          )}
          <button
            onClick={editMode ? onSave : onEdit}
            disabled={saving}
            className={cn(
              "rounded-lg px-4 py-2 text-sm font-semibold transition-colors disabled:opacity-60",
              editMode
                ? "bg-emerald-600 text-white hover:bg-emerald-700"
                : "border border-[var(--border)] bg-white hover:bg-[var(--muted)]"
            )}
          >
            {saving ? "Saving…" : editMode ? "Save Changes" : "Edit Profile"}
          </button>
          {editMode && (
            <button
              onClick={onCancel}
              className="rounded-lg border border-[var(--border)] px-4 py-2 text-sm font-medium hover:bg-[var(--muted)]"
            >
              Cancel
            </button>
          )}
        </div>
      </div>

      {!profile ? (
        <div className="h-64 rounded-xl border border-[var(--border)] bg-white animate-pulse" />
      ) : (
        <>
          {/* Company info */}
          <div className="rounded-xl border border-[var(--border)] bg-white p-6">
            <h2 className="font-heading mb-4 font-semibold text-sm">Company Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {(
                [
                  ["Company Name", "name",        profile.name,        true],
                  ["Tagline",      "tagline",      editForm.tagline,    false],
                  ["Location",     "location",     editForm.location,   false],
                  ["Website",      "website",      editForm.website,    false],
                ] as [string, keyof EditForm, string, boolean][]
              ).map(([label, key, value, readOnly]) => (
                <div key={key}>
                  <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">{label}</label>
                  <input
                    value={value}
                    disabled={readOnly || !editMode}
                    onChange={(e) => onFormChange(key, e.target.value)}
                    className={inp}
                  />
                </div>
              ))}

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">Industry</label>
                <select
                  disabled={!editMode}
                  value={editForm.industry}
                  onChange={(e) => onFormChange("industry", e.target.value)}
                  className={inp + " bg-white"}
                >
                  {INDUSTRIES.map((i) => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">Funding Stage</label>
                <select
                  disabled={!editMode}
                  value={editForm.fundingStage}
                  onChange={(e) => onFormChange("fundingStage", e.target.value)}
                  className={inp + " bg-white"}
                >
                  {FUNDING_STAGES.map((s) => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="mb-1 block text-xs font-medium text-[var(--muted-foreground)]">Description</label>
                <textarea
                  value={editForm.description}
                  disabled={!editMode}
                  rows={3}
                  onChange={(e) => onFormChange("description", e.target.value)}
                  className={inp + " resize-none"}
                />
              </div>
            </div>
          </div>

          {/* Services */}
          <div className="rounded-xl border border-[var(--border)] bg-white p-6">
            <h2 className="font-heading mb-4 font-semibold text-sm">Services</h2>
            <div className="flex flex-wrap gap-2 mb-3">
              {profile.services.length === 0 ? (
                <p className="text-xs text-[var(--muted-foreground)]">No services added yet.</p>
              ) : (
                profile.services.map((svc) => (
                  <span
                    key={svc.id}
                    className="flex items-center gap-1.5 rounded-lg bg-[var(--muted)] px-3 py-1.5 text-xs font-medium"
                  >
                    {svc.name}
                    {editMode && (
                      <button
                        onClick={() => onRemoveService(svc)}
                        className="hover:text-rose-600 transition-colors"
                        aria-label={`Remove ${svc.name}`}
                      >
                        <X size={11} />
                      </button>
                    )}
                  </span>
                ))
              )}
            </div>
            {editMode && (
              <div className="flex gap-2">
                <input
                  value={newService}
                  onChange={(e) => onNewServiceChange(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), onAddService())}
                  className="flex-1 rounded-lg border border-[var(--border)] px-3 py-2 text-xs outline-none focus:border-[var(--primary)] transition-colors"
                  placeholder="Add a service and press Enter…"
                />
                <button
                  onClick={onAddService}
                  className="rounded-lg bg-[var(--primary)] px-3 py-2 text-xs font-semibold text-white hover:bg-[var(--primary)]/90"
                >
                  <Plus size={13} />
                </button>
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
