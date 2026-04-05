"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, MessageSquare, User, BarChart3, Settings } from "lucide-react";
import { DashboardSidebar, DashboardMobileNav } from "@/components/layout/DashboardSidebar";
import {
  OverviewPanel, RequestsPanel, ProfilePanel,
  AnalyticsPanel, SettingsPanel, RequestModal,
  InvestmentBulkPanel,
} from "@/components/dashboard";
import { PageSpinner } from "@/components/ui/Spinner";
import { useRequireAuth } from "@/hooks/useRequireAuth";
import { startupService } from "@/services/startupService";
import { connectionService } from "@/services/connectionService";
import { userService } from "@/services/userService";
import { useAuth } from "@/lib/auth-context";
import type {
  StartupStats, ConnectionRequest, StartupProfile,
  Analytics, NotificationPrefs, Service,
} from "@/types";

type Panel = "overview" | "requests" | "profile" | "analytics" | "settings";

const NAV = [
  { id: "overview",  label: "Overview",  icon: LayoutDashboard },
  { id: "requests",  label: "Requests",  icon: MessageSquare   },
  { id: "profile",   label: "Profile",   icon: User            },
  { id: "analytics", label: "Analytics", icon: BarChart3       },
  { id: "settings",  label: "Settings",  icon: Settings        },
] as const;

export default function StartupDashboardPage() {
  const { user, logout } = useAuth();
  const { loading: authLoading } = useRequireAuth();
  const router = useRouter();

  const [panel, setPanel]             = useState<Panel>("overview");
  const [reqFilter, setReqFilter]     = useState("all");
  const [selectedReq, setSelectedReq] = useState<ConnectionRequest | null>(null);
  const [editMode, setEditMode]       = useState(false);
  const [saving, setSaving]           = useState(false);
  const [saveMsg, setSaveMsg]         = useState("");
  const [loadingData, setLoadingData] = useState(false);
  const [newService, setNewService]   = useState("");

  const [stats, setStats]         = useState<StartupStats | null>(null);
  const [requests, setRequests]   = useState<ConnectionRequest[]>([]);
  const [profile, setProfile]     = useState<StartupProfile | null>(null);
  const [startupId, setStartupId] = useState<string | null>(null);
  const [analytics, setAnalytics] = useState<Analytics | null>(null);
  const [notifs, setNotifs]       = useState<NotificationPrefs>({ newRequests: true, messages: true, platformUpdates: false });
  const [editForm, setEditForm]   = useState({ tagline: "", description: "", location: "", website: "", industry: "", fundingStage: "" });

  // Load own startup profile on mount
  useEffect(() => {
    if (!user) return;
    startupService.getMe().then((r) => {
      if (r.success && r.data) {
        setProfile(r.data);
        setStartupId(r.data.id);
        setEditForm({
          tagline:      r.data.tagline      ?? "",
          description:  r.data.description  ?? "",
          location:     r.data.location     ?? "",
          website:      r.data.website      ?? "",
          industry:     r.data.industry     ?? "",
          fundingStage: r.data.fundingStage ?? "",
        });
      }
    });
  }, [user]);

  // Load panel data
  useEffect(() => {
    if (!user) return;
    setLoadingData(true);

    if (panel === "overview") {
      Promise.all([
        connectionService.stats(),
        connectionService.inbox("received", 5),
      ]).then(([s, r]) => {
        if (s.success) setStats(s.data as StartupStats);
        if (r.success) setRequests(Array.isArray((r as any).data) ? (r as any).data : []);
      }).finally(() => setLoadingData(false));

    } else if (panel === "requests") {
      connectionService.inbox("received", 50).then((r) => {
        if (r.success) setRequests(Array.isArray((r as any).data) ? (r as any).data : []);
      }).finally(() => setLoadingData(false));

    } else if (panel === "analytics") {
      const sid = startupId ?? profile?.id;
      if (!sid) { setLoadingData(false); return; }
      startupService.getAnalytics(sid).then((r) => {
        if (r.success) setAnalytics(r.data);
      }).finally(() => setLoadingData(false));

    } else if (panel === "settings") {
      userService.getNotifications().then((r) => {
        if (r.success && r.data) setNotifs(r.data as NotificationPrefs);
      }).finally(() => setLoadingData(false));

    } else {
      setLoadingData(false);
    }
  }, [panel, user, startupId]);

  async function saveProfile() {
    const sid = startupId ?? profile?.id;
    if (!sid) return;
    setSaving(true); setSaveMsg("");
    const res = await startupService.update(sid, editForm);
    setSaving(false);
    if (res.success) {
      setSaveMsg("Saved!");
      setEditMode(false);
      startupService.getMe().then((r) => { if (r.success && r.data) setProfile(r.data); });
      setTimeout(() => setSaveMsg(""), 3000);
    } else {
      setSaveMsg(res.message || "Save failed.");
    }
  }

  async function addService() {
    const sid = startupId ?? profile?.id;
    if (!sid || !newService.trim() || !profile) return;
    const res = await startupService.addService(sid, newService.trim());
    if (res.success && res.data) {
      setProfile({ ...profile, services: [...profile.services, res.data] });
      setNewService("");
    }
  }

  async function removeService(svc: Service) {
    const sid = startupId ?? profile?.id;
    if (!sid || !profile) return;
    setProfile({ ...profile, services: profile.services.filter((s) => s.id !== svc.id) });
    const res = await startupService.removeService(sid, svc.id);
    if (!res.success) {
      setProfile((prev) => prev ? { ...prev, services: [...prev.services, svc] } : prev);
    }
  }

  async function updateStatus(id: string, status: string) {
    const res = await connectionService.updateStatus(id, status);
    if (res.success) {
      setRequests((prev) => prev.map((r) => r.id === id ? { ...r, status } : r));
      setSelectedReq(null);
    }
  }

  async function saveNotifs() {
    await userService.saveNotifications(notifs);
    setSaveMsg("Saved!");
    setTimeout(() => setSaveMsg(""), 2000);
  }

  const navWithCount = NAV.map((item) =>
    item.id === "requests"
      ? { ...item, count: requests.filter((r) => r.status === "New").length }
      : item
  );

  if (authLoading) return <PageSpinner />;

  return (
    <div className="flex min-h-screen bg-[var(--background)]">
      <DashboardSidebar
        title={user?.company ?? "My Startup"}
        subtitle={user?.email ?? ""}
        avatarInitials={user?.avatar ?? "U"}
        nav={navWithCount}
        activePanel={panel}
        onNavClick={(id) => setPanel(id as Panel)}
        onLogout={() => { logout(); router.push("/"); }}
      />

      <main className="flex-1 overflow-y-auto">
        <DashboardMobileNav nav={navWithCount} activePanel={panel} onNavClick={(id) => setPanel(id as Panel)} />

        <div className="p-6 lg:p-8">
          {panel === "overview" && (
            <OverviewPanel
              userName={user?.name?.split(" ")[0] ?? ""}
              stats={stats}
              requests={requests}
              loading={loadingData}
              onViewAll={() => setPanel("requests")}
              onSelectRequest={setSelectedReq}
            />
          )}
          {panel === "requests" && (
            <RequestsPanel
              requests={requests}
              filter={reqFilter}
              loading={loadingData}
              onFilterChange={setReqFilter}
              onSelectRequest={setSelectedReq}
            />
          )}
          {panel === "profile" && (
            <div className="flex flex-col gap-8">
              <ProfilePanel
                profile={profile}
                editMode={editMode}
                editForm={editForm}
                newService={newService}
                saving={saving}
                saveMsg={saveMsg}
                onEdit={() => setEditMode(true)}
                onSave={saveProfile}
                onCancel={() => setEditMode(false)}
                onFormChange={(key, value) => setEditForm((f) => ({ ...f, [key]: value }))}
                onNewServiceChange={setNewService}
                onAddService={addService}
                onRemoveService={removeService}
              />
              <InvestmentBulkPanel startupId={startupId ?? profile?.id ?? null} />
            </div>
          )}
          {panel === "analytics" && (
            <AnalyticsPanel analytics={analytics} loading={loadingData} />
          )}
          {panel === "settings" && (
            <SettingsPanel
              notifs={notifs}
              onNotifsChange={(key) => setNotifs((n) => ({ ...n, [key]: !n[key] }))}
              onSaveNotifs={saveNotifs}
            />
          )}
        </div>
      </main>

      {selectedReq && (
        <RequestModal
          request={selectedReq}
          onClose={() => setSelectedReq(null)}
          onUpdateStatus={updateStatus}
        />
      )}
    </div>
  );
}
