"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";

// Diaporama fixé en arrière-plan : un voile sombre s'épaissit au scroll
// pour que les images restent présentes sans prendre toute l'attention.
const MIN_DIM = 0; // voile en haut de page
const MAX_DIM = 0.82; // voile une fois la première page défilée
// TEST fluidité : false = une seule image fixe, sans zoom ni diaporama.
// Repasser à true pour retrouver le diaporama.
const SLIDESHOW = false;

export default function BackgroundSlideshow({ images }: { images: string[] }) {
  // Le voile est modifié directement (sans état React) et au plus une fois
  // par image affichée : aucun re-rendu pendant le scroll.
  const veil = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const progress = Math.min(window.scrollY / (window.innerHeight * 0.8), 1);
      if (veil.current) veil.current.style.opacity = String(MIN_DIM + (MAX_DIM - MIN_DIM) * progress);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10" aria-hidden>
      {SLIDESHOW ? (
        images.map((src, i) => (
          <div
            key={src}
            className="hero-slide absolute inset-0"
            style={{ animationDelay: `${i * 5}s`, animationDuration: `${images.length * 5}s` }}
          >
            <Image src={src} alt="" fill sizes="100vw" className="object-cover" priority={i === 0} />
          </div>
        ))
      ) : (
        <Image src={images[0]} alt="" fill sizes="100vw" className="object-cover" priority />
      )}
      {/* dégradé fixe pour la lisibilité du titre */}
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-ink/20" />
      {/* voile qui s'assombrit au scroll */}
      <div ref={veil} className="absolute inset-0 bg-ink will-change-[opacity]" style={{ opacity: MIN_DIM }} />
    </div>
  );
}
