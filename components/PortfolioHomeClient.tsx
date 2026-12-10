"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  buildUnifiedShowcase,
  HIGHLIGHT_CATEGORIES,
  PORTRAIT_LIGHTBOX_ITEM,
  PROFILE_META,
  type ProjectRecord,
  type ShowcaseItem,
} from "../lib/gallery";
import SmoothImage from "./SmoothImage";
import InstagramProfileFeed from "./InstagramProfileFeed";
import Lightbox from "./Lightbox";

export default function PortfolioHomeClient() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxState, setLightboxState] = useState<{
    item: ShowcaseItem;
    index: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function load() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data)) {
            setProjects(data);
          }
        }
      } catch (err) {
        console.error("Failed to fetch projects:", err);
      } finally {
        if (active) setLoading(false);
      }
    }
    load();
    return () => {
      active = false;
    };
  }, []);

  const allItems = useMemo(() => buildUnifiedShowcase(projects), [projects]);

  const filteredItems = useMemo(() => {
    if (activeCategory === "all") return allItems;
    return allItems.filter((item) => item.categories.includes(activeCategory));
  }, [allItems, activeCategory]);

  const openLightbox = (item: ShowcaseItem, index = 0) => {
    setLightboxState({ item, index });
  };

  return (
    <>
      {/* ═════════════════════════════════════════════════════════════════ */}
      {/* ═══ MOBILE VIEW (< 768px): Instagram-Style Profile & Feed ══════ */}
      {/* ═════════════════════════════════════════════════════════════════ */}
      <InstagramProfileFeed
        items={filteredItems}
        loading={loading && projects.length === 0}
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        onOpenLightbox={openLightbox}
      />

      {/* ═════════════════════════════════════════════════════════════════ */}
      {/* ═══ DESKTOP VIEW (>= 768px): Editorial Split Hero + Bento ══════ */}
      {/* ═════════════════════════════════════════════════════════════════ */}
      <div className="hidden md:block relative overflow-hidden">
        {/* Subtle Architectural Background Depth */}
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-[620px] hero-dot-grid opacity-55"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 right-[8%] w-[520px] h-[520px] rounded-full bg-blue-600/15 dark:bg-blue-500/20 blur-[120px]"
          aria-hidden="true"
        />

        {/* Split-Screen Editorial Hero */}
        <section className="relative max-w-6xl mx-auto px-6 pt-10 pb-20">
          <div className="grid grid-cols-12 gap-10 items-center">
            {/* Left Copy Column */}
            <div className="col-span-7 space-y-6 animate-fade-up">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[var(--surface)] border border-[var(--border)] text-xs font-medium text-[var(--text-secondary)]">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                Available for projects &amp; internships • {PROFILE_META.location}
              </div>

              <h1 className="text-5xl lg:text-6xl font-bold tracking-tight leading-[1.08] text-[var(--text-primary)]">
                Hi, I&apos;m {PROFILE_META.name}.{" "}
                <span className="text-[var(--text-secondary)] font-medium block mt-2">
                  Logic meets visual storytelling.
                </span>
              </h1>

              <p className="text-lg text-[var(--text-secondary)] max-w-xl leading-relaxed">
                A Computer Science student building scalable full-stack web
                applications and crafting atmospheric photography &amp; visual media
                from {PROFILE_META.location}.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Link
                  href="/projects"
                  className="neu-btn-accent font-semibold px-7 py-3.5 rounded-full text-sm"
                >
                  Explore Showcase
                </Link>
                <Link
                  href="/contact"
                  className="neu-btn-secondary font-semibold px-7 py-3.5 rounded-full text-sm"
                >
                  Get in Touch
                </Link>
              </div>

              {/* Concise Editorial Metrics */}
              <div className="flex items-center gap-8 pt-6 border-t border-[var(--border)]">
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">
                    {allItems.length}+
                  </p>
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-0.5">
                    Curated Works
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">5+</p>
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-0.5">
                    Years Creating
                  </p>
                </div>
                <div>
                  <p className="text-2xl font-bold text-[var(--text-primary)]">
                    Code + UI
                  </p>
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mt-0.5">
                    Dual Craft
                  </p>
                </div>
              </div>
            </div>

            {/* Right Editorial Portrait Card */}
            <div className="col-span-5 relative">
              {/* Ambient Blue/Indigo Studio Aura behind Portrait */}
              <div
                className="pointer-events-none absolute -inset-3 rounded-[2.25rem] bg-gradient-to-tr from-blue-600/30 via-indigo-500/20 to-sky-400/25 blur-2xl opacity-75 transition-opacity duration-500"
                aria-hidden="true"
              />

              {/* Layered Outer Editorial Frame */}
              <div className="relative p-1.5 rounded-[2rem] bg-gradient-to-b from-white/25 via-white/10 to-white/5 dark:from-white/15 dark:via-white/5 dark:to-transparent shadow-2xl">
                <button
                  type="button"
                  onClick={() => openLightbox(PORTRAIT_LIGHTBOX_ITEM, 0)}
                  className="group relative w-full aspect-[4/5] rounded-[1.65rem] overflow-hidden block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] ring-1 ring-inset ring-white/15"
                  aria-label="Inspect Jikesh portrait in lightbox"
                >
                  <SmoothImage
                    src={PROFILE_META.avatar}
                    alt="Portrait of Jikesh Lo Tamang"
                    sizes="(max-width: 1280px) 42vw, 480px"
                    priority
                    objectPosition="center top"
                    containerClassName="w-full h-full"
                    className="contrast-[1.04] saturate-[0.94] group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />

                  {/* Studio Vignette & Bottom Editorial Fade */}
                  <div
                    className="pointer-events-none absolute inset-0 portrait-vignette"
                    aria-hidden="true"
                  />

                  {/* Subtle Top Diagonal Rim Sheen */}
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent opacity-60"
                    aria-hidden="true"
                  />

                  {/* Top Floating Editorial Pills */}
                  <div className="absolute top-4 inset-x-4 z-10 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/95">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      Open to Work
                    </span>
                    <span className="px-3 py-1 rounded-full bg-black/45 backdrop-blur-md border border-white/15 text-[11px] font-medium text-white/85">
                      CS &amp; Visuals
                    </span>
                  </div>

                  {/* Bottom Editorial Glass Identity Card */}
                  <div className="absolute inset-x-4 bottom-4 z-10 p-4 rounded-2xl bg-black/50 backdrop-blur-xl border border-white/15 flex items-center justify-between shadow-lg transition-transform duration-300 group-hover:-translate-y-0.5">
                    <div>
                      <p className="text-sm font-bold text-white tracking-tight">
                        {PROFILE_META.fullName}
                      </p>
                      <p className="text-xs text-white/75 mt-0.5">
                        @{PROFILE_META.handle} • {PROFILE_META.location}
                      </p>
                    </div>
                    <span className="w-9 h-9 rounded-full bg-white text-zinc-950 flex items-center justify-center text-sm font-semibold shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                      ↗
                    </span>
                  </div>
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Visual Bento Showcase */}
        <section className="max-w-6xl mx-auto px-6 pb-24">
          <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent)]">
                Selected Works &amp; Frames
              </p>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight text-[var(--text-primary)] mt-2">
                Visual Showcase
              </h2>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap items-center gap-2"
              role="tablist"
              aria-label="Filter visual showcase"
            >
              {HIGHLIGHT_CATEGORIES.map((cat) => {
                const selected = activeCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setActiveCategory(cat.id)}
                    className={`px-4 py-2 rounded-full text-xs font-semibold transition-all ${
                      selected
                        ? "bg-[var(--text-primary)] text-[var(--background)] shadow-sm"
                        : "bg-[var(--surface)] border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Asymmetric 12-Column Editorial Bento Grid */}
          <div className="grid grid-cols-12 gap-5">
            {filteredItems.map((item, idx) => {
              // Create balanced asymmetric editorial spans
              const spanClass =
                idx % 4 === 0
                  ? "col-span-7 aspect-[16/10]"
                  : idx % 4 === 1
                  ? "col-span-5 aspect-[4/3]"
                  : idx % 4 === 2
                  ? "col-span-5 aspect-[4/3]"
                  : "col-span-7 aspect-[16/10]";

              const cover = item.images[0];
              const isPortrait =
                cover.src.includes("profile.png") ||
                cover.src.includes("jikesh.png") ||
                cover.src.includes("Jikesh.jpg") ||
                cover.src.includes("profile-avatar");
              const isCutout =
                cover.src.includes("profile.png") ||
                cover.src.includes("jikesh.png");

              return (
                <article
                  key={item.id}
                  className={`${spanClass} group relative rounded-3xl overflow-hidden surface-card cursor-pointer`}
                  onClick={() => openLightbox(item, 0)}
                >
                  <SmoothImage
                    src={cover.src}
                    alt={cover.alt}
                    sizes="(max-width: 1280px) 55vw, 660px"
                    studioBackdrop={isCutout}
                    objectPosition={isPortrait ? "center top" : "center"}
                    containerClassName="w-full h-full"
                    className="group-hover:scale-[1.04] transition-transform duration-700 ease-out"
                  />

                  {/* Subtle Scrim for Legible Editorial Typography */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 group-hover:opacity-95 transition-opacity duration-300" />

                  {/* Top Badges */}
                  <div className="absolute top-4 left-4 right-4 flex items-center justify-between z-10">
                    <span className="px-3 py-1 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[11px] font-medium">
                      {item.subtitle}
                    </span>
                    {item.images.length > 1 && (
                      <span className="px-2.5 py-1 rounded-full bg-black/50 backdrop-blur-md text-white/90 text-[11px] font-medium">
                        {item.images.length} photos
                      </span>
                    )}
                  </div>

                  {/* Bottom Caption & Actions */}
                  <div className="absolute inset-x-0 bottom-0 p-6 z-10 flex items-end justify-between gap-4 translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                    <div className="min-w-0">
                      <h3 className="text-xl lg:text-2xl font-bold text-white tracking-tight truncate">
                        {item.title}
                      </h3>
                      <p className="text-sm text-white/75 line-clamp-1 mt-1">
                        {item.description}
                      </p>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          className="px-3.5 py-1.5 rounded-full bg-white text-zinc-900 text-xs font-semibold hover:bg-zinc-200 transition-colors"
                        >
                          Live ↗
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          openLightbox(item, 0);
                        }}
                        aria-label={`Inspect ${item.title}`}
                        className="w-9 h-9 rounded-full bg-white/15 hover:bg-white/25 backdrop-blur-md text-white flex items-center justify-center transition-colors"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/projects"
              className="neu-btn-secondary px-7 py-3 rounded-full text-sm font-semibold"
            >
              View Full Archive →
            </Link>
          </div>
        </section>
      </div>

      {/* Responsive Lightbox Viewer */}
      <Lightbox
        item={lightboxState?.item ?? null}
        initialIndex={lightboxState?.index ?? 0}
        onClose={() => setLightboxState(null)}
      />
    </>
  );
}
