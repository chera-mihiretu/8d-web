import { SiteNav } from "@/shared/components/site-nav";
import { UploadConverter } from "@/features/upload";

export default function UploadPage() {
  return (
    <div className="min-h-screen bg-background circuit-pattern">
      <SiteNav variant="upload" />

      <main className="pt-28 pb-16 px-6">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <h1 className="font-[family-name:var(--font-orbitron)] text-3xl md:text-4xl font-bold mb-4">
            Upload Your{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Music
            </span>
          </h1>
          <p className="text-muted max-w-xl mx-auto">
            Upload your track, then preview and tune 8D effects on the server.
          </p>
        </div>

        <UploadConverter />
      </main>
    </div>
  );
}
