export type AudioSettings = {
  rotationSpeed: number;
  intensity: number;
  reverb: number;
  bassBoost: number;
  height: number;
};

export type PreviewResult = {
  previewUrl: string;
  durationSeconds: number;
  cached: boolean;
};
