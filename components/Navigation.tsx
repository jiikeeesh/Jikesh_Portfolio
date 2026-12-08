"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useTheme } from "next-themes";
import { useSyncExternalStore } from "react";
import { PROFILE_META } from "../lib/gallery";
import MobileBottomNav from "./MobileBottomNav";

const NAV_LINKS = [
  { href: "/", label: "Home", exact: true },
  { href: "/projects", label: "Work", exact: false },
  { href: "/about", label: "About", exact: false },
  { href: "/contact", label: "Contact", exact: false },
];

const emptySubscribe = () => () => {};

function CompactThemeButton() {
  const { resolvedTheme, setTheme } = useTheme();
  const mounted = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );

  if (!mounted) {
    return <div className="w-9 h-9 rounded-full" aria-hidden="true" />;
  }

  const isDark = resolvedTheme === "dark";

  return (
    <button
      type="button"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors"
    >
      {isDark ? (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <circle cx="12" cy="12" r="4" />
          <path strokeLinecap="round" d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>
      ) : (
        <svg className="w-[18px] h-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z" />
        </svg>
      )}
    </button>
  );
}

export default function Navigation() {
  const pathname = usePathname();

  const isActive = (href: string, exact = false) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <>
      {/* ── Mobile Top Bar (< 768px, Instagram Profile Bar) ── */}
      <header className="md:hidden sticky top-0 z-40 h-[52px] px-4 flex items-center justify-between surface-glass border-x-0 border-t-0">
        <Link
          href="/"
          className="flex items-center gap-2 text-[var(--text-primary)]"
        >
          <span className="text-base font-bold tracking-tight">
            @{PROFILE_META.handle}
          </span>
          <span
            className="w-2 h-2 rounded-full bg-emerald-500"
            title="Available for work"
            aria-label="Available for work"
          />
        </Link>

        <div className="flex items-center gap-1">
          <CompactThemeButton />
          <Link
            href="/contact"
            aria-label="Send a message"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-primary)] hover:bg-[var(--surface-subtle)] transition-colors"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
              <rect x="2" y="4" width="20" height="16" rx="3" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M22 7l-9 6a1.9 1.9 0 01-2 0L2 7" />
            </svg>
          </Link>
        </div>
      </header>

      {/* ── Desktop Spacer & Floating Glass Island (>= 768px) ── */}
      <div className="hidden md:block h-24" aria-hidden="true" />
      <div className="hidden md:flex fixed top-0 left-0 right-0 z-50 justify-center px-6 pt-4 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="neu-nav-island pointer-events-auto flex items-center gap-1.5 px-3 py-2 w-full max-w-3xl"
        >
          <Link
            href="/"
            className="text-base font-bold tracking-tight px-3 py-1.5 text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors shrink-0 flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-[var(--accent)]" />
            {PROFILE_META.name}
          </Link>

          <div className="flex items-center gap-1 flex-1 justify-center">
            {NAV_LINKS.map(({ href, label, exact }) => (
              <Link
                key={href}
                href={href}
                aria-current={isActive(href, exact) ? "page" : undefined}
                className={`px-4 py-1.5 text-sm font-medium ${
                  isActive(href, exact)
                    ? "neu-nav-link-active"
                    : "neu-nav-link text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <CompactThemeButton />
            <Link href="/contact" className="neu-nav-cta px-4 py-2 text-xs">
              Hire Me
            </Link>
          </div>
        </nav>
      </div>

      {/* ── Sticky Mobile Bottom Navigation (< 768px) ── */}
      <MobileBottomNav />
    </>
  );
}
