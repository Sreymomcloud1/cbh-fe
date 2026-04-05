"use client";
import { LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/ui/Avatar";
import React, { ComponentType } from "react";

interface NavItem {
  id: string;
  label: string;
  icon: ComponentType<{ size?: number | string; className?: string }>;
  count?: number;
}

interface DashboardSidebarProps {
  title: string;
  subtitle: string;
  avatarInitials: string;
  nav: readonly NavItem[];
  activePanel: string;
  onNavClick: (id: string) => void;
  onLogout: () => void;
  dark?: boolean;
}

export function DashboardSidebar({
  title,
  subtitle,
  avatarInitials,
  nav,
  activePanel,
  onNavClick,
  onLogout,
  dark = false,
}: DashboardSidebarProps) {
  const base = dark
    ? "bg-stone-900 border-stone-800 text-stone-300"
    : "bg-white border-[var(--border)]";

  const activeClass = dark
    ? "bg-[var(--primary)]/20 text-[var(--primary)]"
    : "bg-[var(--primary)]/10 text-[var(--primary)]";

  const inactiveClass = dark
    ? "text-stone-400 hover:bg-stone-800 hover:text-stone-200"
    : "text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)]";

  return (
    <aside className={cn("hidden w-60 shrink-0 flex-col border-r lg:flex", base)}>
      {/* Identity */}
      <div className={cn("border-b px-5 py-4", dark ? "border-stone-800" : "border-[var(--border)]")}>
        <p className={cn("font-heading font-semibold text-sm truncate", dark ? "text-white" : "")}>{title}</p>
        <p className="text-xs text-[var(--muted-foreground)] truncate">{subtitle}</p>
      </div>

      {/* Nav */}
      <nav className="flex flex-col gap-1 p-3 flex-1">
        {nav.map((item) => (
          <button
            key={item.id}
            onClick={() => onNavClick(item.id)}
            className={cn(
              "flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
              activePanel === item.id ? activeClass : inactiveClass
            )}
          >
            <span className="flex items-center gap-2.5">
              <item.icon size={15} />
              {item.label}
            </span>
            {item.count !== undefined && item.count > 0 && (
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">
                {item.count}
              </span>
            )}
          </button>
        ))}
      </nav>

      {/* Logout */}
      <div className={cn("border-t p-3", dark ? "border-stone-800" : "border-[var(--border)]")}>
        <button
          onClick={onLogout}
          className="flex w-full items-center gap-2 rounded-lg px-3 py-2.5 text-sm text-[var(--muted-foreground)] hover:bg-rose-50 hover:text-rose-600 transition-colors"
        >
          <LogOut size={15} /> Sign Out
        </button>
      </div>
    </aside>
  );
}

/** Mobile top tab strip used in dashboards */
export function DashboardMobileNav({
  nav,
  activePanel,
  onNavClick,
}: Pick<DashboardSidebarProps, "nav" | "activePanel" | "onNavClick">) {
  return (
    <div className="flex gap-1 overflow-x-auto border-b border-[var(--border)] bg-white px-4 py-2 lg:hidden">
      {nav.map((item) => (
        <button
          key={item.id}
          onClick={() => onNavClick(item.id)}
          className={cn(
            "shrink-0 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
            activePanel === item.id
              ? "bg-[var(--primary)] text-white"
              : "text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
          )}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
