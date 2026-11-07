import Link from "next/link";
import NavLinks from "@/components/NavLinks";
import MobileNav from "@/components/MobileNav";
import { profile } from "@/data/content";

export function Monogram({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 28"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <rect x="2" y="2" width="24" height="24" />
      <circle cx="9" cy="14" r="2" fill="currentColor" stroke="none" />
      <circle cx="19" cy="9" r="2" fill="currentColor" stroke="none" />
      <circle cx="19" cy="19" r="2" fill="currentColor" stroke="none" />
      <path d="M9 14h4.5M13.5 14 19 9M13.5 14 19 19" />
    </svg>
  );
}

export default function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-hairline bg-paper/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-ink transition-colors hover:text-primary"
          aria-label={`${profile.name} — home`}
        >
          <Monogram />
          <span className="font-display text-base font-semibold tracking-tight">
            {profile.name}
          </span>
        </Link>

        <div className="flex h-full items-center gap-6">
          <NavLinks />
          <a
            href="/Resume_Kevin_Onyango.pdf"
            download
            className="hidden rounded-sm bg-primary px-3.5 py-2 text-small font-medium text-white transition-colors hover:bg-ink md:block"
          >
            Download CV
          </a>
        </div>
      </div>
      <MobileNav />
    </header>
  );
}
