import { api } from "@/lib/api";
import type { NotificationPrefs, CustomerNotifPrefs } from "@/types";

export const userService = {
  /** Update current user's profile */
  updateProfile: (data: Record<string, string>) =>
    api.put("/api/v1/users/me", data),

  /** Get notification preferences */
  getNotifications: () =>
    api.get<NotificationPrefs | CustomerNotifPrefs>("/api/v1/users/me/notifications"),

  /** Save notification preferences */
  saveNotifications: (prefs: NotificationPrefs | CustomerNotifPrefs) =>
    api.put("/api/v1/users/me/notifications", prefs),

  /** Change password — stays logged in on success */
  changePassword: (currentPassword: string, newPassword: string) =>
    api.post("/api/v1/auth/change-password", { currentPassword, newPassword }),

  /** Deactivate account */
  deactivate: () =>
    api.delete("/api/v1/users/me"),

  /** Upload verification documents */
  uploadDocuments: (startupId: string, formData: FormData) =>
    api.upload(`/api/v1/uploads/documents/${startupId}`, formData),
};
