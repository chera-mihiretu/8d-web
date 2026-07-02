"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Logo } from "@/shared/components/logo";
import {
  clearPendingUpload,
  createResumableUpload,
  formatBytes,
  loadPendingUpload,
  requestPresignedUpload,
  savePendingUpload,
  type UploadProgress,
} from "@/features/upload/lib/upload-client";

type Stage = "idle" | "selected" | "uploading" | "error";

type UploadController = ReturnType<typeof createResumableUpload>;

const ACCEPTED_TYPES = ".mp3,.wav,.flac,.ogg,.m4a,.aac";
const MAX_SIZE_MB = 50;

export function UploadConverter() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const uploadControllerRef = useRef<UploadController | null>(null);
  const selectedFileRef = useRef<File | null>(null);

  const [stage, setStage] = useState<Stage>("idle");
  const [fileName, setFileName] = useState<string | null>(null);
  const [fileSize, setFileSize] = useState<number | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<UploadProgress | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [pendingResume, setPendingResume] = useState<ReturnType<typeof loadPendingUpload>>(null);

  useEffect(() => {
    return () => {
      uploadControllerRef.current?.abort();
    };
  }, []);

  const handleFile = (file: File | null) => {
    if (!file) return;

    if (file.size > MAX_SIZE_MB * 1024 * 1024) {
      setErrorMessage(`File must be under ${MAX_SIZE_MB}MB`);
      setStage("error");
      return;
    }

    uploadControllerRef.current?.abort();
    uploadControllerRef.current = null;
    selectedFileRef.current = file;
    setFileName(file.name);
    setFileSize(file.size);
    setUploadProgress(null);
    setErrorMessage(null);
    setIsPaused(false);
    setPendingResume(loadPendingUpload(file));
    setStage("selected");
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFile(e.target.files?.[0] ?? null);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    handleFile(e.dataTransfer.files[0] ?? null);
  };

  const startUpload = async (presign: Awaited<ReturnType<typeof requestPresignedUpload>>) => {
    const file = selectedFileRef.current;
    if (!file) return;

    setStage("uploading");
    setIsPaused(false);
    setErrorMessage(null);
    setUploadProgress({ bytesUploaded: 0, bytesTotal: file.size, percentage: 0 });

    savePendingUpload({
      fileKey: `${file.name}:${file.size}:${file.lastModified}`,
      fileName: file.name,
      fileSize: file.size,
      presign,
    });

    const controller = createResumableUpload({
      file,
      presign,
      onProgress: setUploadProgress,
      onSuccess: ({ path }) => {
        uploadControllerRef.current = null;
        clearPendingUpload();
        router.push(
          `/preview?path=${encodeURIComponent(path)}&name=${encodeURIComponent(file.name)}`,
        );
      },
      onError: (error) => {
        uploadControllerRef.current = null;
        setErrorMessage(error.message || "Upload failed");
        setStage("error");
        setIsPaused(false);
      },
    });

    uploadControllerRef.current = controller;
    await controller.start();
  };

  const handleUpload = async () => {
    const file = selectedFileRef.current;
    if (!file || stage === "uploading") return;

    try {
      const presign = await requestPresignedUpload(file);
      await startUpload(presign);
    } catch (error) {
      uploadControllerRef.current = null;
      setErrorMessage(error instanceof Error ? error.message : "Upload failed");
      setStage("error");
    }
  };

  const handleContinueUpload = async () => {
    const file = selectedFileRef.current;
    if (!file || !pendingResume) return;

    try {
      await startUpload(pendingResume.presign);
    } catch (error) {
      uploadControllerRef.current = null;
      setErrorMessage(error instanceof Error ? error.message : "Upload failed");
      setStage("error");
    }
  };

  const handlePause = () => {
    uploadControllerRef.current?.pause();
    setIsPaused(true);
  };

  const handleResume = () => {
    uploadControllerRef.current?.resume();
    setIsPaused(false);
  };

  const handleReset = () => {
    uploadControllerRef.current?.abort();
    uploadControllerRef.current = null;
    selectedFileRef.current = null;
    setStage("idle");
    setFileName(null);
    setFileSize(null);
    setUploadProgress(null);
    setErrorMessage(null);
    setIsPaused(false);
    setPendingResume(null);
    clearPendingUpload();
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="gradient-border rounded-2xl overflow-hidden">
        <div className="bg-background-secondary p-6 md:p-8">
          <div className="flex items-center gap-3 mb-8">
            <Logo size={40} />
            <div>
              <h1 className="font-semibold font-[family-name:var(--font-orbitron)] text-lg">
                Upload Music
              </h1>
              <p className="text-xs text-subtle tracking-widest">
                STEP 1 OF 2
              </p>
            </div>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept={ACCEPTED_TYPES}
            onChange={handleInputChange}
            className="hidden"
          />

          {(stage === "idle" || stage === "selected" || stage === "error") && (
            <div
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && fileInputRef.current?.click()}
              onClick={() => fileInputRef.current?.click()}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={handleDrop}
              className={`w-full border-2 border-dashed rounded-xl p-10 mb-8 transition-all cursor-pointer ${
                isDragging
                  ? "border-cyan-400 bg-cyan-500/10"
                  : "border-cyan-500/30 hover:border-cyan-500/50 hover:bg-cyan-500/5"
              }`}
            >
              <div className="flex flex-col items-center gap-3">
                <div className="w-16 h-16 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center">
                  <svg className="w-8 h-8 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                {fileName ? (
                  <>
                    <p className="font-medium text-foreground">{fileName}</p>
                    {fileSize !== null && (
                      <p className="text-sm text-muted">{formatBytes(fileSize)}</p>
                    )}
                    <p className="text-sm text-muted">Click or drop to replace</p>
                  </>
                ) : (
                  <>
                    <p className="font-medium text-foreground">Drop your music here</p>
                    <p className="text-sm text-muted">or click to browse</p>
                    <p className="text-xs text-subtle">MP3, WAV, FLAC, OGG, M4A, AAC • up to {MAX_SIZE_MB}MB</p>
                  </>
                )}
              </div>
            </div>
          )}

          {stage === "error" && errorMessage && (
            <div className="mb-6 rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {errorMessage}
            </div>
          )}

          {stage === "uploading" && uploadProgress && (
            <div className="glass-card rounded-xl p-8 mb-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                  <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">{fileName}</p>
                  <p className="text-sm text-cyan-400">
                    {isPaused ? "Upload paused" : "Uploading to storage…"}
                  </p>
                </div>
                <span className="text-sm font-medium text-cyan-400">
                  {uploadProgress.percentage.toFixed(0)}%
                </span>
              </div>

              <div className="w-full h-2 bg-surface-hover rounded-full overflow-hidden mb-2">
                <div
                  className="h-full bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full transition-all duration-200"
                  style={{ width: `${uploadProgress.percentage}%` }}
                />
              </div>

              <p className="text-xs text-subtle mb-6">
                {formatBytes(uploadProgress.bytesUploaded)} of {formatBytes(uploadProgress.bytesTotal)}
              </p>

              <div className="flex gap-3">
                {isPaused ? (
                  <button
                    type="button"
                    onClick={handleResume}
                    className="flex-1 btn-gradient py-3 rounded-xl font-semibold text-black"
                  >
                    Continue Upload
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handlePause}
                    className="flex-1 py-3 rounded-xl font-semibold border border-border-strong hover:bg-surface transition-colors"
                  >
                    Pause Upload
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-3 rounded-xl font-medium border border-border-strong hover:bg-surface transition-colors text-muted"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}

          {(stage === "idle" || stage === "selected" || stage === "error") && (
            <>
              {pendingResume && stage === "selected" && (
                <div className="mb-6 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-3">
                  <p className="text-sm text-foreground mb-3">
                    An incomplete upload was found for this file. Continue where you left off?
                  </p>
                  <button
                    type="button"
                    onClick={handleContinueUpload}
                    className="w-full btn-gradient py-3 rounded-xl font-semibold text-black"
                  >
                    Continue Upload
                  </button>
                </div>
              )}

              <button
                type="button"
                onClick={handleUpload}
                disabled={stage !== "selected"}
                className="w-full btn-gradient py-4 rounded-xl font-bold text-black text-lg shine-effect disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:transform-none"
              >
                {pendingResume ? "Start New Upload" : "Upload Music"}
              </button>
            </>
          )}

          <p className="text-center text-xs text-subtle mt-6">
            After upload, tune 8D effects on the preview page
          </p>
        </div>
      </div>
    </div>
  );
}
