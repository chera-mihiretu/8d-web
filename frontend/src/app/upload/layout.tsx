import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Upload Music | 8D Audio Converter",
  description:
    "Upload your music file and convert it to immersive 8D spatial audio. Customize rotation, reverb, bass, and more.",
};

export default function UploadLayout({ children }: { children: React.ReactNode }) {
  return children;
}
