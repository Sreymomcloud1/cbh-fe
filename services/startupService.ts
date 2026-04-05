import { api } from "@/lib/api";
import type {
  Startup,
  StartupProfile,
  StartupStats,
  Analytics,
  Service,
  InvestmentProfile,
  BulkCapability
} from "@/types";

export const startupService = {
  /** Public directory listing with filters */
  list: (params: URLSearchParams) =>
    api.get<Startup[]>(`/api/v1/startups?${params.toString()}`),

  /** Public single startup by slug or id */
  get: (slugOrId: string) =>
    api.get<Startup>(`/api/v1/startups/${slugOrId}`),

  /** Authenticated startup — own profile */
  getMe: () =>
    api.get<StartupProfile>("/api/v1/startups/me"),

  /** Update own startup profile */
  update: (id: string, data: Partial<StartupProfile>) =>
    api.put(`/api/v1/startups/${id}`, data),

  /** Analytics for own startup */
  getAnalytics: (id: string) =>
    api.get<Analytics>(`/api/v1/startups/${id}/analytics`),

  /** Add a service */
  addService: (startupId: string, name: string) =>
    api.post<Service>(`/api/v1/startups/${startupId}/services`, { name }),

  /** Remove a service */
  removeService: (startupId: string, serviceId: string) =>
    api.delete(`/api/v1/startups/${startupId}/services/${serviceId}`),

  /** Update investment profile (Investment Module) */
  updateInvestmentProfile: (startupId: string, data: InvestmentProfile) =>
    api.patch<InvestmentProfile>(`/api/v1/startups/${startupId}/investment`, data),

  /** Update bulk capability (Bulk/Wholesale Module) */
  updateBulkCapability: (startupId: string, data: BulkCapability) =>
    api.patch<BulkCapability>(`/api/v1/startups/${startupId}/bulk`, data),
};