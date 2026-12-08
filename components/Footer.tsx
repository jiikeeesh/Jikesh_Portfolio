import ThemeToggle from "./ThemeToggle";
import { PROFILE_META } from "../lib/gallery";

export default function Footer() {
  return (
    <footer className="neu-surface pt-12 pb-24 md:pb-12 px-6 text-[var(--text-secondary)] mt-auto">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-8 border-b border-[var(--border)]">
          {/* Brand Summary */}
          <div className="text-center md:text-left">
            <p className="text-lg font-bold tracking-tight text-[var(--text-primary)]">
              {PROFILE_META.fullName}
            </p>
            <p className="text-sm text-[var(--text-muted)] mt-1">
              Full-Stack Engineering &amp; Visual Storytelling — {PROFILE_META.location}
            </p>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${PROFILE_META.email}`}
              className="neu-icon-btn rounded-full px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="4" width="20" height="16" rx="2" ry="2" />
                <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
              </svg>
              Email
            </a>
            <a
              href={PROFILE_META.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-icon-btn rounded-full px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                <circle cx="17.5" cy="6.5" r="1.5" />
              </svg>
              Instagram
            </a>
            <a
              href={PROFILE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              className="neu-icon-btn rounded-full px-4 py-2.5 inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
              GitHub
            </a>
          </div>
        </div>

        {/* Bottom row: copyright + theme toggle */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6">
          <p className="text-xs text-[var(--text-muted)]">
            © {new Date().getFullYear()} {PROFILE_META.name}. Crafted with Next.js &amp; Tailwind CSS.
          </p>
          <div className="flex items-center gap-2 text-sm text-[var(--text-muted)]">
            <span className="text-xs uppercase tracking-wider font-medium">Theme</span>
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
}
