import { createHash } from "node:crypto";
import { spawn } from "node:child_process";
import { createReadStream, createWriteStream, promises as fs } from "node:fs";
import os from "node:os";
import path from "node:path";
import { pipeline } from "node:stream/promises";
import type { Readable } from "node:stream";

export type AudioSettings = {
  rotationSpeed: number;
  intensity: number;
  reverb: number;
  bassBoost: number;
  height: number;
};

const PREVIEW_SECONDS = 60;
const CACHE_DIR = path.join(os.tmpdir(), "8d-audio-previews");

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

export function buildFilterGraph(settings: AudioSettings): string {
  const hz = clamp(settings.rotationSpeed * 0.5, 0.05, 2.5);
  const amount = clamp(settings.intensity / 100, 0.1, 1);
  const reverbMix = clamp(settings.reverb / 100, 0, 1);
  const bassGain = clamp((settings.bassBoost / 100) * 12, 0, 12);
  const heightMod = clamp(settings.height / 100, 0, 1);

  const filters = [
    `apulsator=mode=sine:amount=${amount.toFixed(3)}:hz=${hz.toFixed(3)}`,
  ];

  if (reverbMix > 0.01) {
    const delay = Math.round(40 + reverbMix * 180);
    const decay = (0.15 + reverbMix * 0.35).toFixed(3);
    filters.push(`aecho=0.8:0.88:${delay}:${decay}`);
  }

  if (bassGain > 0.1) {
    filters.push(`bass=g=${bassGain.toFixed(1)}`);
  }

  if (heightMod > 0.01) {
    filters.push(
      `vibrato=f=${(0.4 + heightMod * 2).toFixed(2)}:d=${(heightMod * 0.25).toFixed(3)}`,
    );
  }

  filters.push("alimiter=limit=0.95");
  return filters.join(",");
}

export function getPreviewCacheKey(
  storagePath: string,
  settings: AudioSettings,
): string {
  return createHash("sha256")
    .update(storagePath)
    .update(JSON.stringify(settings))
    .digest("hex");
}

export async function ensureCacheDir() {
  await fs.mkdir(CACHE_DIR, { recursive: true });
}

export function getCachedPreviewPath(cacheKey: string) {
  return path.join(CACHE_DIR, `${cacheKey}.mp3`);
}

export async function writeStreamToFile(
  stream: Readable,
  destination: string,
) {
  await pipeline(stream, createWriteStream(destination));
}

async function runFfmpeg(inputPath: string, outputPath: string, filter: string) {
  await new Promise<void>((resolve, reject) => {
    const args = [
      "-y",
      "-i",
      inputPath,
      "-t",
      String(PREVIEW_SECONDS),
      "-af",
      filter,
      "-codec:a",
      "libmp3lame",
      "-qscale:a",
      "4",
      outputPath,
    ];

    const process = spawn("ffmpeg", args, { stdio: ["ignore", "ignore", "pipe"] });
    let stderr = "";

    process.stderr.on("data", (chunk) => {
      stderr += chunk.toString();
    });

    process.on("error", (error) => {
      reject(new Error(`Failed to start ffmpeg: ${error.message}`));
    });

    process.on("close", (code) => {
      if (code === 0) {
        resolve();
        return;
      }
      reject(new Error(stderr.trim() || `ffmpeg exited with code ${code}`));
    });
  });
}

export async function generatePreviewFile(
  inputPath: string,
  settings: AudioSettings,
  outputPath: string,
) {
  const filter = buildFilterGraph(settings);
  await runFfmpeg(inputPath, outputPath, filter);
}

export async function previewFileExists(outputPath: string) {
  try {
    await fs.access(outputPath);
    return true;
  } catch {
    return false;
  }
}

export function createPreviewReadStream(outputPath: string) {
  return createReadStream(outputPath);
}
