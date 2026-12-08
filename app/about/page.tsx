import Link from "next/link";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import SmoothImage from "../../components/SmoothImage";
import { PROFILE_META } from "../../lib/gallery";

const SKILLS = [
  "React & Next.js",
  "TypeScript",
  "Tailwind CSS",
  "UI/UX & Web Design",
  "Node.js & PostgreSQL",
  "Photography & Videography",
];

const EXPERIENCE = [
  "5+ years building digital products",
  "Full-stack web architecture",
  "Visual-first UI/UX engineering",
  "Editorial photo & video editing",
  "Agile team collaboration",
  "Client discovery & delivery",
];

export default function About() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
      <Navigation />

      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-5 md:px-6 py-8 md:py-16">
          {/* Editorial Intro Header + Portrait */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-start mb-12">
            <div className="md:col-span-4 relative">
              <div
                className="pointer-events-none absolute -inset-2 rounded-[2rem] bg-gradient-to-tr from-blue-600/25 via-indigo-500/15 to-sky-400/20 blur-xl opacity-75"
                aria-hidden="true"
              />
              <div className="relative p-1.5 rounded-[1.85rem] bg-gradient-to-b from-white/20 via-white/10 to-transparent shadow-xl max-w-xs mx-auto md:max-w-none">
                <div className="relative aspect-[4/5] rounded-[1.5rem] overflow-hidden ring-1 ring-inset ring-white/15">
                  <SmoothImage
                    src={PROFILE_META.avatar}
                    alt={PROFILE_META.fullName}
                    sizes="(max-width: 768px) 320px, 340px"
                    priority
                    objectPosition="center top"
                    containerClassName="w-full h-full"
                    className="contrast-[1.04] saturate-[0.94]"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 portrait-vignette"
                    aria-hidden="true"
                  />
                </div>
              </div>
            </div>

            <div className="md:col-span-8 space-y-5">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent)]">
                  About Me
                </p>
                <h1 className="text-3xl md:text-5xl font-bold tracking-tight mt-2">
                  Engineering with an artist&apos;s eye.
                </h1>
              </div>

              <div className="space-y-4 text-[15px] md:text-base text-[var(--text-secondary)] leading-relaxed">
                <p>
                  I am a Computer Science student with a deep passion for engineering
                  robust, scalable software. For me, development goes beyond simply
                  making things work—it is about writing clean, maintainable code that
                  can grow and adapt over time.
                </p>
                <p>
                  My work isn&apos;t strictly driven by logic; I also bring a strong
                  creative eye to the table. With hands-on experience in digital
                  design, polished video editing, and photography, I approach frontend
                  development from a visual storyteller&apos;s perspective.
                </p>
                <p>
                  Based in {PROFILE_META.location}, I am constantly inspired by the
                  vibrant intersection of technology and art. I am currently open to
                  software engineering internships, freelance full-stack projects, and
                  creative collaborations.
                </p>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <Link
                  href="/projects"
                  className="neu-btn-accent px-6 py-3 rounded-full text-sm font-semibold"
                >
                  View Showcase
                </Link>
                <Link
                  href="/contact"
                  className="neu-btn-secondary px-6 py-3 rounded-full text-sm font-semibold"
                >
                  Get in Touch
                </Link>
              </div>
            </div>
          </div>

          {/* Skills & Experience Bento Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="surface-card rounded-3xl p-7">
              <h2 className="text-xl font-bold tracking-tight mb-5">Skills &amp; Craft</h2>
              <ul className="space-y-3.5 text-sm md:text-base text-[var(--text-secondary)]">
                {SKILLS.map((skill) => (
                  <li key={skill} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] flex items-center justify-center text-xs font-bold shrink-0">
                      ✓
                    </span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>

            <div className="surface-card rounded-3xl p-7">
              <h2 className="text-xl font-bold tracking-tight mb-5">Experience</h2>
              <ul className="space-y-3.5 text-sm md:text-base text-[var(--text-secondary)]">
                {EXPERIENCE.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="w-6 h-6 rounded-full bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--accent)] flex items-center justify-center text-xs font-bold shrink-0">
                      •
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
