import Link from "next/link";
import { Sparkles } from "lucide-react";
import { SiteNavigation } from "@/components/site-navigation";
import { ThemeToggle } from "@/components/theme-toggle";

export function SiteHeader() {
  return (
    <header className="w-full border-b border-border bg-background">
      <div className="grid w-full grid-cols-[1fr_auto_auto] items-center gap-3 px-6 py-4 sm:px-8 md:grid-cols-[1fr_auto_1fr_auto] lg:px-12">
        <Link
          href="/"
          aria-label="Vibe Code home"
          className="inline-flex items-center gap-2 rounded-sm text-foreground transition-colors hover:text-primary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
        >
          <Sparkles aria-hidden="true" className="size-6" strokeWidth={2.25} />
          <span className="text-lg font-semibold tracking-tight">Vibe Code</span>
        </Link>
        <SiteNavigation />
        <ThemeToggle />
      </div>
    </header>
  );
}
