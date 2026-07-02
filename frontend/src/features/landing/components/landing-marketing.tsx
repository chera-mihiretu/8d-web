"use client";

import Link from "next/link";
import { useState } from "react";
import { Logo } from "@/shared/components/logo";
import { SoundWave } from "@/shared/components/sound-wave";

// Headphones SVG Component
const HeadphonesIllustration = () => (
  <div className="relative w-full max-w-md mx-auto">
    {/* Outer glow rings */}
    <div className="absolute inset-0 flex items-center justify-center">
      <div className="w-80 h-80 rounded-full border border-cyan-500/20 orbit-ring" />
    </div>
    <div className="absolute inset-0 flex items-center justify-center">
      <div
        className="w-96 h-96 rounded-full border border-purple-500/10 orbit-ring"
        style={{ animationDuration: "6s", animationDirection: "reverse" }}
      />
    </div>

    {/* Particles - fixed positions to avoid hydration mismatch */}
    {[
      { left: 25, top: 30 },
      { left: 70, top: 25 },
      { left: 35, top: 65 },
      { left: 75, top: 70 },
      { left: 22, top: 50 },
      { left: 65, top: 45 },
      { left: 45, top: 28 },
      { left: 55, top: 72 },
      { left: 30, top: 75 },
      { left: 78, top: 35 },
      { left: 40, top: 40 },
      { left: 60, top: 58 },
    ].map((pos, i) => (
      <div
        key={i}
        className="absolute w-2 h-2 rounded-full particle"
        style={{
          background: i % 2 === 0 ? "#00f0ff" : "#8b5cf6",
          left: `${pos.left}%`,
          top: `${pos.top}%`,
          animationDelay: `${i * 0.3}s`,
          opacity: 0.6,
        }}
      />
    ))}

    {/* Main headphones SVG */}
    <svg
      viewBox="0 0 400 400"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="relative z-10 headphones-glow float"
    >
      {/* Audio wave behind headphones */}
      <path
        d="M50 200 Q100 180 150 200 T250 200 T350 200"
        stroke="url(#waveGradient)"
        strokeWidth="2"
        fill="none"
        opacity="0.5"
      />
      <path
        d="M30 200 Q80 220 130 200 T230 200 T330 200 T370 200"
        stroke="url(#waveGradient2)"
        strokeWidth="1.5"
        fill="none"
        opacity="0.3"
      />

      {/* Headband */}
      <path
        d="M100 180 Q200 60 300 180"
        stroke="url(#headphonesGradient)"
        strokeWidth="12"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M100 180 Q200 70 300 180"
        stroke="var(--headphones-inner)"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />

      {/* Left ear cup */}
      <ellipse
        cx="100"
        cy="220"
        rx="45"
        ry="55"
        fill="url(#cupGradient)"
        stroke="url(#headphonesGradient)"
        strokeWidth="3"
      />
      <ellipse cx="100" cy="220" rx="30" ry="40" fill="var(--headphones-inner)" opacity="0.8" />
      <ellipse
        cx="100"
        cy="220"
        rx="20"
        ry="28"
        stroke="url(#headphonesGradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />

      {/* Right ear cup */}
      <ellipse
        cx="300"
        cy="220"
        rx="45"
        ry="55"
        fill="url(#cupGradient)"
        stroke="url(#headphonesGradient)"
        strokeWidth="3"
      />
      <ellipse cx="300" cy="220" rx="30" ry="40" fill="var(--headphones-inner)" opacity="0.8" />
      <ellipse
        cx="300"
        cy="220"
        rx="20"
        ry="28"
        stroke="url(#headphonesGradient)"
        strokeWidth="1"
        fill="none"
        opacity="0.5"
      />

      {/* Glow effects */}
      <circle cx="100" cy="220" r="60" fill="url(#glowGradient)" opacity="0.3" />
      <circle cx="300" cy="220" r="60" fill="url(#glowGradient)" opacity="0.3" />

      {/* Sound waves emanating */}
      <g opacity="0.6">
        <path
          d="M50 200 Q40 220 50 240"
          stroke="#00f0ff"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M35 190 Q20 220 35 250"
          stroke="#00f0ff"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
        <path
          d="M350 200 Q360 220 350 240"
          stroke="#8b5cf6"
          strokeWidth="2"
          fill="none"
          strokeLinecap="round"
        />
        <path
          d="M365 190 Q380 220 365 250"
          stroke="#8b5cf6"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          opacity="0.6"
        />
      </g>

      <defs>
        <linearGradient
          id="headphonesGradient"
          x1="100"
          y1="100"
          x2="300"
          y2="300"
        >
          <stop stopColor="#00f0ff" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
        <linearGradient id="cupGradient" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#1a2035" />
          <stop offset="1" stopColor="var(--headphones-inner)" />
        </linearGradient>
        <radialGradient id="glowGradient">
          <stop stopColor="#00f0ff" stopOpacity="0.4" />
          <stop offset="1" stopColor="#00f0ff" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="waveGradient" x1="0" y1="0" x2="400" y2="0">
          <stop stopColor="#00f0ff" />
          <stop offset="0.5" stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#c026d3" />
        </linearGradient>
        <linearGradient id="waveGradient2" x1="0" y1="0" x2="400" y2="0">
          <stop stopColor="#8b5cf6" />
          <stop offset="1" stopColor="#00f0ff" />
        </linearGradient>
      </defs>
    </svg>

    {/* Music note accent */}
    <div className="absolute bottom-20 right-10 z-20 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500/30 to-purple-500/30 flex items-center justify-center backdrop-blur-sm border border-cyan-500/20">
      <svg className="w-6 h-6 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
      </svg>
    </div>
  </div>
);

// Circuit Pattern Component
const CircuitPattern = ({ position }: { position: "left" | "right" }) => (
  <svg
    className={`absolute ${position === "left" ? "left-0 top-20" : "right-0 top-20"} w-48 h-96 opacity-30`}
    viewBox="0 0 200 400"
    fill="none"
  >
    <g stroke="#00f0ff" strokeWidth="1">
      {/* Horizontal lines */}
      <path d={position === "left" ? "M0 50 H100" : "M100 50 H200"} />
      <path d={position === "left" ? "M0 150 H80" : "M120 150 H200"} />
      <path d={position === "left" ? "M0 250 H60" : "M140 250 H200"} />
      <path d={position === "left" ? "M0 350 H90" : "M110 350 H200"} />

      {/* Vertical connections */}
      <path
        d={position === "left" ? "M100 50 V100 H70 V150" : "M100 50 V100 H130 V150"}
      />
      <path
        d={position === "left" ? "M80 150 V200 H50 V250" : "M120 150 V200 H150 V250"}
      />
      <path
        d={position === "left" ? "M60 250 V300 H80 V350" : "M140 250 V300 H120 V350"}
      />

      {/* Circuit nodes */}
      <circle
        cx={position === "left" ? 100 : 100}
        cy="50"
        r="4"
        fill="#00f0ff"
      />
      <circle
        cx={position === "left" ? 80 : 120}
        cy="150"
        r="4"
        fill="#8b5cf6"
      />
      <circle
        cx={position === "left" ? 60 : 140}
        cy="250"
        r="4"
        fill="#00f0ff"
      />
      <circle
        cx={position === "left" ? 90 : 110}
        cy="350"
        r="4"
        fill="#8b5cf6"
      />

      {/* Additional decorative elements */}
      <rect
        x={position === "left" ? 20 : 160}
        y="80"
        width="20"
        height="10"
        rx="2"
        stroke="#00f0ff"
        fill="none"
      />
      <rect
        x={position === "left" ? 30 : 150}
        y="180"
        width="15"
        height="8"
        rx="2"
        stroke="#8b5cf6"
        fill="none"
      />
    </g>
  </svg>
);

// Feature Card Component
const FeatureCard = ({
  icon,
  title,
  description,
  delay,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
  delay: number;
}) => (
  <div
    className="feature-card gradient-border p-6 opacity-0 animate-fade-in-up"
    style={{ animationDelay: `${delay}ms` }}
  >
    <div className="feature-icon w-14 h-14 rounded-xl bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center mb-4 text-cyan-400">
      {icon}
    </div>
    <h3 className="text-xl font-semibold mb-2 font-[family-name:var(--font-orbitron)]">
      {title}
    </h3>
    <p className="text-muted leading-relaxed">{description}</p>
  </div>
);

// Platform Logo Component
const PlatformLogo = ({
  name,
  children,
}: {
  name: string;
  children: React.ReactNode;
}) => (
  <div className="flex flex-col items-center gap-2 p-4 rounded-xl bg-surface hover:bg-surface-hover transition-all duration-300 hover:scale-105">
    <div className="w-12 h-12 flex items-center justify-center">{children}</div>
    <span className="text-sm text-muted">{name}</span>
  </div>
);

// Upload Preview Component (UI mock only)
const UploadPreview = () => {
  const [stage, setStage] = useState<"idle" | "processing" | "done">("idle");

  const handleDemoClick = () => {
    if (stage === "idle") setStage("processing");
    else if (stage === "processing") setStage("done");
    else setStage("idle");
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="gradient-border rounded-2xl overflow-hidden">
        <div className="bg-background-secondary p-6">
          <div className="flex items-center gap-3 mb-6">
            <Logo size={36} />
            <div>
              <h4 className="font-semibold font-[family-name:var(--font-orbitron)] text-sm">
                8D Audio Converter
              </h4>
              <p className="text-xs text-subtle tracking-widest">
                UPLOAD & TRANSFORM
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleDemoClick}
            className="w-full border-2 border-dashed border-cyan-500/30 rounded-xl p-8 mb-6 hover:border-cyan-500/50 hover:bg-cyan-500/5 transition-all cursor-pointer group"
          >
            {stage === "idle" && (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-cyan-500/20 to-purple-500/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <svg className="w-7 h-7 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                  </svg>
                </div>
                <div>
                  <p className="font-medium text-foreground">Drop your music here</p>
                  <p className="text-sm text-muted mt-1">or click to browse • MP3, WAV, FLAC</p>
                </div>
              </div>
            )}

            {stage === "processing" && (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-cyan-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                    </svg>
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium text-sm truncate">summer_vibes.mp3</p>
                    <p className="text-xs text-cyan-400">Applying 8D spatial audio…</p>
                  </div>
                </div>
                <SoundWave />
                <div className="w-full h-2 bg-surface-hover rounded-full overflow-hidden">
                  <div className="h-full w-2/3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full animate-pulse" />
                </div>
              </div>
            )}

            {stage === "done" && (
              <div className="flex flex-col items-center gap-4">
                <div className="flex items-center gap-3 w-full">
                  <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center flex-shrink-0">
                    <svg className="w-5 h-5 text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>
                  <div className="flex-1 text-left min-w-0">
                    <p className="font-medium text-sm truncate">summer_vibes_8d.mp3</p>
                    <p className="text-xs text-green-400">Ready to download</p>
                  </div>
                </div>
                <div className="w-full btn-gradient py-3 rounded-xl font-semibold text-black text-sm">
                  Download 8D Audio
                </div>
              </div>
            )}
          </button>

          <div className="space-y-4">
            {[
              { label: "Rotation Speed", value: "1.0x" },
              { label: "Intensity", value: "80%" },
              { label: "Reverb", value: "30%" },
              { label: "Bass Boost", value: "20%" },
            ].map((setting) => (
              <div key={setting.label} className="flex justify-between text-sm">
                <span className="text-muted">{setting.label}</span>
                <span className="text-cyan-400">{setting.value}</span>
              </div>
            ))}
          </div>

          <p className="text-center text-xs text-subtle mt-4">
            <Link href="/upload" className="text-cyan-400 hover:underline">
              Open full converter →
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export function LandingMarketing() {
  return (
    <>
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
        <CircuitPattern position="left" />
        <CircuitPattern position="right" />

        {/* Background gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />

        <div className="max-w-7xl mx-auto px-6 py-20 grid lg:grid-cols-2 gap-12 items-center">
          {/* Left content */}
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-3 justify-center lg:justify-start mb-6 opacity-0 animate-fade-in-up">
              <Logo size={56} />
              <div>
                <h1 className="font-[family-name:var(--font-orbitron)] text-3xl md:text-4xl font-bold">
                  8D Audio
                </h1>
                <p className="text-cyan-400 tracking-[0.3em] text-sm">
                  UPLOAD • CONVERT • DOWNLOAD
                </p>
              </div>
            </div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-500/20 mb-4 opacity-0 animate-fade-in-up animation-delay-200">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
              <span className="text-sm text-foreground/80">Web Converter • Upload & Download</span>
            </div>

            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 opacity-0 animate-fade-in-up animation-delay-400 font-[family-name:var(--font-orbitron)] leading-tight">
              Turn Your Music Into{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400">
                Immersive 8D
              </span>{" "}
              Audio
            </h2>

            <p className="text-foreground/80 text-lg mb-4 max-w-xl opacity-0 animate-fade-in-up animation-delay-600">
              Upload any song and get back a professionally processed 8D audio file — sound that rotates around you, built for headphones.
            </p>

            <p className="text-muted text-base mb-6 max-w-xl opacity-0 animate-fade-in-up animation-delay-600">
              Our spatial audio engine applies the same HRTF-based 3D processing used in professional 8D tracks. Upload your file, customize the effect, and download your converted audio in minutes.
            </p>

            {/* Key highlights */}
            <div className="grid grid-cols-2 gap-3 mb-8 max-w-lg opacity-0 animate-fade-in-up animation-delay-600">
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Simple file upload</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>High-quality output</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>360° audio rotation</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Customizable effects</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>MP3, WAV & FLAC</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted">
                <svg className="w-5 h-5 text-cyan-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                <span>Instant download</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start opacity-0 animate-fade-in-up animation-delay-600">
              <Link
                href="/upload"
                className="btn-gradient px-8 py-4 rounded-full font-semibold text-black text-lg shine-effect flex items-center justify-center gap-2"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
                UPLOAD YOUR TRACK
              </Link>
              <a
                href="#how-it-works"
                className="px-8 py-4 rounded-full font-semibold border border-border-strong hover:bg-surface transition-colors flex items-center justify-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z"
                    clipRule="evenodd"
                  />
                </svg>
                See How It Works
              </a>
            </div>

            {/* Supported formats */}
            <div className="mt-8 opacity-0 animate-fade-in-up animation-delay-600">
              <p className="text-subtle text-sm mb-3">Supported audio formats</p>
              <div className="flex items-center gap-3 justify-center lg:justify-start flex-wrap">
                {["MP3", "WAV", "FLAC", "OGG", "M4A", "AAC"].map((format) => (
                  <span
                    key={format}
                    className="px-3 py-1.5 rounded-full text-xs font-medium bg-surface border border-border text-muted"
                  >
                    {format}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right content - Headphones illustration */}
          <div className="relative">
            <HeadphonesIllustration />
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
          <span className="text-subtle text-sm">Scroll to explore</span>
          <svg
            className="w-6 h-6 text-cyan-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 14l-7 7m0 0l-7-7m7 7V3"
            />
          </svg>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-orbitron)] text-3xl md:text-4xl font-bold mb-4">
              Powerful{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Features
              </span>
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Everything you need to convert your tracks into immersive spatial audio
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <FeatureCard
              delay={0}
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12"
                  />
                </svg>
              }
              title="Easy File Upload"
              description="Drag and drop your music file or browse to upload. We support MP3, WAV, FLAC, and more — up to 50MB per track."
            />

            <FeatureCard
              delay={100}
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
              }
              title="Professional 8D Processing"
              description="Our engine applies HRTF-based spatial audio — the same technique behind viral 8D tracks — with rotation, reverb, and depth."
            />

            <FeatureCard
              delay={200}
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 110-4m0 4v2m0-6V4"
                  />
                </svg>
              }
              title="Fine-Tune Your Sound"
              description="Adjust rotation speed, intensity, reverb, bass boost, and 3D height before processing to match your style."
            />

            <FeatureCard
              delay={300}
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              }
              title="Multiple Output Formats"
              description="Download your converted track as MP3 or WAV. Keep the original quality or choose a compressed format."
            />

            <FeatureCard
              delay={400}
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              }
              title="Fast Cloud Processing"
              description="Your file is processed on our servers in minutes. No software to install — just upload, wait, and download."
            />

            <FeatureCard
              delay={500}
              icon={
                <svg
                  className="w-7 h-7"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              }
              title="Secure & Private"
              description="Your uploads are processed securely and automatically deleted after conversion. We never share your music."
            />
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-24 px-6 bg-background-secondary/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-orbitron)] text-3xl md:text-4xl font-bold mb-4">
              How It{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Works
              </span>
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Three simple steps from upload to download. No account required.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Steps */}
            <div className="space-y-8">
              {[
                {
                  step: 1,
                  title: "Upload Your Music",
                  description:
                    "Drag and drop your audio file or click to browse. We accept MP3, WAV, FLAC, OGG, M4A, and AAC.",
                },
                {
                  step: 2,
                  title: "Customize the Effect",
                  description:
                    "Choose a preset or fine-tune rotation speed, intensity, reverb, bass boost, and 3D height to your taste.",
                },
                {
                  step: 3,
                  title: "We Process Your Track",
                  description:
                    "Our spatial audio engine applies 8D HRTF processing — making sound rotate around the listener in 3D space.",
                },
                {
                  step: 4,
                  title: "Download Your 8D Audio",
                  description:
                    "Preview the result and download your converted file. Best experienced with headphones.",
                },
              ].map((item, index) => (
                <div key={item.step} className="flex gap-6 items-start">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center font-[family-name:var(--font-orbitron)] font-bold text-lg text-black">
                    {item.step}
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted">{item.description}</p>
                  </div>
                  {index < 3 && (
                    <div className="hidden lg:block absolute ml-6 mt-14 w-0.5 h-8 bg-gradient-to-b from-cyan-500/50 to-transparent" />
                  )}
                </div>
              ))}
            </div>

            {/* Upload Preview */}
            <UploadPreview />
          </div>
        </div>
      </section>

      {/* Supported Formats Section */}
      <section id="formats" className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-[family-name:var(--font-orbitron)] text-3xl md:text-4xl font-bold mb-4">
              Supported{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Audio Formats
              </span>
            </h2>
            <p className="text-muted max-w-2xl mx-auto">
              Upload in any common format. Download as MP3 or WAV.
            </p>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            <PlatformLogo name="MP3">
              <span className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-cyan-400">MP3</span>
            </PlatformLogo>

            <PlatformLogo name="WAV">
              <span className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-purple-400">WAV</span>
            </PlatformLogo>

            <PlatformLogo name="FLAC">
              <span className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-pink-400">FLAC</span>
            </PlatformLogo>

            <PlatformLogo name="OGG">
              <span className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-cyan-400">OGG</span>
            </PlatformLogo>

            <PlatformLogo name="M4A">
              <span className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-purple-400">M4A</span>
            </PlatformLogo>

            <PlatformLogo name="AAC">
              <span className="text-2xl font-bold font-[family-name:var(--font-orbitron)] text-pink-400">AAC</span>
            </PlatformLogo>
          </div>
        </div>
      </section>

      {/* Upload CTA Section */}
      <section className="py-24 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-cyan-500/5 to-transparent" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-3xl" />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h2 className="font-[family-name:var(--font-orbitron)] text-4xl md:text-5xl font-bold mb-6">
            Ready to Create{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              8D Audio
            </span>
            ?
          </h2>
          <p className="text-muted text-lg mb-8 max-w-2xl mx-auto">
            Upload your favorite track and get a professionally processed 8D version.
            No software to install — just music in, immersive audio out.
          </p>

          <Link
            href="/upload"
            className="inline-flex btn-gradient px-10 py-5 rounded-full font-bold text-black text-xl shine-effect pulse-glow items-center gap-3"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            Go to Upload Page
          </Link>

          <p className="text-subtle text-sm mt-6">
            🎧 Best experienced with headphones • Free to try
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 border-t border-border">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-3">
              <Logo size={32} />
              <span className="font-[family-name:var(--font-orbitron)] font-semibold">
                8D Audio
              </span>
            </div>

            <div className="flex items-center gap-6 text-muted">
              <a href="#" className="hover:text-foreground transition-colors">
                Privacy Policy
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Terms of Service
              </a>
              <a href="#" className="hover:text-foreground transition-colors">
                Contact
              </a>
            </div>

            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-surface-hover transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-surface flex items-center justify-center hover:bg-surface-hover transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>

          <div className="mt-8 pt-8 border-t border-border text-center text-subtle text-sm">
            <p>© 2026 8D Audio. All rights reserved.</p>
            <p className="mt-2">
              Made with 💜 for music lovers everywhere
            </p>
          </div>
        </div>
      </footer>
    </>
  );
}
