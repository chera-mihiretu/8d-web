"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useActionState } from "react";
import { Logo } from "@/shared/components/logo";
import { SiteNav } from "@/shared/components/site-nav";
import { resendVerificationAction, type AuthActionState } from "@/features/auth";

function VerifyEmailContent() {
  const searchParams = useSearchParams();
  const emailFromQuery = searchParams.get("email") ?? "";
  const [state, formAction, isPending] = useActionState<AuthActionState, FormData>(
    resendVerificationAction,
    {},
  );

  return (
    <div className="max-w-md mx-auto">
      <div className="gradient-border rounded-2xl overflow-hidden">
        <div className="bg-background-secondary p-6 md:p-8 text-center">
          <div className="flex justify-center mb-6">
            <Logo size={48} />
          </div>

          <h1 className="font-[family-name:var(--font-orbitron)] text-xl font-bold mb-3">
            Verify Your Email
          </h1>
          <p className="text-muted text-sm mb-6">
            Your account is created but not active yet. Open the verification link we sent to your
            email, then sign in to upload and convert music.
          </p>

          <form action={formAction} className="space-y-4 text-left">
            <div>
              <label htmlFor="email" className="block text-sm text-muted mb-1.5">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                required
                defaultValue={emailFromQuery}
                className="w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-foreground outline-none focus:border-cyan-500/50 transition-colors"
                placeholder="you@example.com"
              />
            </div>

            {state.error && (
              <div className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {state.error}
              </div>
            )}

            {state.message && (
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3 text-sm text-cyan-200">
                {state.message}
              </div>
            )}

            <button
              type="submit"
              disabled={isPending}
              className="w-full btn-gradient py-3 rounded-xl font-bold text-black disabled:opacity-50"
            >
              {isPending ? "Sending…" : "Resend verification email"}
            </button>
          </form>

          <p className="text-sm text-muted mt-6">
            Already verified?{" "}
            <Link href="/login" className="text-cyan-400 hover:text-cyan-300 transition-colors">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

export default function VerifyEmailPage() {
  return (
    <div className="min-h-screen bg-background circuit-pattern">
      <SiteNav variant="upload" />
      <main className="pt-28 pb-16 px-6">
        <Suspense fallback={<div className="max-w-md mx-auto text-center text-muted">Loading…</div>}>
          <VerifyEmailContent />
        </Suspense>
      </main>
    </div>
  );
}
