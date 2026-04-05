"use client";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

interface ModalProps {
  title?: string;
  onClose: () => void;
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}

export function Modal({ title, onClose, children, className, dark = false }: ModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={cn(
          "w-full max-w-lg rounded-2xl shadow-2xl animate-fade-in max-h-[90vh] flex flex-col",
          dark
            ? "border border-stone-700 bg-stone-900"
            : "bg-white",
          className
        )}
        onClick={(e) => e.stopPropagation()}
      >
        {title && (
          <div
            className={cn(
              "flex items-center justify-between px-6 py-4 shrink-0 border-b",
              dark ? "border-stone-800" : "border-[var(--border)]"
            )}
          >
            <h2
              className={cn(
                "font-heading font-semibold",
                dark ? "text-white" : "text-[var(--foreground)]"
              )}
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              className={cn(
                "rounded-lg p-1.5 transition-colors",
                dark
                  ? "text-stone-400 hover:text-stone-200"
                  : "hover:bg-[var(--muted)]"
              )}
            >
              <X size={16} />
            </button>
          </div>
        )}
        <div className="overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
