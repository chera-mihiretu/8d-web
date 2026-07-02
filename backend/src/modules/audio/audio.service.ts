import { mkdtemp, rm, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import { isUserStoragePath } from "../auth/auth.service.js";
import { createSupabaseAdmin, uploadsBucket } from "../../shared/lib/supabase.js";
import type { AudioSettings, PreviewResult } from "./audio.types.js";
import {
  ensureCacheDir,
  generatePreviewFile,
  getCachedPreviewPath,
  getPreviewCacheKey,
  previewFileExists,
} from "./preview.processor.js";

export async function generatePreview(
  userId: string,
  storagePath: string,
  settings: AudioSettings,
): Promise<PreviewResult> {
  if (!isUserStoragePath(storagePath, userId)) {
    throw new Error("Invalid storage path");
  }

  await ensureCacheDir();
  const cacheKey = getPreviewCacheKey(storagePath, settings);
  const cachedPath = getCachedPreviewPath(cacheKey);

  if (!(await previewFileExists(cachedPath))) {
    let tempDir: string | null = null;

    try {
      const supabase = createSupabaseAdmin();
      const { data, error } = await supabase.storage
        .from(uploadsBucket)
        .download(storagePath);

      if (error || !data) {
        throw new Error(error?.message ?? "Uploaded file not found");
      }

      tempDir = await mkdtemp(path.join(os.tmpdir(), "8d-audio-input-"));
      const inputPath = path.join(tempDir, "source.bin");
      await writeFile(inputPath, Buffer.from(await data.arrayBuffer()));
      await generatePreviewFile(inputPath, settings, cachedPath);
    } finally {
      if (tempDir) {
        await rm(tempDir, { recursive: true, force: true });
      }
    }
  }

  return {
    previewUrl: `/api/audio/preview/stream/${cacheKey}`,
    durationSeconds: 60,
    cached: true,
  };
}

export {
  ensureCacheDir,
  generatePreviewFile,
  getCachedPreviewPath,
  getPreviewCacheKey,
  previewFileExists,
  createPreviewReadStream,
} from "./preview.processor.js";
