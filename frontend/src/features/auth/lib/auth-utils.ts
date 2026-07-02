import type { User } from "@supabase/supabase-js";

export function isEmailVerified(user: User | null | undefined) {
  return Boolean(user?.email_confirmed_at);
}

export const PROTECTED_PREFIXES = ["/upload", "/preview"];

export function isProtectedPath(pathname: string) {
  return PROTECTED_PREFIXES.some(
    (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`),
  );
}

export const AUTH_PATHS = new Set(["/login", "/signup", "/verify-email"]);
