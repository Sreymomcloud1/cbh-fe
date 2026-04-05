import { AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

interface ErrorAlertProps {
  message: string;
  className?: string;
  dark?: boolean;
}

export function ErrorAlert({ message, className, dark = false }: ErrorAlertProps) {
  if (!message) return null;
  return (
    <div
      className={cn(
        "flex items-center gap-2 rounded-lg border px-3 py-2.5",
        dark
          ? "border-rose-900 bg-rose-950 text-rose-400"
          : "border-rose-200 bg-rose-50 text-rose-700",
        className
      )}
    >
      <AlertCircle size={14} className="shrink-0" />
      <p className="text-xs font-medium">{message}</p>
    </div>
  );
}
