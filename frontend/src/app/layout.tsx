import type { Metadata } from "next";
import { Orbitron, Exo_2 } from "next/font/google";
import { AuthProvider } from "@/features/auth";
import { ThemeProvider } from "@/shared/components/theme-provider";
import "./globals.css";

const orbitron = Orbitron({
  variable: "--font-orbitron",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
});

const exo2 = Exo_2({
  variable: "--font-exo2",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "8D Audio | Upload Music & Get Immersive Spatial Audio",
  description:
    "Upload your music and convert it to immersive 8D audio. Professional spatial audio processing with customizable effects. MP3, WAV, FLAC supported.",
  keywords: [
    "8D audio",
    "8D audio converter",
    "spatial audio",
    "upload music",
    "immersive sound",
    "3D audio",
    "music converter",
  ],
  authors: [{ name: "8D Audio Team" }],
  openGraph: {
    title: "8D Audio | Upload & Convert to 8D",
    description:
      "Upload any song and download professionally processed 8D spatial audio. Best with headphones.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${orbitron.variable} ${exo2.variable} antialiased`}
      >
        <ThemeProvider>
          <AuthProvider>{children}</AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
