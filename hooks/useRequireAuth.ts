"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/lib/auth-context";

/**
 * Redirects to /dashboard if the user is not authenticated.
 * Returns { user, isLoggedIn, loading } for convenience.
 */
export function useRequireAuth(redirectTo = "/dashboard") {
  const { user, isLoggedIn, loading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !isLoggedIn) {
      router.push(redirectTo);
    }
  }, [loading, isLoggedIn, redirectTo, router]);

  return { user, isLoggedIn, loading };
}
