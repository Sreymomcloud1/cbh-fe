"use client";
import { useState } from "react";
import { userService } from "@/services/userService";

interface PasswordForm {
  current: string;
  next: string;
  confirm: string;
}

const INITIAL: PasswordForm = { current: "", next: "", confirm: "" };

/**
 * Encapsulates the change-password form state and submission logic.
 * Stays logged in on success — no redirect.
 */
export function usePasswordChange() {
  const [form, setForm] = useState<PasswordForm>(INITIAL);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  function setField(key: keyof PasswordForm, value: string) {
    setForm((f) => ({ ...f, [key]: value }));
    setError("");
    setSuccess("");
  }

  async function submit() {
    setError("");
    setSuccess("");

    if (form.next.length < 8) {
      setError("New password must be at least 8 characters.");
      return;
    }
    if (form.next !== form.confirm) {
      setError("Passwords do not match.");
      return;
    }

    setLoading(true);
    const res = await userService.changePassword(form.current, form.next);
    setLoading(false);

    if (res.success) {
      setSuccess("Password changed successfully!");
      setForm(INITIAL);
    } else {
      const msg = res.message ?? "";
      if (
        msg.toLowerCase().includes("incorrect") ||
        msg.toLowerCase().includes("wrong") ||
        msg.toLowerCase().includes("current")
      ) {
        setError("Incorrect password. Please check your current password and try again.");
      } else {
        setError(msg || "Failed to change password. Please try again.");
      }
    }
  }

  return { form, setField, error, success, loading, submit };
}
