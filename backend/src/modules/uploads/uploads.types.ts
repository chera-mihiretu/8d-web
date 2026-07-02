export type ListedUpload = {
  path: string;
  fileName: string;
  uploadedAt: string;
  size: number | null;
};

export type SignUploadInput = {
  fileName: string;
  contentType?: string;
  fileSize: number;
};

export type SignedUploadResult = {
  bucket: string;
  path: string;
  token: string;
  signedUrl: string;
  contentType: string;
};
