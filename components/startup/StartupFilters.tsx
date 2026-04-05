"use client";
// components/startup/StartupFilters.tsx
// Industry, funding stage, location, eco tier, bulk, investment filters

import { Toggle } from "@/components/ui/Toggle";
import { cn } from "@/lib/utils";
import { INDUSTRIES, FUNDING_STAGES, CAMBODIA_CITIES, ECO_LEVEL_LABELS } from "@/data";
import type { EcoLevel } from "@/types";

const ECO_FILTER_LEVELS: EcoLevel[] = ["basic", "eco-friendly", "highly-sustainable"];

interface StartupFiltersProps {
  industries: string[];
  stages: string[];
  locations: string[];
  ecoLevels: EcoLevel[];
  verifiedOnly: boolean;
  bulkOnly: boolean;
  investmentOnly: boolean;
  onToggleIndustry: (v: string) => void;
  onToggleStage: (v: string) => void;
  onToggleLocation: (v: string) => void;
  onToggleEcoLevel: (v: EcoLevel) => void;
  onToggleVerified: () => void;
  onToggleBulk: () => void;
  onToggleInvestment: () => void;
}

function CheckItem({ label, checked, onToggle }: { label: string; checked: boolean; onToggle: () => void }) {
  return (
    <label onClick={onToggle} className="flex cursor-pointer items-center gap-2.5 py-0.5">
      <div className={cn(
        "flex h-4 w-4 shrink-0 items-center justify-center rounded border transition-colors",
        checked ? "border-[var(--primary)] bg-[var(--primary)]" : "border-stone-300 bg-white"
      )}>
        {checked && (
          <svg viewBox="0 0 10 8" className="h-2.5 w-2.5">
            <path d="M1 4l3 3 5-6" strokeWidth="1.5" stroke="white" fill="none" strokeLinecap="round" />
          </svg>
        )}
      </div>
      <span className="text-sm leading-tight">{label}</span>
    </label>
  );
}

export function StartupFilters({
  industries,
  stages,
  locations,
  ecoLevels,
  verifiedOnly,
  bulkOnly,
  investmentOnly,
  onToggleIndustry,
  onToggleStage,
  onToggleLocation,
  onToggleEcoLevel,
  onToggleVerified,
  onToggleBulk,
  onToggleInvestment,
}: StartupFiltersProps) {
  return (
    <div className="flex flex-col gap-5">
      <Toggle checked={verifiedOnly} onChange={onToggleVerified} label="Verified only" />
      <Toggle checked={bulkOnly} onChange={onToggleBulk} label="Bulk order capable" />
      <Toggle checked={investmentOnly} onChange={onToggleInvestment} label="Investment ready" />

      {/* Location / City filter */}
      <div>
        <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Location
        </h4>
        <div className="flex flex-col gap-1.5">
          {CAMBODIA_CITIES.map((city) => (
            <CheckItem key={city} label={city} checked={locations.includes(city)} onToggle={() => onToggleLocation(city)} />
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Industry
        </h4>
        <div className="flex flex-col gap-1.5">
          {INDUSTRIES.map((ind) => (
            <CheckItem key={ind} label={ind} checked={industries.includes(ind)} onToggle={() => onToggleIndustry(ind)} />
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Funding Stage
        </h4>
        <div className="flex flex-col gap-1.5">
          {FUNDING_STAGES.map((stage) => (
            <CheckItem key={stage} label={stage} checked={stages.includes(stage)} onToggle={() => onToggleStage(stage)} />
          ))}
        </div>
      </div>

      <div>
        <h4 className="mb-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--muted-foreground)]">
          Eco score
        </h4>
        <div className="flex flex-col gap-1.5">
          {ECO_FILTER_LEVELS.map((level) => (
            <CheckItem
              key={level}
              label={ECO_LEVEL_LABELS[level] ?? level}
              checked={ecoLevels.includes(level)}
              onToggle={() => onToggleEcoLevel(level)}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
