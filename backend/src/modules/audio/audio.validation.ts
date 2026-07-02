import type { AudioSettings } from "./audio.types.js";

const SETTING_KEYS = [
  "rotationSpeed",
  "intensity",
  "reverb",
  "bassBoost",
  "height",
] as const;

export function parseAudioSettings(raw: unknown): AudioSettings | null {
  if (!raw || typeof raw !== "object") return null;

  const settings = raw as Record<string, unknown>;

  for (const key of SETTING_KEYS) {
    if (typeof settings[key] !== "number" || Number.isNaN(settings[key])) {
      return null;
    }
  }

  return {
    rotationSpeed: settings.rotationSpeed as number,
    intensity: settings.intensity as number,
    reverb: settings.reverb as number,
    bassBoost: settings.bassBoost as number,
    height: settings.height as number,
  };
}

export function isValidCacheKey(cacheKey: string) {
  return /^[a-f0-9]{64}$/.test(cacheKey);
}
