"use client";

import { useActionState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/shared/components/logo";
import { SiteNav } from "@/shared/components/site-nav";
import {
  signInAction,
  signUpAction,
  type AuthActionState,
} from "@/features/auth/actions/auth-actions";

type AuthMode = "login" | "signup";

type AuthFormProps = {
  mode: AuthMode;
};

const initialState: AuthActionState = {};

export function AuthForm({ mode }: AuthFormProps) {
  const searchParams = useSearchParams();
  const redirectTo = searchParams.get("redirect") ?? "/";
  const callbackError = searchParams.get("error");

  const action = mode === "signup" ? signUpAction : signInAction;
  const [state, formAction, isPending] = useActionState(action, {
    ...initialState,
    error:
      callbackError === "auth_callback_failed"
        ? "Email confirmation failed. Try signing in again."
        : undefined,
  });

  const isSignup = mode === "signup";
  const title = isSignup ? "Create Account" : "Welcome Back";
  const subtitle = isSignup
    ? "Sign up with your email to upload and convert music"
    : "Sign in with your email to continue";

  return (
    <div className="min-h-screen bg-background circuit-pattern">
      <SiteNav variant="upload" />
      <main className="pt-28 pb-16 px-6">
        <div className="max-w-md mx-auto">
          <div className="gradient-border rounded-2xl overflow-hidden">
            <div className="bg-background-secondary p-6 md:p-8">
              <div className="flex items-center gap-3 mb-8">
                <Logo size={40} />
                <div>
                  <h1 className="font-semibold font-[family-name:var(--font-orbitron)] text-lg">
                    {title}
                  </h1>
                  <p className="text-xs text-subtle">{subtitle}</p>
                </div>
              </div>

              <form action={formAction} className="space-y-4">
                <input type="hidden" name="redirect" value={redirectTo} />

                <div>
                  <label htmlFor="email" className="block text-sm text-muted mb-1.5">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    className="w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-foreground outline-none focus:border-cyan-500/50 transition-colors"
                    placeholder="you@example.com"
                  />
                </div>

                <div>
                  <label htmlFor="password" className="block text-sm text-muted mb-1.5">
                    Password
                  </label>
                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete={isSignup ? "new-password" : "current-password"}
                    required
                    minLength={6}
                    className="w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-foreground outline-none focus:border-cyan-500/50 transition-colors"
                    placeholder="••••••••"
                  />
                </div>

                {isSignup && (
                  <div>
                    <label
                      htmlFor="confirmPassword"
                      className="block text-sm text-muted mb-1.5"
                    >
                      Confirm password
                    </label>
                    <input
                      id="confirmPassword"
                      name="confirmPassword"
                      type="password"
                      autoComplete="new-password"
                      required
                      minLength={6}
                      className="w-full rounded-xl border border-border-strong bg-surface px-4 py-3 text-foreground outline-none focus:border-cyan-500/50 transition-colors"
                      placeholder="••••••••"
                    />
                  </div>
                )}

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
                  className="w-full btn-gradient py-3.5 rounded-xl font-bold text-black disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isPending
                    ? isSignup
                      ? "Creating account…"
                      : "Signing in…"
                    : isSignup
                      ? "Create Account"
                      : "Sign In"}
                </button>
              </form>

              <p className="text-center text-sm text-muted mt-6">
                {isSignup ? "Already have an account?" : "Don't have an account?"}{" "}
                <Link
                  href={
                    isSignup
                      ? `/login?redirect=${encodeURIComponent(redirectTo)}`
                      : `/signup?redirect=${encodeURIComponent(redirectTo)}`
                  }
                  className="text-cyan-400 hover:text-cyan-300 transition-colors"
                >
                  {isSignup ? "Sign in" : "Sign up"}
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
