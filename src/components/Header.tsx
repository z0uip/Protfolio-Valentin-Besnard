import Link from "next/link";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 bg-gradient-to-b from-ink/80 to-transparent">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between px-6 py-5 md:px-10">
        <Link href="/" className="font-display text-xl uppercase tracking-wide">
          Valentin Besnard
        </Link>
        <nav className="flex gap-6 text-sm uppercase tracking-[0.2em]">
          <Link href="/#projets" className="hover:opacity-60">Projets</Link>
          <Link href="/#contact" className="hover:opacity-60">Contact</Link>
        </nav>
      </div>
    </header>
  );
}
