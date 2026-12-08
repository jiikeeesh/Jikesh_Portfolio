"use client";

import { useEffect, useMemo, useState } from "react";
import Navigation from "../../components/Navigation";
import Footer from "../../components/Footer";
import PhotoCarousel from "../../components/PhotoCarousel";
import InstagramProfileFeed from "../../components/InstagramProfileFeed";
import Lightbox from "../../components/Lightbox";
import {
  buildUnifiedShowcase,
  HIGHLIGHT_CATEGORIES,
  type ProjectRecord,
  type ShowcaseItem,
} from "../../lib/gallery";

export default function Projects() {
  const [projects, setProjects] = useState<ProjectRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [lightboxState, setLightboxState] = useState<{
    item: ShowcaseItem;
    index: number;
  } | null>(null);

  useEffect(() => {
    let active = true;
    async function fetchProjects() {
      try {
        const res = await fetch("/api/projects");
        if (res.ok) {
          const data = await res.json();
          if (active && Array.isArray(data)) {
            setProjects(data);
          }
        }
      } catch (error) {
        console.error("Failed to load projects", error);
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchProjects();
    return () => {
      active = false;
    };
  }, []);

  const allItems = useMemo(() => buildUnifiedShowcase(projects), [projects]);

  const displayedItems = useMemo(() => {
    if (activeCategory === "all") return allItems;
    return allItems.filter((item) => item.categories.includes(activeCategory));
  }, [allItems, activeCategory]);

  const openLightbox = (item: ShowcaseItem, index = 0) => {
    setLightboxState({ item, index });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--background)] text-[var(--text-primary)]">
      <Navigation />

      <main className="flex-1">
        {/* ── Mobile View (< 768px): Instagram-style Highlights + Grid/Feed Toggle ── */}
        <InstagramProfileFeed
          items={displayedItems}
          loading={loading && projects.length === 0}
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
          onOpenLightbox={openLightbox}
          compactHeader
        />

        {/* ── Desktop View (>= 768px): Editorial Visual Project Showcase ── */}
        <section className="hidden md:block max-w-6xl mx-auto px-6 py-14 min-h-[75vh]">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.2em] font-semibold text-[var(--accent)]">
                Archive &amp; Gallery
              </p>
              <h1 className="text-4xl lg:text-5xl font-bold tracking-tight mt-2 text-[var(--text-primary)]">
                Projects &amp; Visual Stories
              </h1>
              <p className="text-base text-[var(--text-secondary)] mt-3 leading-relaxed">
                Full-stack web engineering paired with photography and visual
                design. Swipe multi-photo carousels or click any frame to
                inspect in full screen.
              </p>
            </div>

            {/* Category Filter Pills */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter projects by category"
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

          {loading && projects.length === 0 ? (
            <div className="grid grid-cols-2 gap-8">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="surface-card rounded-3xl overflow-hidden"
                >
                  <div className="aspect-[16/10] skeleton-shimmer" />
                  <div className="p-6 space-y-3">
                    <div className="h-5 w-1/2 rounded skeleton-shimmer" />
                    <div className="h-4 w-full rounded skeleton-shimmer" />
                    <div className="h-4 w-3/4 rounded skeleton-shimmer" />
                  </div>
                </div>
              ))}
            </div>
          ) : displayedItems.length === 0 ? (
            <div className="surface-card rounded-3xl py-20 text-center text-[var(--text-muted)]">
              <p className="text-lg font-medium">
                No projects in this category yet.
              </p>
              <button
                type="button"
                onClick={() => setActiveCategory("all")}
                className="mt-4 px-5 py-2 rounded-full bg-[var(--accent)] text-white text-xs font-semibold"
              >
                Show All Work
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {displayedItems.map((item, idx) => (
                <article
                  key={item.id}
                  className="surface-card rounded-3xl overflow-hidden flex flex-col transition-transform duration-300 hover:-translate-y-1"
                >
                  {/* Multi-Photo Swipeable Carousel */}
                  <PhotoCarousel
                    images={item.images}
                    aspectClassName="aspect-[16/10]"
                    sizes="(max-width: 1280px) 50vw, 560px"
                    priority={idx < 2}
                    onImageClick={(slideIdx) => openLightbox(item, slideIdx)}
                  />

                  {/* Card Details */}
                  <div className="p-6 lg:p-7 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                          {item.subtitle}
                        </p>
                        <h2 className="text-2xl font-bold text-[var(--text-primary)] mt-1 tracking-tight">
                          {item.title}
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => openLightbox(item, 0)}
                        aria-label={`Open ${item.title} in lightbox`}
                        className="w-9 h-9 rounded-full bg-[var(--surface-subtle)] hover:bg-[var(--border-strong)] text-[var(--text-primary)] flex items-center justify-center shrink-0 transition-colors"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </button>
                    </div>

                    <p className="text-sm text-[var(--text-secondary)] leading-relaxed mt-3 line-clamp-3">
                      {item.description}
                    </p>

                    {/* Tech / Photography Tags */}
                    {item.tech.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-5">
                        {item.tech.map((tag) => (
                          <span
                            key={tag}
                            className="neu-flat px-3 py-1 rounded-full text-xs font-medium text-[var(--text-secondary)]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Action Links */}
                    <div className="flex items-center gap-4 mt-auto pt-6 border-t border-[var(--border)]">
                      {item.link && (
                        <a
                          href={item.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-[var(--accent)] hover:text-[var(--accent-hover)] inline-flex items-center gap-1 transition-colors"
                        >
                          View Live <span aria-hidden="true">↗</span>
                        </a>
                      )}
                      {item.github && (
                        <a
                          href={item.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors"
                        >
                          Source Code
                        </a>
                      )}
                      <button
                        type="button"
                        onClick={() => openLightbox(item, 0)}
                        className="ml-auto text-xs font-semibold text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                      >
                        Inspect Gallery →
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </main>

      <Footer />

      <Lightbox
        item={lightboxState?.item ?? null}
        initialIndex={lightboxState?.index ?? 0}
        onClose={() => setLightboxState(null)}
      />
    </div>
  );
}
