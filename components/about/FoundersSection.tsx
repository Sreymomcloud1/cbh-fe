import { FOUNDERS } from "@/data/about";
import { Linkedin, Twitter, Mail } from "lucide-react";
import { cn } from "@/lib/utils";

export default function FoundersSection() {
  return (
    <section className="px-4 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl">
        <div className="mb-14 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[var(--primary)]">
            The Team
          </p>
          <h2 className="font-heading text-3xl font-bold">Meet the Founders</h2>
          <p className="mt-3 text-[var(--muted-foreground)]">
            Two Cambodians on a mission to put their country on the global startup map.
          </p>
        </div>

        <div className="grid gap-10 lg:grid-cols-2">
          {FOUNDERS.map((f) => (
            <div key={f.name} className="rounded-2xl border border-[var(--border)] bg-white overflow-hidden">
              
              {/* Header */}
              <div className="flex items-start gap-5 p-8 pb-6 border-b border-[var(--border)]">
                <div
                  className={cn(
                    "flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl text-2xl font-bold shadow-sm",
                    f.bg
                  )}
                >
                  {f.initials}
                </div>

                <div className="flex-1 min-w-0">
                  <h3 className="font-heading text-xl font-bold">{f.name}</h3>
                  <p className="text-sm text-[var(--primary)] font-semibold mb-3">{f.title}</p>

                  {/* Social */}
                  <div className="flex gap-3">
                    <a href={f.linkedin} className="h-7 w-7 flex items-center justify-center rounded-lg border">
                      <Linkedin size={13} />
                    </a>
                    <a href={f.twitter} className="h-7 w-7 flex items-center justify-center rounded-lg border">
                      <Twitter size={13} />
                    </a>
                    <a href={`mailto:${f.email}`} className="h-7 w-7 flex items-center justify-center rounded-lg border">
                      <Mail size={13} />
                    </a>
                  </div>
                </div>
              </div>

              {/* Bio */}
              <div className="p-8 pt-6">
                <p className="text-sm text-[var(--muted-foreground)] leading-relaxed mb-5">
                  {f.bio}
                </p>

                <div className="flex flex-col gap-2">
                  {f.facts.map((fact) => (
                    <div key={fact} className="flex items-center gap-2.5 text-xs text-[var(--muted-foreground)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--primary)]" />
                      {fact}
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>
    </section>
  );
}