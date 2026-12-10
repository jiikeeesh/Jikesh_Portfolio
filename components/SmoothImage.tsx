"use client";

import Image from "next/image";
import { useState } from "react";

interface SmoothImageProps {
  src: string;
  alt: string;
  sizes?: string;
  priority?: boolean;
  className?: string;
  containerClassName?: string;
  objectPosition?: string;
  /** Adds a subtle studio backdrop behind transparent PNG cutouts like /profile.png */
  studioBackdrop?: boolean;
}

export default function SmoothImage({
  src,
  alt,
  sizes = "(max-width: 768px) 100vw, 50vw",
  priority = false,
  className = "",
  containerClassName = "",
  objectPosition = "center",
  studioBackdrop = false,
}: SmoothImageProps) {
  const [loaded, setLoaded] = useState(false);
  const [hasError, setHasError] = useState(false);

  const isSvg = src.toLowerCase().endsWith(".svg");
  const isDataUrl = src.startsWith("data:");
  const isExternal = src.startsWith("http://") || src.startsWith("https://");
  const isApiMedia = src.startsWith("/api/media/");
  const shouldBypassOptimizer = isSvg || isDataUrl || isExternal || isApiMedia;

  return (
    <div
      className={`relative overflow-hidden ${
        studioBackdrop
          ? "bg-gradient-to-br from-slate-200 via-zinc-100 to-blue-100 dark:from-zinc-800 dark:via-zinc-900 dark:to-slate-900"
          : "bg-[var(--skeleton-base)]"
      } ${containerClassName}`}
    >
      {/* Hardware-accelerated skeleton shimmer until loaded */}
      {!loaded && !hasError && (
        <div
          className="absolute inset-0 skeleton-shimmer z-10 pointer-events-none"
          aria-hidden="true"
        />
      )}

      {hasError ? (
        <div className="absolute inset-0 flex items-center justify-center bg-[var(--surface-subtle)] text-[var(--text-muted)] text-xs font-medium px-4 text-center">
          Image unavailable
        </div>
      ) : (
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          priority={priority}
          loading={priority ? "eager" : "lazy"}
          unoptimized={shouldBypassOptimizer}
          onLoad={() => setLoaded(true)}
          onError={() => setHasError(true)}
          style={{ objectPosition }}
          className={`object-cover transition-[opacity,transform] duration-500 ease-out will-change-[opacity,transform] ${
            loaded ? "opacity-100 scale-100" : "opacity-0 scale-[1.03]"
          } ${className}`}
        />
      )}
    </div>
  );
}
