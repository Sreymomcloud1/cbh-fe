import { cn, statusStyles, purposeStyles } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "status" | "purpose" | "default";
  className?: string;
}

export function Badge({ children, variant = "default", className }: BadgeProps) {
  const text = String(children);
  const styles =
    variant === "status"
      ? statusStyles(text)
      : variant === "purpose"
      ? purposeStyles(text)
      : "bg-stone-100 text-stone-600 border-stone-200";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-md border px-2 py-0.5 text-[11px] font-medium",
        styles,
        className
      )}
    >
      {children}
    </span>
  );
}
