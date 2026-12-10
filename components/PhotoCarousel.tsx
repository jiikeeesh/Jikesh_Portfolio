"use client";

import { useRef, useState } from "react";
import type { GalleryImage } from "../lib/gallery";
import SmoothImage from "./SmoothImage";

interface PhotoCarouselProps {
  images: GalleryImage[];
  aspectClassName?: string;
  sizes?: string;
  priority?: boolean;
  onImageClick?: (slideIndex: number) => void;
  showCounter?: boolean;
  roundedClassName?: string;
}

export default function PhotoCarousel({
  images,
  aspectClassName = "aspect-[4/3]",
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  onImageClick,
  showCounter = true,
  roundedClassName = "",
}: PhotoCarouselProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el || el.clientWidth === 0) return;
    const nextIdx = Math.round(el.scrollLeft / el.clientWidth);
    if (nextIdx !== activeIndex && nextIdx >= 0 && nextIdx < images.length) {
      setActiveIndex(nextIdx);
    }
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const clamped = Math.max(0, Math.min(images.length - 1, idx));
    el.scrollTo({ left: clamped * el.clientWidth, behavior: "smooth" });
    setActiveIndex(clamped);
  };

  const hasMultiple = images.length > 1;

  return (
    <div className={`relative group select-none overflow-hidden ${roundedClassName}`}>
      {/* Horizontal snap-scroll track */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="flex overflow-x-auto snap-x snap-mandatory no-scrollbar scroll-smooth"
        role="region"
        aria-roledescription="carousel"
        aria-label="Project photo gallery"
      >
        {images.map((img, idx) => {
          const isPortrait =
            img.src.includes("profile.png") ||
            img.src.includes("jikesh.png") ||
            img.src.includes("Jikesh.jpg") ||
            img.src.includes("profile-avatar");
          const isCutout =
            img.src.includes("profile.png") || img.src.includes("jikesh.png");
          return (
            <button
              key={`${img.src}-${idx}`}
              type="button"
              onClick={() => onImageClick?.(idx)}
              className={`relative w-full shrink-0 snap-center block text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)] ${aspectClassName}`}
              aria-label={`View ${img.alt} in lightbox`}
            >
              <SmoothImage
                src={img.src}
                alt={img.alt}
                sizes={sizes}
                priority={priority && idx === 0}
                studioBackdrop={isCutout}
                objectPosition={isPortrait ? "center top" : "center"}
                containerClassName="w-full h-full"
                className="group-hover:scale-[1.02] transition-transform duration-500"
              />
            </button>
          );
        })}
      </div>

      {/* Multi-photo counter badge */}
      {hasMultiple && showCounter && (
        <div
          className="absolute top-3 right-3 z-20 px-2.5 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[11px] font-semibold tracking-wide pointer-events-none"
          aria-live="polite"
        >
          {activeIndex + 1}/{images.length}
        </div>
      )}

      {/* Desktop prev/next controls (hidden on touch-only mobile where swipe is natural) */}
      {hasMultiple && (
        <>
          {activeIndex > 0 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                scrollToSlide(activeIndex - 1);
              }}
              aria-label="Previous photo"
              className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 backdrop-blur-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}
          {activeIndex < images.length - 1 && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                scrollToSlide(activeIndex + 1);
              }}
              aria-label="Next photo"
              className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 text-white items-center justify-center opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 backdrop-blur-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </>
      )}

      {/* Pagination Dots */}
      {hasMultiple && (
        <div
          className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 px-2 py-1 rounded-full bg-black/40 backdrop-blur-sm"
          role="tablist"
          aria-label="Slide indicators"
        >
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              aria-label={`Go to photo ${idx + 1}`}
              onClick={(e) => {
                e.stopPropagation();
                scrollToSlide(idx);
              }}
              className={`rounded-full transition-all duration-200 ${
                idx === activeIndex
                  ? "w-4 h-1.5 bg-white"
                  : "w-1.5 h-1.5 bg-white/50 hover:bg-white/80"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
