import Link from "next/link";
import { Logo } from "@/shared/components/logo";
import { ThemeToggle } from "@/shared/components/theme-toggle";
import { UserMenu } from "@/features/auth/components/user-menu";

type SiteNavProps = {
  variant?: "landing" | "upload";
};

export function SiteNav({ variant = "landing" }: SiteNavProps) {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 glass-card border-b border-border">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Logo size={36} />
          <span className="font-[family-name:var(--font-orbitron)] font-semibold text-lg">
            8D Audio
          </span>
        </Link>

        {variant === "landing" ? (
          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-muted hover:text-foreground transition-colors">
              Features
            </a>
            <a href="#how-it-works" className="text-muted hover:text-foreground transition-colors">
              How It Works
            </a>
            <a href="#formats" className="text-muted hover:text-foreground transition-colors">
              Formats
            </a>
          </div>
        ) : (
          <div className="hidden md:flex items-center gap-8">
            <Link href="/#how-it-works" className="text-muted hover:text-foreground transition-colors">
              How It Works
            </Link>
            <Link href="/#formats" className="text-muted hover:text-foreground transition-colors">
              Formats
            </Link>
          </div>
        )}

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <UserMenu />
          {variant === "landing" ? (
            <Link
              href="/upload"
              className="btn-gradient px-6 py-2 rounded-full font-semibold text-black shine-effect hidden sm:inline-flex"
            >
              Get Started
            </Link>
          ) : (
            <Link
              href="/upload"
              className="px-6 py-2 rounded-full font-semibold border border-border-strong hover:bg-surface transition-colors hidden sm:inline-flex"
            >
              Upload
            </Link>
          )}
        </div>
      </div>
    </nav>
  );
}
