"use client";
import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Building2, Menu, X, LogOut, LayoutDashboard, Inbox, ChevronLeft, Bookmark } from "lucide-react";
import { useAuth } from "@/lib/auth-context";
import { avatarColor, cn } from "@/lib/utils";
import { api } from "@/lib/api";

export default function SiteHeader() {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const pathname = usePathname();
  const router   = useRouter();
  const { user, isLoggedIn, logout, loading } = useAuth();

  const dashboardHref =
    user?.role === "admin"    ? "/admin/dashboard"
    : user?.role === "startup" ? "/dashboard/overview"
    : "/customer/dashboard";

  // Fetch real unread count when logged in
  useEffect(() => {
    if (!isLoggedIn) { setUnreadCount(0); return; }
    api.get<{ data: unknown[] }>("/api/v1/connections/inbox?tab=received&limit=50")
      .then(res => {
        const items = Array.isArray((res as any).data) ? (res as any).data : [];
        setUnreadCount(items.filter((m: any) => m.status === "New").length);
      })
      .catch(() => {});
  }, [isLoggedIn]);

  async function handleLogout() {
    await logout();
    router.push("/");
    setMobileOpen(false);
  }

  // Determine if we can go "back" — show back arrow on inner pages
  const rootPaths = new Set([
    "/",
    "/startups",
    "/businesses",
    "/smes",
    "/companies",
    "/how-it-works",
    "/contact",
    "/about",
    "/bookmarks",
    "/leaderboard",
  ]);
  const isInnerPage = !rootPaths.has(pathname);

  const navLink = (href: string, label: string) => (
    <Link href={href} onClick={() => setMobileOpen(false)}
      className={cn("text-sm font-medium transition-colors hover:text-[var(--primary)]",
        pathname === href || pathname.startsWith(href + "/")
          ? "text-[var(--primary)]"
          : "text-[var(--muted-foreground)]")}>
      {label}
    </Link>
  );

  if (loading) return (
    <header className="sticky top-0 z-50 h-16 border-b border-[var(--border)] bg-white/90 backdrop-blur-md" />
  );

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border)] bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 lg:px-8">

        {/* Left: back arrow + logo */}
        <div className="flex items-center gap-2">
          {isInnerPage && (
            <button onClick={() => router.back()}
              className="mr-1 flex h-8 w-8 items-center justify-center rounded-lg text-[var(--muted-foreground)] hover:bg-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
              aria-label="Go back">
              <ChevronLeft size={18} />
            </button>
          )}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white transition-transform group-hover:scale-105">
              <Building2 size={16} />
            </div>
            <span className="font-heading text-lg font-semibold tracking-tight">CBH</span>
          </Link>
        </div>

        {/* Center: desktop nav */}
        <nav className="hidden max-w-[52%] flex-1 items-center justify-center gap-3 overflow-x-auto whitespace-nowrap lg:max-w-none lg:gap-4 xl:flex-none xl:justify-start [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none] md:flex">
          {navLink("/about", "About Us")}
          {navLink("/businesses", "Explore Local Businesses")}
          {navLink("/startups", "Startups")}
          {navLink("/smes", "SMEs")}
          {navLink("/companies", "Companies")}
          {navLink("/how-it-works", "How It Works")}
          {navLink("/contact", "Contact Us")}
          {navLink("/bookmarks", "Saved")}
          {isLoggedIn && (
            <Link href="/inbox"
              className={cn("relative text-sm font-medium transition-colors hover:text-[var(--primary)]",
                pathname === "/inbox" ? "text-[var(--primary)]" : "text-[var(--muted-foreground)]")}>
              Inbox
              {unreadCount > 0 && (
                <span className="absolute -right-4 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Link>
          )}
        </nav>

        {/* Right: auth controls */}
        <div className="hidden items-center gap-3 md:flex">
          {isLoggedIn ? (
            <>
              <Link href={dashboardHref}
                className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-1.5 text-sm font-medium text-[var(--foreground)] hover:bg-[var(--muted)] transition-colors">
                <LayoutDashboard size={14} /> Dashboard
              </Link>
              <div className="flex items-center gap-2 pl-1 border-l border-[var(--border)]">
                <div className={cn("flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold shrink-0", avatarColor(user?.avatar ?? "U"))}>
                  {user?.avatar}
                </div>
                <span className="max-w-[120px] truncate text-sm font-medium">{user?.name}</span>
                <button onClick={handleLogout}
                  className="ml-1 rounded-lg p-1.5 text-[var(--muted-foreground)] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                  aria-label="Sign out">
                  <LogOut size={15} />
                </button>
              </div>
            </>
          ) : (
            <>
              <Link href="/dashboard"
                className="text-sm font-medium text-[var(--muted-foreground)] hover:text-[var(--foreground)] transition-colors">
                Login
              </Link>
              <Link href="/dashboard/register"
                className="rounded-lg bg-[var(--primary)] px-4 py-2 text-sm font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
                Sign Up
              </Link>
            </>
          )}
        </div>

        {/* Mobile hamburger */}
        <button
          className="flex h-9 w-9 items-center justify-center rounded-lg hover:bg-[var(--muted)] transition-colors md:hidden"
          onClick={() => setMobileOpen(o => !o)} aria-label="Toggle menu">
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="border-t border-[var(--border)] bg-white px-4 pb-5 pt-3 md:hidden animate-fade-in">
          <nav className="flex flex-col gap-1">
            {[
              { href: "/about", label: "About Us" },
              { href: "/businesses", label: "Explore Local Businesses" },
              { href: "/startups", label: "Startups" },
              { href: "/smes", label: "SMEs" },
              { href: "/companies", label: "Companies" },
              { href: "/how-it-works", label: "How It Works" },
              { href: "/contact", label: "Contact Us" },
              { href: "/bookmarks", label: "Saved" },
            ].map(l => (
              <Link key={l.href} href={l.href} onClick={() => setMobileOpen(false)}
                className={cn("rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  pathname === l.href ? "bg-[var(--muted)] text-[var(--primary)]" : "hover:bg-[var(--muted)]")}>
                {l.label}
              </Link>
            ))}
            {isLoggedIn && (
              <>
                <Link href="/inbox" onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[var(--muted)]">
                  <span className="flex items-center gap-2"><Inbox size={15} /> Inbox</span>
                  {unreadCount > 0 && (
                    <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--primary)] text-[10px] font-bold text-white">{unreadCount}</span>
                  )}
                </Link>
                <Link href={dashboardHref} onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-[var(--muted)]">
                  <LayoutDashboard size={15} /> Dashboard
                </Link>
              </>
            )}
          </nav>

          <div className="mt-4 border-t border-[var(--border)] pt-4">
            {isLoggedIn ? (
              <div className="flex items-center justify-between px-1">
                <div className="flex items-center gap-2.5">
                  <div className={cn("flex h-9 w-9 items-center justify-center rounded-full text-xs font-bold shrink-0", avatarColor(user?.avatar ?? "U"))}>
                    {user?.avatar}
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{user?.name}</p>
                    <p className="text-xs text-[var(--muted-foreground)] capitalize">{user?.role}</p>
                  </div>
                </div>
                <button onClick={handleLogout}
                  className="flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium text-rose-600 hover:bg-rose-50">
                  <LogOut size={14} /> Sign Out
                </button>
              </div>
            ) : (
              <div className="flex flex-col gap-2">
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}
                  className="rounded-lg border border-[var(--border)] px-4 py-2.5 text-center text-sm font-medium hover:bg-[var(--muted)]">
                  Login
                </Link>
                <Link href="/dashboard/register" onClick={() => setMobileOpen(false)}
                  className="rounded-lg bg-[var(--primary)] px-4 py-2.5 text-center text-sm font-semibold text-white">
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
