export type AudioSettings = {
  rotationSpeed: number;
  intensity: number;
  reverb: number;
  bassBoost: number;
  height: number;
};

export type PresetDefinition = AudioSettings & {
  label: string;
  emoji: string;
};

export const DEFAULT_SETTINGS: AudioSettings = {
  rotationSpeed: 1.0,
  intensity: 80,
  reverb: 30,
  bassBoost: 20,
  height: 30,
};

export const PRESETS: Record<string, PresetDefinition> = {
  subtle: {
    label: "Subtle",
    emoji: "🌊",
    rotationSpeed: 0.5,
    intensity: 40,
    reverb: 20,
    bassBoost: 10,
    height: 10,
  },
  classic: {
    label: "Classic",
    emoji: "🎵",
    rotationSpeed: 1.0,
    intensity: 80,
    reverb: 30,
    bassBoost: 20,
    height: 30,
  },
  intense: {
    label: "Intense",
    emoji: "🔥",
    rotationSpeed: 1.8,
    intensity: 100,
    reverb: 40,
    bassBoost: 40,
    height: 50,
  },
  concert: {
    label: "Concert",
    emoji: "🎤",
    rotationSpeed: 0.7,
    intensity: 60,
    reverb: 70,
    bassBoost: 30,
    height: 20,
  },
};

export const SLIDER_CONFIG = [
  { key: "rotationSpeed" as const, label: "Rotation Speed", max: 3, step: 0.1, suffix: "x" },
  { key: "intensity" as const, label: "Intensity", max: 100, step: 1, suffix: "%" },
  { key: "reverb" as const, label: "Reverb", max: 100, step: 1, suffix: "%" },
  { key: "bassBoost" as const, label: "Bass Boost", max: 100, step: 1, suffix: "%" },
  { key: "height" as const, label: "3D Height", max: 100, step: 1, suffix: "%" },
];

export function formatSettingValue(
  key: keyof AudioSettings,
  value: number,
  suffix: string,
): string {
  if (suffix === "x") return `${value.toFixed(1)}${suffix}`;
  return `${Math.round(value)}${suffix}`;
}
