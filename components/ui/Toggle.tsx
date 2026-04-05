import { cn } from "@/lib/utils";

interface ToggleProps {
  checked: boolean;
  onChange: () => void;
  label?: string;
  className?: string;
}

export function Toggle({ checked, onChange, label, className }: ToggleProps) {
  return (
    <label className={cn("flex cursor-pointer items-center gap-3", className)}>
      <div
        onClick={onChange}
        className={cn(
          "relative flex h-5 w-9 shrink-0 items-center rounded-full transition-colors",
          checked ? "bg-[var(--primary)]" : "bg-stone-300"
        )}
      >
        <div
          className={cn(
            "absolute h-3.5 w-3.5 rounded-full bg-white shadow transition-transform mx-0.5",
            checked ? "translate-x-4" : "translate-x-0"
          )}
        />
      </div>
      {label && <span className="text-sm font-medium">{label}</span>}
    </label>
  );
}
