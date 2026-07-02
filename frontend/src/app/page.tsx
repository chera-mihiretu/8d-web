"use client";

import { SiteNav } from "@/shared/components/site-nav";
import { useAuth, isEmailVerified } from "@/features/auth";
import { UserMusicLibrary } from "@/features/library";
import { LandingMarketing } from "@/features/landing";

export default function Home() {
  const { user, loading } = useAuth();
  const isLoggedIn = Boolean(user && isEmailVerified(user));

  return (
    <div className="min-h-screen bg-background circuit-pattern">
      <SiteNav />

      {isLoggedIn ? (
        <UserMusicLibrary />
      ) : loading ? null : (
        <LandingMarketing />
      )}
    </div>
  );
}
