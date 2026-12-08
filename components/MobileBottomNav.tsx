"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MOBILE_TABS = [
  {
    href: "/",
    label: "Home",
    exact: true,
    icon: (active: boolean) => (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={active ? 1.6 : 1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 10.5L12 3l9 7.5V20a1 1 0 01-1 1h-5.5v-6.5h-5V21H4a1 1 0 01-1-1v-9.5z"
        />
      </svg>
    ),
  },
  {
    href: "/projects",
    label: "Work",
    exact: false,
    icon: (active: boolean) => (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={active ? 1.6 : 1.9}
      >
        <rect x="3" y="3" width="7.5" height="7.5" rx="1.5" />
        <rect x="13.5" y="3" width="7.5" height="7.5" rx="1.5" />
        <rect x="3" y="13.5" width="7.5" height="7.5" rx="1.5" />
        <rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1.5" />
      </svg>
    ),
  },
  {
    href: "/about",
    label: "About",
    exact: false,
    icon: (active: boolean) => (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={active ? 1.6 : 1.9}
      >
        <circle cx="12" cy="8" r="4" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4.5 20a7.5 7.5 0 0115 0"
        />
      </svg>
    ),
  },
  {
    href: "/contact",
    label: "Contact",
    exact: false,
    icon: (active: boolean) => (
      <svg
        className="w-6 h-6"
        viewBox="0 0 24 24"
        fill={active ? "currentColor" : "none"}
        stroke="currentColor"
        strokeWidth={active ? 1.6 : 1.9}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 5L2 12.5l7 2.5 2.5 7L21 5z"
        />
      </svg>
    ),
  },
];

export default function MobileBottomNav() {
  const pathname = usePathname();

  const isActive = (href: string, exact: boolean) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(href + "/");

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 surface-glass border-t border-x-0 border-b-0 pb-safe"
    >
      <div className="grid grid-cols-4 h-14 max-w-md mx-auto">
        {MOBILE_TABS.map((tab) => {
          const active = isActive(tab.href, tab.exact);
          return (
            <Link
              key={tab.href}
              href={tab.href}
              aria-current={active ? "page" : undefined}
              className={`flex flex-col items-center justify-center gap-0.5 transition-colors active:scale-95 ${
                active
                  ? "text-[var(--text-primary)]"
                  : "text-[var(--text-muted)] hover:text-[var(--text-secondary)]"
              }`}
            >
              {tab.icon(active)}
              <span className="text-[10px] font-semibold tracking-tight">
                {tab.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
