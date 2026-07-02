"use client";

import {
  DEFAULT_SETTINGS,
  formatSettingValue,
  PRESETS,
  SLIDER_CONFIG,
  type AudioSettings,
} from "@/features/audio/lib/audio-settings";

type EffectControlsProps = {
  settings: AudioSettings;
  activePreset: string;
  onPresetChange: (key: string, settings: AudioSettings) => void;
  onSettingChange: (key: keyof AudioSettings, value: number) => void;
  disabled?: boolean;
};

export function EffectControls({
  settings,
  activePreset,
  onPresetChange,
  onSettingChange,
  disabled = false,
}: EffectControlsProps) {
  return (
    <div className={disabled ? "opacity-60 pointer-events-none" : ""}>
      <div className="mb-6">
        <p className="text-sm text-muted mb-3">Presets</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {Object.entries(PRESETS).map(([key, preset]) => (
            <button
              key={key}
              type="button"
              onClick={() =>
                onPresetChange(key, {
                  rotationSpeed: preset.rotationSpeed,
                  intensity: preset.intensity,
                  reverb: preset.reverb,
                  bassBoost: preset.bassBoost,
                  height: preset.height,
                })
              }
              className={`py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                activePreset === key
                  ? "bg-gradient-to-br from-cyan-500/20 to-purple-500/20 border border-cyan-500/40 text-foreground"
                  : "bg-surface border border-border hover:bg-surface-hover text-muted"
              }`}
            >
              <span className="mr-1">{preset.emoji}</span>
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-5">
        {SLIDER_CONFIG.map((slider) => (
          <div key={slider.key}>
            <div className="flex justify-between text-sm mb-1.5">
              <span className="text-muted">{slider.label}</span>
              <span className="text-cyan-400">
                {formatSettingValue(slider.key, settings[slider.key], slider.suffix)}
              </span>
            </div>
            <div className="relative h-2 bg-surface-hover rounded-full overflow-hidden">
              <div
                className="absolute inset-y-0 left-0 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-full transition-all duration-200"
                style={{ width: `${(settings[slider.key] / slider.max) * 100}%` }}
              />
              <input
                type="range"
                min={0}
                max={slider.max}
                step={slider.step}
                value={settings[slider.key]}
                onChange={(e) => onSettingChange(slider.key, parseFloat(e.target.value))}
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export { DEFAULT_SETTINGS };
