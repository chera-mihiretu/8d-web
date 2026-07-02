import { apiFetch } from "@/shared/lib/api";

export type UserUpload = {
  path: string;
  fileName: string;
  uploadedAt: string;
  size: number | null;
};

export async function fetchUserUploads(): Promise<UserUpload[]> {
  const payload = await apiFetch<{ uploads: UserUpload[] }>("/api/uploads");
  return payload.uploads ?? [];
}
