import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-[80svh] flex-col items-center justify-center gap-6 px-6 text-center">
      <p className="font-display text-8xl">404</p>
      <Link href="/" className="text-sm uppercase tracking-[0.2em] hover:text-accent">← Retour à l&apos;accueil</Link>
    </section>
  );
}
