import { STATS } from "@/data/about";

export default function StatsSection() {
  return (
    <section className="border-b border-[var(--border)] bg-white px-4 py-12">
      <div className="mx-auto grid max-w-5xl grid-cols-2 gap-6 md:grid-cols-4">
        {STATS.map(s => (
          <div key={s.label} className="flex flex-col items-center text-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--primary)]/10 text-[var(--primary)]">
              <s.icon size={18} />
            </div>
            <p className="font-heading text-3xl font-bold">{s.value}</p>
            <p className="text-xs text-[var(--muted-foreground)]">{s.label}</p>
          </div>
        ))}
      </div>
    </section>
  );
}