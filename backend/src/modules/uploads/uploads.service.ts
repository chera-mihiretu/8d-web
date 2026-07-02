import { randomUUID } from "node:crypto";
import { UPLOADS_LIST_LIMIT } from "../../shared/config/uploads.js";
import { createSupabaseAdmin, uploadsBucket } from "../../shared/lib/supabase.js";
import type { ListedUpload, SignUploadInput, SignedUploadResult } from "./uploads.types.js";
import { sanitizeFileName } from "./uploads.validation.js";

export async function listUserUploads(userId: string): Promise<ListedUpload[]> {
  const supabase = createSupabaseAdmin();
  const userPrefix = `incoming/${userId}`;
  const uploads: ListedUpload[] = [];

  const { data: folders, error } = await supabase.storage
    .from(uploadsBucket)
    .list(userPrefix, {
      limit: UPLOADS_LIST_LIMIT,
      sortBy: { column: "created_at", order: "desc" },
    });

  if (error || !folders) return uploads;

  for (const folder of folders) {
    const folderPath = `${userPrefix}/${folder.name}`;

    if (folder.id) {
      uploads.push({
        path: folderPath,
        fileName: folder.name,
        uploadedAt: folder.created_at ?? folder.updated_at ?? new Date().toISOString(),
        size: typeof folder.metadata?.size === "number" ? folder.metadata.size : null,
      });
      continue;
    }

    const { data: files } = await supabase.storage
      .from(uploadsBucket)
      .list(folderPath, { limit: 20 });

    for (const file of files ?? []) {
      if (!file.id || file.name === ".emptyFolderPlaceholder") continue;

      uploads.push({
        path: `${folderPath}/${file.name}`,
        fileName: file.name,
        uploadedAt: file.created_at ?? file.updated_at ?? new Date().toISOString(),
        size: typeof file.metadata?.size === "number" ? file.metadata.size : null,
      });
    }
  }

  return uploads.sort(
    (a, b) => new Date(b.uploadedAt).getTime() - new Date(a.uploadedAt).getTime(),
  );
}

export async function createSignedUpload(
  userId: string,
  input: SignUploadInput,
): Promise<SignedUploadResult> {
  const safeName = sanitizeFileName(input.fileName);
  const objectPath = `incoming/${userId}/${randomUUID()}/${safeName}`;

  const { data, error } = await createSupabaseAdmin().storage
    .from(uploadsBucket)
    .createSignedUploadUrl(objectPath, { upsert: false });

  if (error || !data) {
    throw new Error(error?.message ?? "Failed to create signed upload URL");
  }

  return {
    bucket: uploadsBucket,
    path: data.path,
    token: data.token,
    signedUrl: data.signedUrl,
    contentType: input.contentType ?? "application/octet-stream",
  };
}
