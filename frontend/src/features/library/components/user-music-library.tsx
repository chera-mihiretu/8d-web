"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useAuth } from "@/features/auth/components/auth-provider";
import { fetchUserUploads, type UserUpload } from "@/features/library/lib/library-api";
import { formatBytes } from "@/features/upload/lib/upload-client";
import { isEmailVerified } from "@/features/auth/lib/auth-utils";

function formatUploadDate(iso: string) {
  return new Intl.DateTimeFormat(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(iso));
}

export function UserMusicLibrary() {
  const { user, loading: authLoading } = useAuth();
  const [uploads, setUploads] = useState<UserUpload[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadUploads = useCallback(async () => {
    if (!user || !isEmailVerified(user)) return;

    setLoading(true);
    setError(null);

    try {
      const items = await fetchUserUploads();
      setUploads(items);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to load your music");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadUploads();
  }, [loadUploads]);

  if (authLoading) {
    return (
      <section className="pt-28 pb-12 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="h-8 w-48 bg-surface rounded-lg animate-pulse mb-8" />
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-surface rounded-xl animate-pulse" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  if (!user || !isEmailVerified(user)) {
    return null;
  }

  return (
    <section id="my-music" className="pt-28 pb-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
          <div>
            <p className="text-cyan-400 text-sm tracking-widest uppercase mb-2">Your library</p>
            <h1 className="font-[family-name:var(--font-orbitron)] text-3xl md:text-4xl font-bold">
              My{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Music
              </span>
            </h1>
            <p className="text-muted mt-2">
              All tracks you&apos;ve uploaded. Open any track to tune 8D effects and preview.
            </p>
          </div>
          <Link
            href="/upload"
            className="btn-gradient px-6 py-3 rounded-full font-semibold text-black shine-effect inline-flex items-center justify-center gap-2 shrink-0"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            Upload New Track
          </Link>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}

        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-20 bg-surface rounded-xl animate-pulse" />
            ))}
          </div>
        ) : uploads.length === 0 ? (
          <div className="gradient-border rounded-2xl overflow-hidden">
            <div className="bg-background-secondary p-10 text-center">
              <div className="w-16 h-16 rounded-full bg-cyan-500/20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
              </div>
              <p className="font-medium mb-2">No uploads yet</p>
              <p className="text-muted text-sm mb-6">
                Upload your first track to start converting it to 8D audio.
              </p>
              <Link
                href="/upload"
                className="btn-gradient px-6 py-3 rounded-full font-semibold text-black inline-flex"
              >
                Upload Music
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {uploads.map((upload) => (
              <Link
                key={upload.path}
                href={`/preview?path=${encodeURIComponent(upload.path)}&name=${encodeURIComponent(upload.fileName)}`}
                className="group block glass-card rounded-xl p-4 md:p-5 border border-border hover:border-cyan-500/30 transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </div>

                  <div className="flex-1 min-w-0">
                    <p className="font-medium truncate group-hover:text-cyan-400 transition-colors">
                      {upload.fileName}
                    </p>
                    <p className="text-sm text-muted">
                      {formatUploadDate(upload.uploadedAt)}
                      {upload.size ? ` · ${formatBytes(upload.size)}` : ""}
                    </p>
                  </div>

                  <span className="hidden sm:inline text-sm text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    Tune & Preview →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
