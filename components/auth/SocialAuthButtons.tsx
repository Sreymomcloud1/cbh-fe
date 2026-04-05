"use client";

/**
 * OAuth entry points — wire URLs when backend exposes /api/v1/auth/google etc.
 */
export function SocialAuthButtons({ disabled = false }: { disabled?: boolean }) {
  return (
    <div className="flex flex-col gap-2">
      <p className="text-center text-[11px] text-[var(--muted-foreground)]">Or continue with (coming soon)</p>
      <div className="grid grid-cols-3 gap-2">
        <button
          type="button"
          disabled={disabled}
          className="rounded-lg border border-[var(--border)] py-2.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] disabled:opacity-50"
          title="Google sign-in will connect to your backend"
        >
          Google
        </button>
        <button
          type="button"
          disabled={disabled}
          className="rounded-lg border border-[var(--border)] py-2.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] disabled:opacity-50"
          title="Telegram sign-in will connect to your backend"
        >
          Telegram
        </button>
        <button
          type="button"
          disabled={disabled}
          className="rounded-lg border border-[var(--border)] py-2.5 text-xs font-medium text-[var(--muted-foreground)] hover:bg-[var(--muted)] disabled:opacity-50"
          title="Facebook sign-in will connect to your backend"
        >
          Facebook
        </button>
      </div>
    </div>
  );
}
