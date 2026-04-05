import React from "react";
import Link from "next/link";
import { Building2 } from "lucide-react";

const FOOTER_LINKS = [
  { href: "/about", label: "About" },
  { href: "/businesses", label: "Businesses" },
  { href: "/startups", label: "Startups" },
  { href: "/how-it-works", label: "How it works" },
  { href: "/contact", label: "Contact" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/dashboard", label: "Login" },
];

export default function SiteFooter() {
  return (
    <footer className="bg-stone-900 text-stone-300">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:justify-between">
          <div>
            <div className="mb-3 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
                <Building2 size={16} />
              </div>
              <span className="font-heading text-base font-semibold text-white">CBH</span>
            </div>
            <p className="max-w-sm text-xs text-stone-500 leading-relaxed">
              Cambodia&apos;s business and startup hub — verified listings, eco scoring, B2B bulk, and investment-ready
              profiles.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-5 gap-y-2 text-xs">
            {FOOTER_LINKS.map((l) => (
              <Link key={l.href} href={l.href} className="text-stone-400 hover:text-stone-200 transition-colors">
                {l.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-stone-800 pt-6 text-xs text-stone-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Cambodia Business Hub. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="#" className="hover:text-stone-300 transition-colors">
              Privacy
            </Link>
            <Link href="#" className="hover:text-stone-300 transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
