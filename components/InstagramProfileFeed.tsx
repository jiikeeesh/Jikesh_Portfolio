"use client";

import Link from "next/link";
import { useState } from "react";
import {
  HIGHLIGHT_CATEGORIES,
  PORTRAIT_LIGHTBOX_ITEM,
  PROFILE_META,
  type ShowcaseItem,
} from "../lib/gallery";
import SmoothImage from "./SmoothImage";
import PhotoCarousel from "./PhotoCarousel";

interface InstagramProfileFeedProps {
  items: ShowcaseItem[];
  loading?: boolean;
  activeCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenLightbox: (item: ShowcaseItem, slideIndex?: number) => void;
  /** Compact mode omits full profile bio (useful on /projects mobile if desired) */
  compactHeader?: boolean;
}

export default function InstagramProfileFeed({
  items,
  loading = false,
  activeCategory,
  onSelectCategory,
  onOpenLightbox,
  compactHeader = false,
}: InstagramProfileFeedProps) {
  const [viewMode, setViewMode] = useState<"grid" | "feed">("grid");
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [savedIds, setSavedIds] = useState<Record<string, boolean>>({});

  const toggleLike = (id: string) =>
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  const toggleSave = (id: string) =>
    setSavedIds((prev) => ({ ...prev, [id]: !prev[id] }));

  return (
    <div className="md:hidden pb-24">
      {/* ── Top Profile Header (Instagram-inspired) ── */}
      {!compactHeader && (
        <header className="px-4 pt-3 pb-4">
          {/* Avatar + Stats Row */}
          <div className="flex items-center gap-5">
            {/* Avatar with Gradient Story Ring */}
            <button
              type="button"
              onClick={() => onOpenLightbox(PORTRAIT_LIGHTBOX_ITEM, 0)}
              className="relative shrink-0 p-[2.5px] rounded-full story-ring active:scale-95 transition-transform"
              aria-label="View profile portrait"
            >
              <div className="p-[2px] rounded-full bg-[var(--background)]">
                <SmoothImage
                  src={PROFILE_META.avatar}
                  alt={PROFILE_META.name}
                  sizes="80px"
                  priority
                  studioBackdrop
                  objectPosition="center top"
                  containerClassName="w-[78px] h-[78px] rounded-full"
                />
              </div>
            </button>

            {/* Concise Profile Stats */}
            <div className="flex-1 grid grid-cols-3 text-center gap-2">
              <div>
                <p className="text-base font-bold text-[var(--text-primary)] leading-tight">
                  {items.length}
                </p>
                <p className="text-[11px] text-[var(--text-secondary)]">Works</p>
              </div>
              {PROFILE_META.stats.map((stat) => (
                <div key={stat.label}>
                  <p className="text-base font-bold text-[var(--text-primary)] leading-tight">
                    {stat.value}
                  </p>
                  <p className="text-[11px] text-[var(--text-secondary)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Bio Block */}
          <div className="mt-3.5 space-y-1">
            <div className="flex items-center gap-1.5">
              <h1 className="text-sm font-bold text-[var(--text-primary)]">
                {PROFILE_META.fullName}
              </h1>
              <svg
                className="w-4 h-4 text-[var(--accent)] shrink-0"
                viewBox="0 0 24 24"
                fill="currentColor"
                aria-label="Verified creator"
              >
                <path d="M12 2l2.39 1.62 2.86-.32 1.13 2.65 2.52 1.41-.32 2.86L22 12l-1.42 2.39.32 2.86-2.52 1.41-1.13 2.65-2.86-.32L12 22l-2.39-1.62-2.86.32-1.13-2.65-2.52-1.41.32-2.86L2 12l1.42-2.39-.32-2.86 2.52-1.41 1.13-2.65 2.86.32L12 2zm-1.2 13.6l5.3-5.3-1.4-1.4-3.9 3.9-1.8-1.8-1.4 1.4 3.2 3.2z" />
              </svg>
            </div>
            <p className="text-xs font-medium text-[var(--text-muted)]">
              {PROFILE_META.role}
            </p>
            <p className="text-[13px] text-[var(--text-secondary)] leading-snug">
              {PROFILE_META.bio}
            </p>
            <p className="text-xs text-[var(--accent)] font-medium pt-0.5">
              {PROFILE_META.location}
            </p>
          </div>

          {/* Primary Action Buttons */}
          <div className="mt-4 flex items-center gap-2">
            <Link
              href="/contact"
              className="flex-1 py-2 px-3 rounded-lg bg-[var(--accent)] text-white text-xs font-semibold text-center active:scale-[0.98] transition-transform"
            >
              Get in Touch
            </Link>
            <Link
              href="/about"
              className="flex-1 py-2 px-3 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-primary)] text-xs font-semibold text-center active:scale-[0.98] transition-transform"
            >
              About Me
            </Link>
            <a
              href={PROFILE_META.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram Profile"
              className="p-2 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-primary)] active:scale-95 transition-transform"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37Z" />
                <circle cx="17.5" cy="6.5" r="1.5" />
              </svg>
            </a>
            <a
              href={PROFILE_META.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-[var(--surface-subtle)] border border-[var(--border)] text-[var(--text-primary)] active:scale-95 transition-transform"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
              </svg>
            </a>
          </div>
        </header>
      )}

      {/* ── Story Highlights Filter Strip ── */}
      <div
        className="flex items-center gap-4 overflow-x-auto no-scrollbar px-4 py-3 border-b border-[var(--border)]"
        role="tablist"
        aria-label="Filter showcase by category"
      >
        {HIGHLIGHT_CATEGORIES.map((cat) => {
          const isSelected = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => onSelectCategory(cat.id)}
              className="flex flex-col items-center gap-1.5 shrink-0 focus-visible:outline-none group"
            >
              <div
                className={`p-[2px] rounded-full transition-transform duration-200 group-active:scale-95 ${
                  isSelected ? "story-ring scale-[1.03]" : "story-ring-muted"
                }`}
              >
                <div className="p-[2px] rounded-full bg-[var(--background)]">
                  <SmoothImage
                    src={cat.cover}
                    alt={cat.label}
                    sizes="60px"
                    studioBackdrop={cat.cover.includes("profile.png")}
                    objectPosition={
                      cat.cover.includes("profile.png") ||
                      cat.cover.includes("Jikesh.jpg") ||
                      cat.cover.includes("profile-avatar")
                        ? "center top"
                        : "center"
                    }
                    containerClassName="w-14 h-14 rounded-full"
                  />
                </div>
              </div>
              <span
                className={`text-[11px] font-medium transition-colors ${
                  isSelected
                    ? "text-[var(--text-primary)] font-semibold"
                    : "text-[var(--text-secondary)]"
                }`}
              >
                {cat.shortLabel}
              </span>
            </button>
          );
        })}
      </div>

      {/* ── View Mode Toggle (3-Column Grid vs Single-Column Feed) ── */}
      <div
        className="sticky top-[52px] z-30 grid grid-cols-2 bg-[var(--background)]/95 backdrop-blur-md border-b border-[var(--border)]"
        role="tablist"
        aria-label="Layout view toggle"
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "grid"}
          onClick={() => setViewMode("grid")}
          className={`flex items-center justify-center gap-2 py-3 text-xs font-semibold border-b-2 transition-colors ${
            viewMode === "grid"
              ? "border-[var(--text-primary)] text-[var(--text-primary)]"
              : "border-transparent text-[var(--text-muted)]"
          }`}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="3" y="3" width="7" height="7" rx="1" />
            <rect x="14" y="3" width="7" height="7" rx="1" />
            <rect x="3" y="14" width="7" height="7" rx="1" />
            <rect x="14" y="14" width="7" height="7" rx="1" />
          </svg>
          Grid
        </button>

        <button
          type="button"
          role="tab"
          aria-selected={viewMode === "feed"}
          onClick={() => setViewMode("feed")}
          className={`flex items-center justify-center gap-2 py-3 text-xs font-semibold border-b-2 transition-colors ${
            viewMode === "feed"
              ? "border-[var(--text-primary)] text-[var(--text-primary)]"
              : "border-transparent text-[var(--text-muted)]"
          }`}
        >
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
            <rect x="3" y="4" width="18" height="12" rx="2" />
            <path strokeLinecap="round" d="M3 20h18" />
          </svg>
          Feed
        </button>
      </div>

      {/* ── Content Area ── */}
      {loading ? (
        <div className="grid grid-cols-3 gap-[2px] pt-[2px]">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="aspect-square skeleton-shimmer" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <div className="py-16 px-6 text-center text-[var(--text-muted)]">
          <p className="text-sm font-medium">No items in this category yet.</p>
          <button
            type="button"
            onClick={() => onSelectCategory("all")}
            className="mt-3 text-xs font-semibold text-[var(--accent)]"
          >
            View all work
          </button>
        </div>
      ) : viewMode === "grid" ? (
        /* ── 3-Column Square Photo Grid ── */
        <div className="grid grid-cols-3 gap-[2px] pt-[2px]">
          {items.map((item, idx) => {
            const cover = item.images[0];
            const isMulti = item.images.length > 1;
            const isPortrait =
              cover.src.includes("profile.png") ||
              cover.src.includes("jikesh.png") ||
              cover.src.includes("Jikesh.jpg") ||
              cover.src.includes("profile-avatar");
            const isCutout =
              cover.src.includes("profile.png") || cover.src.includes("jikesh.png");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenLightbox(item, 0)}
                className="relative aspect-square overflow-hidden group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
                aria-label={`Open ${item.title}`}
              >
                <SmoothImage
                  src={cover.src}
                  alt={cover.alt}
                  sizes="33vw"
                  priority={idx < 3}
                  studioBackdrop={isCutout}
                  objectPosition={isPortrait ? "center top" : "center"}
                  containerClassName="w-full h-full"
                  className="group-active:scale-95 transition-transform duration-300"
                />
                {/* Multi-photo stack indicator */}
                {isMulti && (
                  <span
                    className="absolute top-2 right-2 z-20 text-white drop-shadow"
                    aria-label={`${item.images.length} photos`}
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M4 6a2 2 0 012-2h10a2 2 0 012 2v10a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm16 3v9a2 2 0 01-2 2H9v-2h9V9h2z" />
                    </svg>
                  </span>
                )}
              </button>
            );
          })}
        </div>
      ) : (
        /* ── Single-Column Vertical Feed ── */
        <div className="divide-y divide-[var(--border)]">
          {items.map((item, idx) => {
            const isLiked = !!likedIds[item.id];
            const isSaved = !!savedIds[item.id];
            return (
              <article key={item.id} className="pb-5 bg-[var(--background)]">
                {/* Post Header */}
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <SmoothImage
                      src={PROFILE_META.avatar}
                      alt={PROFILE_META.name}
                      sizes="32px"
                      studioBackdrop
                      objectPosition="center top"
                      containerClassName="w-8 h-8 rounded-full border border-[var(--border)] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-[var(--text-primary)] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[var(--text-muted)] truncate">
                        {item.location || item.subtitle}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(item, 0)}
                    className="text-xs font-semibold text-[var(--accent)] px-2 py-1"
                  >
                    Expand
                  </button>
                </div>

                {/* Full-Width Swipeable Photo Carousel */}
                <PhotoCarousel
                  images={item.images}
                  aspectClassName="aspect-[4/3]"
                  sizes="100vw"
                  priority={idx === 0}
                  onImageClick={(slideIdx) => onOpenLightbox(item, slideIdx)}
                />

                {/* Action Bar */}
                <div className="flex items-center justify-between px-3.5 pt-3 pb-2">
                  <div className="flex items-center gap-4">
                    <button
                      type="button"
                      onClick={() => toggleLike(item.id)}
                      aria-label={isLiked ? "Unlike" : "Like"}
                      aria-pressed={isLiked}
                      className={`active:scale-90 transition-transform ${
                        isLiked ? "text-rose-500" : "text-[var(--text-primary)]"
                      }`}
                    >
                      <svg
                        className="w-6 h-6"
                        viewBox="0 0 24 24"
                        fill={isLiked ? "currentColor" : "none"}
                        stroke="currentColor"
                        strokeWidth={1.9}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12z"
                        />
                      </svg>
                    </button>

                    <button
                      type="button"
                      onClick={() => onOpenLightbox(item, 0)}
                      aria-label="Open full view"
                      className="text-[var(--text-primary)] active:scale-90 transition-transform"
                    >
                      <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                      </svg>
                    </button>

                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--accent-soft)] text-[var(--accent)] text-[11px] font-semibold"
                      >
                        Live ↗
                      </a>
                    )}
                    {item.github && (
                      <a
                        href={item.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--surface-subtle)] text-[var(--text-secondary)] text-[11px] font-semibold"
                      >
                        GitHub
                      </a>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleSave(item.id)}
                    aria-label={isSaved ? "Remove bookmark" : "Bookmark"}
                    aria-pressed={isSaved}
                    className="text-[var(--text-primary)] active:scale-90 transition-transform"
                  >
                    <svg
                      className="w-5 h-5"
                      viewBox="0 0 24 24"
                      fill={isSaved ? "currentColor" : "none"}
                      stroke="currentColor"
                      strokeWidth={1.9}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M17.593 3.322c1.1.128 1.907 1.077 1.907 2.185V21L12 17.25 4.5 21V5.507c0-1.108.806-2.057 1.907-2.185a48.507 48.507 0 0111.186 0z"
                      />
                    </svg>
                  </button>
                </div>

                {/* Caption & Tags */}
                <div className="px-3.5 space-y-2">
                  <p className="text-[13px] text-[var(--text-secondary)] leading-relaxed">
                    <span className="font-bold text-[var(--text-primary)] mr-1.5">
                      {PROFILE_META.handle}
                    </span>
                    {item.description}
                  </p>
                  {item.tech.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.tech.map((tag) => (
                        <span
                          key={tag}
                          className="text-[11px] font-medium text-[var(--accent)]"
                        >
                          #{tag.replace(/\s+/g, "")}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
