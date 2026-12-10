"use client";

import { useEffect, useRef, useState } from "react";
import type { ShowcaseItem } from "../lib/gallery";
import SmoothImage from "./SmoothImage";

interface LightboxProps {
  item: ShowcaseItem | null;
  initialIndex?: number;
  onClose: () => void;
}

export default function Lightbox({
  item,
  initialIndex = 0,
  onClose,
}: LightboxProps) {
  if (!item) return null;
  return (
    <LightboxModal
      key={`${item.id}-${initialIndex}`}
      item={item}
      initialIndex={initialIndex}
      onClose={onClose}
    />
  );
}

function LightboxModal({
  item,
  initialIndex,
  onClose,
}: {
  item: ShowcaseItem;
  initialIndex: number;
  onClose: () => void;
}) {
  const [currentIndex, setCurrentIndex] = useState(initialIndex);
  const [dragOffsetX, setDragOffsetX] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowRight") {
        setCurrentIndex((prev) => (prev + 1) % item.images.length);
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((prev) => (prev - 1 + item.images.length) % item.images.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  const total = item.images.length;
  const activeImage = item.images[currentIndex] || item.images[0];
  const isPortrait =
    activeImage.src.includes("profile.png") ||
    activeImage.src.includes("jikesh.png") ||
    activeImage.src.includes("Jikesh.jpg") ||
    activeImage.src.includes("profile-avatar");
  const isCutout =
    activeImage.src.includes("profile.png") || activeImage.src.includes("jikesh.png");

  const goNext = () => setCurrentIndex((prev) => (prev + 1) % total);
  const goPrev = () => setCurrentIndex((prev) => (prev - 1 + total) % total);

  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    setDragOffsetX(0);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const dx = e.touches[0].clientX - touchStartRef.current.x;
    if (total > 1) {
      setDragOffsetX(Math.max(-90, Math.min(90, dx * 0.45)));
    }
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;

    touchStartRef.current = null;
    setDragOffsetX(0);

    // Vertical swipe down to dismiss
    if (dy > 90 && Math.abs(dy) > Math.abs(dx)) {
      onClose();
      return;
    }
    // Horizontal swipe to navigate slides
    if (total > 1 && Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-xl animate-modal-backdrop p-0 md:p-6"
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} gallery viewer`}
      onClick={onClose}
    >
      {/* Top Bar */}
      <div
        className="fixed top-0 left-0 right-0 z-30 flex items-center justify-between px-4 py-3 md:px-6 md:py-4 bg-gradient-to-b from-black/70 to-transparent"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-white">
          <span className="text-sm font-semibold tracking-tight">{item.title}</span>
          {total > 1 && (
            <span className="text-xs text-white/70 font-mono">
              {currentIndex + 1} / {total}
            </span>
          )}
        </div>
        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      {/* Main Container */}
      <div
        className="relative w-full max-w-5xl max-h-[92vh] flex flex-col md:grid md:grid-cols-12 md:gap-6 items-center animate-modal-content overflow-y-auto md:overflow-visible"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Photo Stage */}
        <div className="relative w-full md:col-span-8 flex items-center justify-center px-3 pt-14 md:p-0">
          <div
            className="relative w-full aspect-[4/3] md:aspect-[16/11] rounded-2xl overflow-hidden shadow-2xl border border-white/10 transition-transform duration-200 ease-out"
            style={{
              transform: dragOffsetX ? `translate3d(${dragOffsetX}px, 0, 0)` : undefined,
            }}
          >
            <SmoothImage
              key={activeImage.src}
              src={activeImage.src}
              alt={activeImage.alt}
              sizes="(max-width: 768px) 100vw, 70vw"
              priority
              studioBackdrop={isCutout}
              objectPosition={isPortrait ? "center top" : "center"}
              containerClassName="w-full h-full"
            />
          </div>

          {/* Prev / Next Navigation Buttons */}
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous image"
                className="absolute left-5 md:left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center border border-white/15 backdrop-blur-md transition-transform active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next image"
                className="absolute right-5 md:right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/60 hover:bg-black/85 text-white flex items-center justify-center border border-white/15 backdrop-blur-md transition-transform active:scale-95"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2.2} viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}
        </div>

        {/* Details & Caption Panel */}
        <div className="w-full md:col-span-4 px-5 py-5 md:p-6 md:rounded-2xl md:bg-white/[0.06] md:border md:border-white/10 text-white space-y-4">
          <div>
            <p className="text-xs uppercase tracking-widest text-blue-400 font-semibold">
              {item.subtitle}
            </p>
            <h3 className="text-xl md:text-2xl font-bold mt-1 tracking-tight">
              {item.title}
            </h3>
            {item.location && (
              <p className="text-xs text-white/60 mt-1">{item.location}</p>
            )}
          </div>

          <p className="text-sm text-white/80 leading-relaxed">
            {activeImage.caption || item.description}
          </p>

          {activeImage.caption && activeImage.caption !== item.description && (
            <p className="text-xs text-white/60 leading-relaxed border-t border-white/10 pt-3">
              {item.description}
            </p>
          )}

          {/* Tags */}
          {item.tech.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {item.tech.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-full text-xs font-medium bg-white/10 text-white/85"
                >
                  {tag}
                </span>
              ))}
            </div>
          )}

          {/* Slide thumbnails */}
          {total > 1 && (
            <div className="flex items-center gap-2 pt-2">
              {item.images.map((thumb, idx) => (
                <button
                  key={`${thumb.src}-${idx}`}
                  type="button"
                  onClick={() => setCurrentIndex(idx)}
                  aria-label={`View slide ${idx + 1}`}
                  className={`relative w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${
                    idx === currentIndex
                      ? "border-blue-400 scale-105"
                      : "border-transparent opacity-55 hover:opacity-90"
                  }`}
                >
                  <SmoothImage
                    src={thumb.src}
                    alt={thumb.alt}
                    sizes="48px"
                    containerClassName="w-full h-full"
                  />
                </button>
              ))}
            </div>
          )}

          {/* Action Links */}
          {(item.link || item.github) && (
            <div className="flex flex-wrap gap-3 pt-2">
              {item.link && (
                <a
                  href={item.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition-colors"
                >
                  View Live
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {item.github && (
                <a
                  href={item.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors"
                >
                  Source Code
                </a>
              )}
            </div>
          )}

          <p className="hidden md:block text-[11px] text-white/40 pt-1">
            Tip: Use ← → arrow keys to navigate or Esc to close.
          </p>
        </div>
      </div>
    </div>
  );
}
