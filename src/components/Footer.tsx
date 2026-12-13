export default function Footer() {
  return (
    <footer id="contact" className="border-t border-line">
      <div className="mx-auto grid max-w-[1600px] gap-10 px-6 py-20 md:grid-cols-2 md:px-10">
        <div>
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-muted">Contact</p>
          <a
            href="mailto:valentin.besnard2206@gmail.com"
            className="font-display text-4xl uppercase leading-none transition-colors hover:text-accent md:text-6xl"
          >
            Travaillons
            <br />
            ensemble
          </a>
        </div>
        <div className="flex flex-col justify-end gap-2 text-sm text-muted md:items-end">
          <a href="mailto:valentin.besnard2206@gmail.com" className="hover:text-paper">
            valentin.besnard2206@gmail.com
          </a>
          <p>Montpellier · France</p>
          <p className="mt-6 text-xs">© {new Date().getFullYear()} Valentin Besnard</p>
        </div>
      </div>
    </footer>
  );
}
