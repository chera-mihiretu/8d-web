import type { Metadata } from "next";
import { AudioPreviewPage } from "@/features/audio";

export const metadata: Metadata = {
  title: "Preview & Tune | 8D Audio",
  description: "Preview your uploaded track with server-processed 8D effects.",
};

export default function PreviewPage() {
  return <AudioPreviewPage />;
}
