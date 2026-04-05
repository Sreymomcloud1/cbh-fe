import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

/** Merge Tailwind class names without conflicts */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

/** Return a deterministic pastel background color for avatar initials */
export function avatarColor(initials: string): string {
  const colors = [
    "bg-amber-100 text-amber-700",
    "bg-sky-100 text-sky-700",
    "bg-emerald-100 text-emerald-700",
    "bg-violet-100 text-violet-700",
    "bg-rose-100 text-rose-700",
    "bg-orange-100 text-orange-700",
    "bg-teal-100 text-teal-700",
    "bg-indigo-100 text-indigo-700",
  ];
  const idx =
    initials
      .split("")
      .reduce((acc, c) => acc + c.charCodeAt(0), 0) % colors.length;
  return colors[idx] ?? colors[0]!;
}

/** Format date string to a human readable form */
export function formatDate(dateStr: string): string {
  const d = new Date(dateStr);
  return d.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

/** Truncate text to a maximum character count */
export function truncate(text: string, max: number): string {
  return text.length <= max ? text : text.slice(0, max).trimEnd() + "…";
}

/** Get status badge styles */
export function statusStyles(status: string): string {
  const map: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-700 border-amber-200",
    Approved: "bg-emerald-100 text-emerald-700 border-emerald-200",
    Rejected: "bg-rose-100 text-rose-700 border-rose-200",
    New: "bg-sky-100 text-sky-700 border-sky-200",
    Reviewed: "bg-violet-100 text-violet-700 border-violet-200",
    Responded: "bg-emerald-100 text-emerald-700 border-emerald-200",
  };
  return map[status] ?? "bg-slate-100 text-slate-600 border-slate-200";
}

/** Get purpose badge styles */
export function purposeStyles(purpose: string): string {
  const map: Record<string, string> = {
    Collaborate: "bg-sky-100 text-sky-700",
    Invest: "bg-amber-100 text-amber-700",
    "Become Customer": "bg-emerald-100 text-emerald-700",
    "Platform Update": "bg-violet-100 text-violet-700",
  };
  return map[purpose] ?? "bg-slate-100 text-slate-600";
}
