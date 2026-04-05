import { Building2 } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-stone-900 px-4 py-24 lg:py-32">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_#c84b0020_0%,_transparent_60%)]" />
      <div className="relative mx-auto max-w-4xl text-center">
        <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-stone-700 bg-stone-800 px-4 py-1.5 text-xs font-medium text-stone-300">
          <Building2 size={12} className="text-[var(--primary)]" /> Founded in Phnom Penh, Cambodia
        </div>
        <h1 className="font-heading mb-5 text-4xl font-bold text-white md:text-5xl">
          Building the Bridge Between Cambodian{" "}
          <span className="text-[var(--primary)]">Ambition</span> and Global Opportunity
        </h1>
        <p className="mx-auto max-w-2xl text-base text-stone-400 md:text-lg">
          Cambodia Business Hub is the country's premier B2B platform...
        </p>
      </div>
    </section>
  );
}