"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/features/auth/components/auth-provider";
import { signOutAction } from "@/features/auth/actions/auth-actions";

function getInitials(email: string) {
  const local = email.split("@")[0] ?? email;
  const parts = local.split(/[._-]+/).filter(Boolean);
  if (parts.length >= 2) {
    return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  }
  return local.slice(0, 2).toUpperCase();
}

function getDisplayName(email: string) {
  const local = email.split("@")[0] ?? email;
  return local.replace(/[._-]+/g, " ");
}

export function UserMenu() {
  const { user, loading } = useAuth();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [open]);

  if (loading) {
    return (
      <div className="w-9 h-9 rounded-full bg-surface animate-pulse" aria-hidden />
    );
  }

  if (!user) {
    return (
      <Link
        href="/login"
        className="px-5 py-2 rounded-full font-semibold border border-border-strong hover:bg-surface transition-colors text-sm"
      >
        Log in
      </Link>
    );
  }

  const email = user.email ?? "Account";
  const initials = getInitials(email);
  const displayName = getDisplayName(email);
  const isVerified = Boolean(user.email_confirmed_at);

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((value) => !value)}
        aria-expanded={open}
        aria-haspopup="menu"
        aria-label="Open account menu"
        className="w-9 h-9 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center text-xs font-bold text-black ring-2 ring-transparent hover:ring-cyan-400/40 transition-all"
      >
        {initials}
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 mt-2 w-64 rounded-xl border border-border-strong bg-background-secondary shadow-xl shadow-black/20 overflow-hidden z-50"
        >
          <div className="px-4 py-3 border-b border-border">
            <p className="font-medium text-foreground truncate capitalize">{displayName}</p>
            <p className="text-sm text-muted truncate" title={email}>
              {email}
            </p>
            {!isVerified && (
              <p className="text-xs text-amber-400 mt-1">Email not verified</p>
            )}
          </div>

          <div className="p-2">
            {!isVerified && (
              <Link
                href="/verify-email"
                role="menuitem"
                onClick={() => setOpen(false)}
                className="block w-full px-3 py-2 rounded-lg text-sm text-cyan-400 hover:bg-surface transition-colors"
              >
                Verify email
              </Link>
            )}
            <form action={signOutAction}>
              <button
                type="submit"
                role="menuitem"
                className="w-full text-left px-3 py-2 rounded-lg text-sm text-muted hover:bg-surface hover:text-foreground transition-colors"
              >
                Sign out
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
