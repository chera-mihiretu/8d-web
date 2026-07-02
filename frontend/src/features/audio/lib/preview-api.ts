import type { AudioSettings } from "../lib/audio-settings";
import { apiFetch, getAccessToken, getApiUrl } from "@/shared/lib/api";

export type PreviewResponse = {
  previewUrl: string;
  durationSeconds: number;
  cached: boolean;
};

export function getPreviewStreamUrl(previewUrl: string) {
  if (previewUrl.startsWith("http")) return previewUrl;
  return getApiUrl(previewUrl);
}

export async function fetchAuthenticatedPreviewBlobUrl(
  previewUrl: string,
): Promise<string> {
  const accessToken = await getAccessToken();
  const response = await fetch(getPreviewStreamUrl(previewUrl), {
    headers: { Authorization: `Bearer ${accessToken}` },
  });

  if (!response.ok) {
    const payload = (await response.json().catch(() => null)) as { error?: string } | null;
    throw new Error(payload?.error ?? "Failed to load preview audio");
  }

  const blob = await response.blob();
  return URL.createObjectURL(blob);
}

export async function requestServerPreview(
  storagePath: string,
  settings: AudioSettings,
): Promise<PreviewResponse> {
  return apiFetch<PreviewResponse>("/api/audio/preview", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ path: storagePath, settings }),
  });
}
