import * as tus from "tus-js-client";

import { createClient } from "@/shared/lib/supabase/client";

export type PresignResponse = {
  bucket: string;
  path: string;
  token: string;
  signedUrl: string;
  contentType: string;
};

export type UploadProgress = {
  bytesUploaded: number;
  bytesTotal: number;
  percentage: number;
};

export type PendingUpload = {
  fileKey: string;
  fileName: string;
  fileSize: number;
  presign: PresignResponse;
};

const PENDING_UPLOAD_KEY = "8d-audio-pending-upload";

export function getFileKey(file: File): string {
  return `${file.name}:${file.size}:${file.lastModified}`;
}

export function loadPendingUpload(file: File): PendingUpload | null {
  if (typeof window === "undefined") return null;

  try {
    const raw = sessionStorage.getItem(PENDING_UPLOAD_KEY);
    if (!raw) return null;

    const pending = JSON.parse(raw) as PendingUpload;
    if (pending.fileKey !== getFileKey(file)) return null;

    return pending;
  } catch {
    return null;
  }
}

export function savePendingUpload(pending: PendingUpload) {
  sessionStorage.setItem(PENDING_UPLOAD_KEY, JSON.stringify(pending));
}

export function clearPendingUpload() {
  sessionStorage.removeItem(PENDING_UPLOAD_KEY);
}

type StartUploadOptions = {
  file: File;
  presign: PresignResponse;
  onProgress: (progress: UploadProgress) => void;
  onSuccess: (result: { path: string; bucket: string }) => void;
  onError: (error: Error) => void;
};

type UploadController = {
  start: () => Promise<void>;
  pause: () => void;
  resume: () => void;
  abort: () => void;
};

const CHUNK_SIZE = 6 * 1024 * 1024;

function getSupabaseUrl() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!url) throw new Error("NEXT_PUBLIC_SUPABASE_URL is not configured");
  return url.replace(/\/$/, "");
}

function getSupabaseAnonKey() {
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!key) throw new Error("NEXT_PUBLIC_SUPABASE_ANON_KEY is not configured");
  return key;
}

export async function requestPresignedUpload(
  file: File,
): Promise<PresignResponse> {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3030";
  const supabase = createClient();
  const { data: { session } } = await supabase.auth.getSession();
  const accessToken = session?.access_token;

  if (!accessToken) {
    throw new Error("You must be signed in to upload music");
  }

  const response = await fetch(`${apiUrl}/api/uploads/sign`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${accessToken}`,
    },
    body: JSON.stringify({
      fileName: file.name,
      contentType: file.type || "application/octet-stream",
      fileSize: file.size,
    }),
  });

  const payload = (await response.json()) as PresignResponse & { error?: string };

  if (!response.ok) {
    throw new Error(payload.error ?? "Failed to request upload URL");
  }

  return payload;
}

export function createResumableUpload({
  file,
  presign,
  onProgress,
  onSuccess,
  onError,
}: StartUploadOptions): UploadController {
  const supabaseUrl = getSupabaseUrl();
  const supabase = createClient();

  let upload: tus.Upload | null = null;
  let accessToken: string | null = null;

  const buildUpload = async () => {
    const { data: { session } } = await supabase.auth.getSession();
    accessToken = session?.access_token ?? null;

    if (!accessToken) {
      throw new Error("You must be signed in to upload music");
    }

    return new tus.Upload(file, {
      endpoint: `${supabaseUrl}/storage/v1/upload/resumable/sign`,
      retryDelays: [0, 1000, 3000, 5000, 10000],
      headers: {
        apikey: getSupabaseAnonKey(),
        authorization: `Bearer ${accessToken}`,
        "x-signature": presign.token,
      },
      uploadDataDuringCreation: true,
      removeFingerprintOnSuccess: true,
      chunkSize: CHUNK_SIZE,
      metadata: {
        bucketName: presign.bucket,
        objectName: presign.path,
        contentType: presign.contentType || file.type || "application/octet-stream",
        cacheControl: "3600",
      },
      onError: (error) => onError(error),
      onProgress: (bytesUploaded, bytesTotal) => {
        onProgress({
          bytesUploaded,
          bytesTotal,
          percentage: bytesTotal > 0 ? (bytesUploaded / bytesTotal) * 100 : 0,
        });
      },
      onSuccess: () => {
        clearPendingUpload();
        onSuccess({ path: presign.path, bucket: presign.bucket });
      },
    });
  };

  return {
    start: async () => {
      try {
        upload = await buildUpload();
        const previousUploads = await upload.findPreviousUploads();
        if (previousUploads.length > 0) {
          upload.resumeFromPreviousUpload(previousUploads[0]);
        }
        upload.start();
      } catch (error) {
        onError(error instanceof Error ? error : new Error("Upload failed"));
      }
    },
    pause: () => {
      upload?.abort(false);
    },
    resume: () => {
      upload?.start();
    },
    abort: () => {
      upload?.abort(true);
      upload = null;
    },
  };
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}
