import { VALUES } from "@/data/about";
import { cn } from "@/lib/utils";

export default function ValuesSection() {
  return (
    <section className="bg-[var(--muted)] px-4 py-20">
      <div className="mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <h2 className="font-heading text-3xl font-bold">Our Core Values</h2>
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {VALUES.map(v => (
            <div key={v.title} className={cn("rounded-xl border p-6", v.color)}>
              <v.icon size={22} className="mb-3" />
              <h3 className="font-heading mb-2 font-semibold">{v.title}</h3>
              <p className="text-xs leading-relaxed opacity-80">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}