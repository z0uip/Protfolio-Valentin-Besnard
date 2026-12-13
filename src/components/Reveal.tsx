"use client";

import { useEffect, useRef, useState } from "react";

// Fait glisser son contenu depuis la gauche ou la droite quand il entre à l'écran,
// et le refait disparaître quand il en sort (en remontant comme en descendant).
const VISIBLE_RATIO = 0.25;

export default function Reveal({
  from,
  children,
}: {
  from: "left" | "right";
  children: React.ReactNode;
}) {
  // On observe le conteneur extérieur, qui ne bouge pas : si on observait
  // l'élément animé, son décalage horizontal fausserait la détection.
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    // Visible seulement si au moins 25 % du projet est dans la zone centrale
    // de l'écran (on retire 10 % en haut et en bas) : il disparaît donc
    // avant d'être complètement sorti.
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(entry.intersectionRatio >= VISIBLE_RATIO),
      { threshold: [0, VISIBLE_RATIO], rootMargin: "-10% 0px -10% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref}>
      <div className={`reveal reveal-${from} ${visible ? "is-visible" : ""}`}>{children}</div>
    </div>
  );
}
