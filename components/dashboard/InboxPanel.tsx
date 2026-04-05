"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import { Inbox, Send, Bell, RefreshCw } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Modal } from "@/components/ui/Modal";
import { Badge } from "@/components/ui/Badge";
import { Avatar } from "@/components/ui/Avatar";
import { connectionService } from "@/services/connectionService";
import { cn, formatDate } from "@/lib/utils";
import type { ConnectionRequest, MessageTab } from "@/types";

// ─── Tab definitions ──────────────────────────────────────────────────────────

const TABS: { id: MessageTab; label: string; icon: LucideIcon }[] = [
  { id: "all",      label: "All Messages", icon: Inbox },
  { id: "sent",     label: "Sent",         icon: Send  },
  { id: "received", label: "Received",     icon: Inbox },
  { id: "updates",  label: "Updates",      icon: Bell  },
];

// ─── Types ────────────────────────────────────────────────────────────────────

type TabCounts = Record<MessageTab, number>;

interface InboxPanelProps {
  /**
   * standalone=true  → used by /inbox route (full-page layout with header, refresh button)
   * standalone=false → embedded inside a dashboard panel
   */
  standalone?: boolean;
  initialTab?: MessageTab;
}

// ─── Component ────────────────────────────────────────────────────────────────

export function InboxPanel({ standalone = false, initialTab = "all" }: InboxPanelProps) {
  const [tab, setTab]           = useState<MessageTab>(initialTab);
  const [messages, setMessages] = useState<ConnectionRequest[]>([]);
  const [counts, setCounts]     = useState<TabCounts>({ all: 0, sent: 0, received: 0, updates: 0 });
  const [loading, setLoading]   = useState(true);
  const [selected, setSelected] = useState<ConnectionRequest | null>(null);

  // ── Fetch messages for the active tab ──────────────────────────────────────
  const fetchMessages = useCallback(async (activeTab: MessageTab) => {
    setLoading(true);
    try {
      const res = await connectionService.inbox(activeTab, 50);
      const items: ConnectionRequest[] = Array.isArray((res as any).data)
        ? (res as any).data
        : [];

      setMessages(items);

      // Always fetch counts for all tabs so the sidebar badges stay accurate
      // regardless of which tab triggered the load.
      const [allRes, sentRes, receivedRes, updatesRes] = await Promise.all([
        connectionService.inbox("all",      1),
        connectionService.inbox("sent",     1),
        connectionService.inbox("received", 1),
        connectionService.inbox("updates",  1),
      ]);

      setCounts({
        all:      (allRes      as any).pagination?.total ?? 0,
        sent:     (sentRes     as any).pagination?.total ?? 0,
        received: (receivedRes as any).pagination?.total ?? 0,
        updates:  (updatesRes  as any).pagination?.total ?? 0,
      });
    } catch {
      setMessages([]);
    } finally {
      setLoading(false);
    }
  }, []);

  // Re-fetch whenever the active tab changes
  useEffect(() => {
    fetchMessages(tab);
  }, [tab, fetchMessages]);

  // ── Tab sidebar (used on both desktop & mobile depending on mode) ──────────
  const TabSidebar = () => (
    <div className="rounded-xl border border-[var(--border)] bg-white p-2">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className={cn(
            "flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
            tab === t.id
              ? "bg-[var(--primary)]/10 text-[var(--primary)]"
              : "text-[var(--muted-foreground)] hover:bg-[var(--muted)]"
          )}
        >
          <span className="flex items-center gap-2.5">
            <t.icon size={14} />
            {t.label}
          </span>
          {counts[t.id] > 0 && (
            <span className="min-w-[20px] rounded-full bg-[var(--primary)]/10 px-1.5 py-0.5 text-center text-[11px] font-semibold text-[var(--primary)]">
              {counts[t.id]}
            </span>
          )}
        </button>
      ))}
    </div>
  );

  // ── Mobile tab chips ───────────────────────────────────────────────────────
  const TabChips = () => (
    <div className="mb-4 flex gap-2 overflow-x-auto pb-1">
      {TABS.map((t) => (
        <button
          key={t.id}
          onClick={() => setTab(t.id)}
          className={cn(
            "shrink-0 rounded-lg px-3 py-1.5 text-xs font-medium transition-colors",
            tab === t.id
              ? "bg-[var(--primary)] text-white"
              : "border border-[var(--border)] bg-white hover:bg-[var(--muted)]"
          )}
        >
          {t.label}
          {counts[t.id] > 0 && (
            <span className={cn("ml-1.5 rounded-full px-1 text-[10px] font-bold", tab === t.id ? "bg-white/20 text-white" : "bg-[var(--primary)]/10 text-[var(--primary)]")}>
              {counts[t.id]}
            </span>
          )}
        </button>
      ))}
    </div>
  );

  // ── Message list ───────────────────────────────────────────────────────────
  const MessageList = () => {
    if (loading) return (
      <div className="flex flex-col gap-2">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="h-20 rounded-xl border border-[var(--border)] bg-white animate-pulse" />
        ))}
      </div>
    );

    if (messages.length === 0) return (
      <div className="flex flex-col items-center gap-3 rounded-xl border border-[var(--border)] bg-white py-20 text-center">
        <Inbox size={32} className="text-[var(--muted-foreground)]" />
        <div>
          <p className="font-medium text-sm">No messages here</p>
          <p className="text-xs text-[var(--muted-foreground)] mt-1">
            {tab === "sent"
              ? "You haven't sent any requests yet."
              : tab === "updates"
              ? "No platform updates at the moment."
              : "Nothing to show in this category."}
          </p>
        </div>
        {tab === "sent" && (
          <Link href="/businesses"
            className="rounded-lg bg-[var(--primary)] px-4 py-2 text-xs font-semibold text-white hover:bg-[var(--primary)]/90 transition-colors">
            Explore Startups
          </Link>
        )}
      </div>
    );

    return (
      <div className="flex flex-col gap-2">
        {messages.map((msg) => (
          <div
            key={msg.id}
            onClick={() => setSelected(msg)}
            className={cn(
              "flex cursor-pointer items-center gap-4 rounded-xl border bg-white p-4 transition-all hover:border-[var(--primary)]/30 hover:shadow-sm",
              msg.status === "New"
                ? "border-[var(--primary)]/25 bg-[var(--primary)]/[0.02]"
                : "border-[var(--border)]"
            )}
          >
            {/* Unread dot */}
            {msg.status === "New" && (
              <div className="h-2 w-2 shrink-0 rounded-full bg-[var(--primary)]" />
            )}

            <Avatar initials={msg.from.avatar} size="lg" />

            <div className="flex-1 min-w-0">
              <p className={cn("text-sm truncate", msg.status === "New" ? "font-semibold" : "font-medium")}>
                {msg.subject}
              </p>
              <p className="truncate text-xs text-[var(--muted-foreground)]">
                {msg.from.name} · {msg.from.company}
              </p>
            </div>

            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <span className="text-[11px] text-[var(--muted-foreground)]">
                {formatDate(msg.date)}
              </span>
              <Badge variant="purpose">{msg.purpose}</Badge>
            </div>
          </div>
        ))}
      </div>
    );
  };

  // ── Full page layout (standalone=true, used by /inbox route) ───────────────
  if (standalone) {
    return (
      <>
        {/* Page title + refresh */}
        <div className="mb-6 flex items-center justify-between">
          <h1 className="font-heading text-2xl font-bold">Inbox</h1>
          <button
            onClick={() => fetchMessages(tab)}
            className="flex items-center gap-1.5 rounded-lg border border-[var(--border)] px-3 py-2 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] transition-colors"
          >
            <RefreshCw size={13} /> Refresh
          </button>
        </div>

        {/* Mobile chips */}
        <div className="lg:hidden">
          <TabChips />
        </div>

        {/* Desktop: sidebar + messages */}
        <div className="flex gap-6">
          <aside className="hidden w-52 shrink-0 lg:block">
            <div className="sticky top-24">
              <TabSidebar />
            </div>
          </aside>
          <div className="flex-1 min-w-0">
            <MessageList />
          </div>
        </div>

        <MessageDetailModal />
      </>
    );
  }

  // ── Embedded layout (standalone=false, used inside customer dashboard) ─────
  return (
    <>
      <TabChips />
      <MessageList />
      <MessageDetailModal />
    </>
  );

  // ── Message detail modal ───────────────────────────────────────────────────
  function MessageDetailModal() {
    if (!selected) return null;
    return (
      <Modal title={selected.subject} onClose={() => setSelected(null)}>
        <div className="p-6 flex flex-col gap-4">
          {/* Sender row */}
          <div className="flex items-start gap-3">
            <Avatar initials={selected.from.avatar} size="lg" />
            <div className="flex-1">
              <p className="font-semibold text-sm">{selected.from.name}</p>
              <p className="text-xs text-[var(--muted-foreground)]">
                {selected.from.company} · {formatDate(selected.date)}
              </p>
            </div>
            <div className="flex flex-col items-end gap-1.5 shrink-0">
              <Badge variant="status">{selected.status}</Badge>
              <Badge variant="purpose">{selected.purpose}</Badge>
            </div>
          </div>

          {/* Message body */}
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
            {selected.message}
          </p>

          {/* Startup reply (if any) */}
          {selected.startupReply && (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4">
              <p className="text-xs font-semibold text-emerald-700 mb-1.5">
                Reply from {selected.to.name}:
              </p>
              <p className="text-sm text-emerald-800 leading-relaxed">
                {selected.startupReply}
              </p>
            </div>
          )}

          <button
            onClick={() => setSelected(null)}
            className="mt-1 self-start rounded-lg border border-[var(--border)] px-4 py-2 text-xs font-medium hover:bg-[var(--muted)] transition-colors"
          >
            Close
          </button>
        </div>
      </Modal>
    );
  }
}
