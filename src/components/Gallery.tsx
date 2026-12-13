"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

export default function Gallery({ images, title }: { images: string[]; title: string }) {
  const [open, setOpen] = useState<number | null>(null);

  const go = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(null);
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2">
        {images.map((src, i) => (
          <button
            key={src}
            onClick={() => setOpen(i)}
            className={`group relative aspect-video overflow-hidden bg-line ${i % 3 === 0 ? "md:col-span-2" : ""}`}
            aria-label={`Agrandir l'image ${i + 1}`}
          >
            <Image
              src={src}
              alt={`${title} : image ${i + 1}`}
              fill
              sizes={i % 3 === 0 ? "100vw" : "(min-width: 768px) 50vw, 100vw"}
              className="object-cover transition duration-700 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {open !== null && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-ink/95 p-4 md:p-12"
          onClick={() => setOpen(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="relative h-full w-full" onClick={(e) => e.stopPropagation()}>
            <Image src={images[open]} alt={`${title} : image ${open + 1}`} fill sizes="100vw" className="object-contain" />
          </div>
          <button onClick={() => setOpen(null)} className="absolute right-6 top-5 text-sm uppercase tracking-[0.2em] hover:text-accent">
            Fermer ✕
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(-1); }}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-4 text-3xl hover:text-accent"
            aria-label="Image précédente"
          >
            ←
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); go(1); }}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-4 text-3xl hover:text-accent"
            aria-label="Image suivante"
          >
            →
          </button>
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-xs tracking-[0.3em] text-muted">
            {String(open + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
          </p>
        </div>
      )}
    </>
  );
}
