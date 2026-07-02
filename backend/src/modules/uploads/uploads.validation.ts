import {
  ALLOWED_AUDIO_EXTENSIONS,
  MAX_UPLOAD_SIZE_BYTES,
} from "../../shared/config/uploads.js";

export function sanitizeFileName(fileName: string): string {
  const base = fileName.split(/[/\\]/).pop() ?? "track";
  return base.replace(/[^\w.\-()+\s]/g, "_").slice(0, 180);
}

export function getExtension(fileName: string): string | null {
  const match = /\.([a-zA-Z0-9]+)$/.exec(fileName);
  return match ? match[1].toLowerCase() : null;
}

export function validateSignUploadInput(input: {
  fileName?: string;
  contentType?: string;
  fileSize?: number;
}): { ok: true; fileName: string; fileSize: number } | { ok: false; error: string } {
  const { fileName, fileSize } = input;

  if (!fileName || typeof fileName !== "string") {
    return { ok: false, error: "fileName is required" };
  }

  if (typeof fileSize !== "number" || fileSize <= 0) {
    return { ok: false, error: "fileSize must be a positive number" };
  }

  if (fileSize > MAX_UPLOAD_SIZE_BYTES) {
    return { ok: false, error: "File exceeds 50MB limit" };
  }

  const extension = getExtension(fileName);
  if (!extension || !ALLOWED_AUDIO_EXTENSIONS.has(extension)) {
    return {
      ok: false,
      error: "Unsupported file type. Allowed: MP3, WAV, FLAC, OGG, M4A, AAC",
    };
  }

  return { ok: true, fileName, fileSize };
}
