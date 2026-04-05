import { api } from "@/lib/api";

export interface BuyerBadge {
  id: string;
  label: string;
  description?: string;
  earnedAt?: string;
}

export interface BuyerRewards {
  points: number;
  pointsToNextDiscount?: number;
  discountPercentNext?: number;
  badges: BuyerBadge[];
  activity: {
    requestsSubmitted: number;
    purchasesCompleted: number;
    meetingsScheduled: number;
    feedbackGiven: number;
  };
}

export interface LeaderboardEntry {
  rank: number;
  name: string;
  points: number;
  badge?: string;
}

export const buyerService = {
  rewards: () => api.get<BuyerRewards>("/api/v1/buyers/me/rewards"),

  /** Receipt / proof image — multipart */
  submitPurchaseProof: (formData: FormData) =>
    api.upload("/api/v1/buyers/me/purchase-proofs", formData),

  submitFeedback: (payload: {
    startupId: string;
    rating: number;
    comment?: string;
  }) => api.post("/api/v1/buyers/me/feedback", payload),

  leaderboard: (limit = 20) =>
    api.get<LeaderboardEntry[]>(`/api/v1/buyers/leaderboard?limit=${limit}`),
};
