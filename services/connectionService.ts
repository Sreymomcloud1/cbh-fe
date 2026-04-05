import { api } from "@/lib/api";
import type { ConnectionRequest, StartupStats, CustomerStats, MessageTab } from "@/types";

/** Optional structured fields (backend can persist when ready) */
export interface StructuredRequestMeta {
  requestKind: "buy" | "collaborate" | "invest";
  /** Buy */
  product?: string;
  quantity?: string;
  preferredDate?: string;
  deliveryLocation?: string;
  eventName?: string;
  /** Collaborate */
  organization?: string;
  collaborationPurpose?: string;
  sharedVision?: string;
  meetingDate?: string;
  /** Invest */
  investorType?: string;
  interestAreas?: string;
}

export const connectionService = {
  /** Send a new connection request to a startup */
  send: (payload: {
    startupId: string;
    fullName: string;
    companyName?: string;
    role?: string;
    email: string;
    phone?: string;
    purpose: string;
    budget?: string;
    message: string;
    structured?: StructuredRequestMeta;
    emailConfirmed?: boolean;
  }) => api.post("/api/v1/connections", payload),

  /** Inbox messages for the logged-in user */
  inbox: (tab: MessageTab, limit = 50) =>
    api.get<ConnectionRequest[]>(`/api/v1/connections/inbox?tab=${tab}&limit=${limit}`),

  /** Update the status of a connection request */
  updateStatus: (id: string, status: string) =>
    api.patch(`/api/v1/connections/${id}/status`, { status }),

  /** Stats for startup or customer dashboard */
  stats: () =>
    api.get<StartupStats | CustomerStats>("/api/v1/connections/stats"),
};
