"use client";

import { Suspense, useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Logo } from "@/shared/components/logo";
import { SiteNav } from "@/shared/components/site-nav";
import { EffectControls, DEFAULT_SETTINGS } from "@/features/audio/components/effect-controls";
import {
  fetchAuthenticatedPreviewBlobUrl,
  requestServerPreview,
} from "@/features/audio/lib/preview-api";
import type { AudioSettings } from "@/features/audio/lib/audio-settings";

function PreviewContent() {
  const searchParams = useSearchParams();
  const storagePath = searchParams.get("path");
  const fileName = searchParams.get("name") ?? "Uploaded track";

  const audioRef = useRef<HTMLAudioElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const requestIdRef = useRef(0);
  const wasPlayingRef = useRef(false);
  const resumeTimeRef = useRef(0);
  const blobUrlRef = useRef<string | null>(null);

  const [settings, setSettings] = useState<AudioSettings>(DEFAULT_SETTINGS);
  const [activePreset, setActivePreset] = useState("classic");
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  useEffect(() => {
    return () => {
      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
    };
  }, []);

  const generatePreview = useCallback(async () => {
    if (!storagePath) return;

    const requestId = ++requestIdRef.current;
    setIsGenerating(true);
    setErrorMessage(null);

    const audio = audioRef.current;
    if (audio) {
      wasPlayingRef.current = !audio.paused;
      resumeTimeRef.current = audio.currentTime;
      if (wasPlayingRef.current) audio.pause();
    }

    try {
      const result = await requestServerPreview(storagePath, settings);
      if (requestId !== requestIdRef.current) return;

      const blobUrl = await fetchAuthenticatedPreviewBlobUrl(result.previewUrl);
      if (requestId !== requestIdRef.current) {
        URL.revokeObjectURL(blobUrl);
        return;
      }

      if (blobUrlRef.current) {
        URL.revokeObjectURL(blobUrlRef.current);
      }
      blobUrlRef.current = blobUrl;
      setPreviewUrl(blobUrl);

      if (audio) {
        const savedTime = resumeTimeRef.current;
        const shouldResume = wasPlayingRef.current;

        audio.src = blobUrl;
        audio.load();

        await new Promise<void>((resolve) => {
          const seekAndContinue = () => {
            if (Number.isFinite(audio.duration)) {
              audio.currentTime = Math.min(
                savedTime,
                Math.max(0, audio.duration - 0.05),
              );
            }
            resolve();
          };

          if (audio.readyState >= HTMLMediaElement.HAVE_METADATA) {
            seekAndContinue();
          } else {
            audio.addEventListener("loadedmetadata", seekAndContinue, { once: true });
          }
        });

        if (shouldResume) {
          await audio.play().catch(() => undefined);
        }
      }
    } catch (error) {
      if (requestId !== requestIdRef.current) return;
      setErrorMessage(error instanceof Error ? error.message : "Preview failed");
    } finally {
      if (requestId === requestIdRef.current) {
        setIsGenerating(false);
      }
    }
  }, [storagePath, settings]);

  useEffect(() => {
    if (!storagePath) return;

    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      void generatePreview();
    }, 500);

    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [storagePath, settings, generatePreview]);

  const handlePresetChange = (key: string, presetSettings: AudioSettings) => {
    setActivePreset(key);
    setSettings(presetSettings);
  };

  const handleSettingChange = (key: keyof AudioSettings, value: number) => {
    setActivePreset("");
    setSettings((prev) => ({ ...prev, [key]: value }));
  };

  if (!storagePath) {
    return (
      <div className="max-w-xl mx-auto text-center py-20">
        <p className="text-muted mb-6">No uploaded track found.</p>
        <Link href="/upload" className="btn-gradient px-6 py-3 rounded-full font-semibold text-black">
          Upload Music
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto">
      <div className="gradient-border rounded-2xl overflow-hidden">
        <div className="bg-background-secondary p-6 md:p-8">
          <div className="flex items-center gap-3 mb-8">
            <Logo size={40} />
            <div>
              <h1 className="font-semibold font-[family-name:var(--font-orbitron)] text-lg">
                Preview & Tune
              </h1>
              <p className="text-xs text-subtle tracking-widest truncate max-w-xs sm:max-w-md">
                {fileName}
              </p>
            </div>
          </div>

          <div className="glass-card rounded-xl p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm text-muted">Server-generated preview (first 60s)</p>
              {isGenerating && (
                <span className="text-xs text-cyan-400 animate-pulse">Processing…</span>
              )}
            </div>

            <audio
              ref={audioRef}
              controls
              className="w-full"
              preload="none"
            />

            {!previewUrl && !isGenerating && !errorMessage && (
              <p className="text-sm text-subtle mt-3">Generating your first preview…</p>
            )}
          </div>

          {errorMessage && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          <EffectControls
            settings={settings}
            activePreset={activePreset}
            onPresetChange={handlePresetChange}
            onSettingChange={handleSettingChange}
            disabled={isGenerating}
          />

          <p className="text-center text-xs text-subtle mt-8">
            Effects are processed on the server • Adjust sliders to compare previews
          </p>
        </div>
      </div>
    </div>
  );
}

export function AudioPreviewPage() {
  return (
    <div className="min-h-screen bg-background circuit-pattern">
      <SiteNav variant="upload" />
      <main className="pt-28 pb-16 px-6">
        <Suspense
          fallback={
            <div className="max-w-3xl mx-auto text-center text-muted py-20">
              Loading preview…
            </div>
          }
        >
          <PreviewContent />
        </Suspense>
      </main>
    </div>
  );
}
