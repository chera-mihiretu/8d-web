"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { createClient } from "@/shared/lib/supabase/server";
import { isEmailVerified } from "@/features/auth/lib/auth-utils";

export type AuthActionState = {
  error?: string;
  message?: string;
};

function getOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");
  if (configured) return configured;
  return "http://localhost:3000";
}

async function getRequestOrigin() {
  const headerList = await headers();
  const host = headerList.get("x-forwarded-host") ?? headerList.get("host");
  const protocol = headerList.get("x-forwarded-proto") ?? "http";

  if (host) {
    return `${protocol}://${host}`;
  }

  return getOrigin();
}

function getRedirectTarget(formData: FormData) {
  const redirectTo = String(formData.get("redirect") ?? "/");
  return redirectTo.startsWith("/") ? redirectTo : "/";
}

export async function signInAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const redirectTo = getRedirectTarget(formData);

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  const supabase = await createClient();
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });

  if (error) {
    const message = error.message.toLowerCase();
    if (message.includes("email not confirmed") || message.includes("not verified")) {
      return {
        error: "Please verify your email before signing in. Check your inbox for the confirmation link.",
      };
    }
    return { error: error.message };
  }

  if (!isEmailVerified(data.user)) {
    await supabase.auth.signOut();
    return {
      error: "Please verify your email before signing in. Check your inbox for the confirmation link.",
    };
  }

  redirect(redirectTo);
}

export async function signUpAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const confirmPassword = String(formData.get("confirmPassword") ?? "");
  const redirectTo = getRedirectTarget(formData);

  if (!email || !password) {
    return { error: "Email and password are required" };
  }

  if (password.length < 6) {
    return { error: "Password must be at least 6 characters" };
  }

  if (password !== confirmPassword) {
    return { error: "Passwords do not match" };
  }

  const supabase = await createClient();
  const origin = await getRequestOrigin();

  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback?redirect=${encodeURIComponent(redirectTo)}`,
    },
  });

  if (error) {
    if (error.message.toLowerCase().includes("rate limit")) {
      return {
        error: "Too many emails sent. Wait a few minutes and try again.",
      };
    }
    return { error: error.message };
  }

  if (data.session && isEmailVerified(data.user)) {
    redirect(redirectTo);
  }

  redirect(`/verify-email?email=${encodeURIComponent(email)}`);
}

export async function resendVerificationAction(
  _prevState: AuthActionState,
  formData: FormData,
): Promise<AuthActionState> {
  const email = String(formData.get("email") ?? "").trim();

  if (!email) {
    return { error: "Email is required" };
  }

  const supabase = await createClient();
  const origin = await getRequestOrigin();

  const { error } = await supabase.auth.resend({
    type: "signup",
    email,
    options: {
      emailRedirectTo: `${origin}/auth/callback?redirect=${encodeURIComponent("/upload")}`,
    },
  });

  if (error) {
    if (error.message.toLowerCase().includes("rate limit")) {
      return { error: "Too many emails sent. Wait a few minutes and try again." };
    }
    return { error: error.message };
  }

  return { message: "Verification email sent. Check your inbox." };
}

export async function signOutAction() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  redirect("/login");
}
