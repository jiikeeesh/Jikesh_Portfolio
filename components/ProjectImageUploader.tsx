"use client";

import { useRef, useState } from "react";

interface ProjectImageUploaderProps {
  images: string[];
  onChange: (images: string[]) => void;
  maxImages?: number;
}

const MAX_DIMENSION = 1400;
const QUALITY = 0.82;

/**
 * Compresses an uploaded image File into a lightweight WebP (or JPEG fallback)
 * base64 Data URL suitable for storing directly in Neon Postgres TEXT[].
 */
async function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error(`Failed to read ${file.name}`));
    reader.onload = () => {
      const img = new window.Image();
      img.onerror = () => reject(new Error(`Invalid image file: ${file.name}`));
      img.onload = () => {
        let { width, height } = img;
        if (width > MAX_DIMENSION || height > MAX_DIMENSION) {
          if (width >= height) {
            height = Math.round((height * MAX_DIMENSION) / width);
            width = MAX_DIMENSION;
          } else {
            width = Math.round((width * MAX_DIMENSION) / height);
            height = MAX_DIMENSION;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          reject(new Error("Canvas not supported in this browser"));
          return;
        }
        ctx.drawImage(img, 0, 0, width, height);

        // Prefer WebP for smaller Neon storage footprint; fallback to JPEG
        let dataUrl = canvas.toDataURL("image/webp", QUALITY);
        if (!dataUrl.startsWith("data:image/webp")) {
          dataUrl = canvas.toDataURL("image/jpeg", QUALITY);
        }
        resolve(dataUrl);
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

function formatDataUrlKB(src: string): string | null {
  if (!src.startsWith("data:")) return null;
  const base64Part = src.split(",")[1] || "";
  const bytes = Math.round((base64Part.length * 3) / 4);
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function ProjectImageUploader({
  images,
  onChange,
  maxImages = 6,
}: ProjectImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [compressing, setCompressing] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [urlInput, setUrlInput] = useState("");
  const [error, setError] = useState("");

  const processFiles = async (fileList: FileList | null) => {
    if (!fileList || fileList.length === 0) return;
    setError("");

    const remaining = maxImages - images.length;
    if (remaining <= 0) {
      setError(`Maximum of ${maxImages} photos per project reached.`);
      return;
    }

    const selected = Array.from(fileList)
      .filter((f) => f.type.startsWith("image/"))
      .slice(0, remaining);

    if (selected.length === 0) {
      setError("Please select valid image files (JPG, PNG, WebP, GIF).");
      return;
    }

    setCompressing(true);
    try {
      const compressed = await Promise.all(selected.map(compressImageToDataUrl));
      onChange([...images, ...compressed]);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Failed to process image upload."
      );
    } finally {
      setCompressing(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  };

  const handleAddUrl = () => {
    const trimmed = urlInput.trim();
    if (!trimmed) return;
    if (images.length >= maxImages) {
      setError(`Maximum of ${maxImages} photos per project reached.`);
      return;
    }
    setError("");
    onChange([...images, trimmed]);
    setUrlInput("");
  };

  const removeImage = (index: number) => {
    onChange(images.filter((_, idx) => idx !== index));
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    const target = index + direction;
    if (target < 0 || target >= images.length) return;
    const next = [...images];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <label className="block text-sm font-medium text-[var(--text-secondary)]">
          Project Photos{" "}
          <span className="text-[var(--text-muted)] font-normal">
            (stored directly in Neon DB • up to {maxImages})
          </span>
        </label>
        <span className="text-xs text-[var(--text-muted)] font-mono">
          {images.length}/{maxImages}
        </span>
      </div>

      {/* Dropzone */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragActive(true);
        }}
        onDragLeave={() => setDragActive(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragActive(false);
          processFiles(e.dataTransfer.files);
        }}
        onClick={() => fileInputRef.current?.click()}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            fileInputRef.current?.click();
          }
        }}
        className={`rounded-2xl border-2 border-dashed p-6 text-center cursor-pointer transition-all ${
          dragActive
            ? "border-[var(--accent)] bg-[var(--accent-soft)]"
            : "border-[var(--border-strong)] hover:border-[var(--accent)] bg-[var(--background)]"
        }`}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          multiple
          onChange={(e) => processFiles(e.target.files)}
          className="hidden"
        />
        <div className="flex flex-col items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-[var(--surface-subtle)] flex items-center justify-center text-[var(--accent)]">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 4v12m0-12l-4 4m4-4l4 4" />
            </svg>
          </div>
          <p className="text-sm font-semibold text-[var(--text-primary)]">
            {compressing
              ? "Compressing & encoding photos..."
              : "Click to upload or drag & drop photos here"}
          </p>
          <p className="text-xs text-[var(--text-muted)]">
            Auto-compressed to crisp WebP and saved directly in Neon Postgres. First photo is the cover.
          </p>
        </div>
      </div>

      {/* Optional URL paste */}
      <div className="flex gap-2">
        <input
          type="text"
          value={urlInput}
          onChange={(e) => setUrlInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              e.preventDefault();
              handleAddUrl();
            }
          }}
          placeholder="Or paste an image path / URL (e.g. /gallery/photo.png or https://...)"
          className="flex-1 px-4 py-2.5 rounded-xl neu-inset text-sm text-[var(--text-primary)] placeholder-[var(--text-muted)] bg-[var(--background)]"
        />
        <button
          type="button"
          onClick={handleAddUrl}
          className="px-4 py-2.5 rounded-xl neu-flat text-xs font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] shrink-0"
        >
          + Add URL
        </button>
      </div>

      {error && (
        <p className="text-xs text-red-500 font-medium">{error}</p>
      )}

      {/* Uploaded Previews */}
      {images.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-1">
          {images.map((src, idx) => {
            const sizeLabel = formatDataUrlKB(src);
            return (
              <div
                key={`${idx}-${src.slice(0, 32)}`}
                className="relative group rounded-xl overflow-hidden border border-[var(--border-strong)] bg-[var(--surface-subtle)] aspect-[4/3]"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={src}
                  alt={`Project upload ${idx + 1}`}
                  className="w-full h-full object-cover"
                />

                {/* Top Badges */}
                <div className="absolute top-2 left-2 right-2 flex items-center justify-between gap-1">
                  {idx === 0 ? (
                    <span className="px-2 py-0.5 rounded-full bg-blue-600 text-white text-[10px] font-bold shadow">
                      Cover
                    </span>
                  ) : (
                    <span className="px-2 py-0.5 rounded-full bg-black/60 text-white text-[10px] font-mono">
                      #{idx + 1}
                    </span>
                  )}
                  {sizeLabel && (
                    <span className="px-2 py-0.5 rounded-full bg-black/60 text-white/90 text-[10px] font-mono">
                      {sizeLabel}
                    </span>
                  )}
                </div>

                {/* Controls Bar */}
                <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/80 to-transparent flex items-center justify-between gap-1">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => moveImage(idx, -1)}
                      disabled={idx === 0}
                      title="Move left"
                      className="w-6 h-6 rounded-md bg-white/15 hover:bg-white/30 disabled:opacity-30 text-white text-xs flex items-center justify-center"
                    >
                      ←
                    </button>
                    <button
                      type="button"
                      onClick={() => moveImage(idx, 1)}
                      disabled={idx === images.length - 1}
                      title="Move right"
                      className="w-6 h-6 rounded-md bg-white/15 hover:bg-white/30 disabled:opacity-30 text-white text-xs flex items-center justify-center"
                    >
                      →
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    title="Remove photo"
                    className="px-2 py-0.5 rounded-md bg-red-500/85 hover:bg-red-500 text-white text-[10px] font-semibold"
                  >
                    Remove
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
