import { siDavinciresolve } from "simple-icons";

// Compétences tirées du CV de Valentin.
// Les logos Adobe ne sont pas dans Simple Icons (retirés à la demande d'Adobe) :
// on affiche leurs abréviations, dans des pastilles de même style que les logos.
type Software = { name: string; note?: string } & ({ path: string } | { short: string });

const SOFTWARE: Software[] = [
  { name: "Premiere Pro", short: "Pr" },
  { name: "After Effects", short: "Ae" },
  { name: "DaVinci Resolve", path: siDavinciresolve.path },
  { name: "Photoshop", short: "Ps" },
  { name: "Avid Media Composer", short: "Av", note: "notions" },
];

const SKILLS = [
  "Montage vidéo et postproduction",
  "Étalonnage",
  "Captation vidéo",
  "Éclairage et lumière",
  "Effets visuels et motion design",
  "Réalisation et mise en scène",
];

export default function Skills() {
  return (
    <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-10">
      <div className="grid gap-12 border-t border-line pt-12 md:grid-cols-12">
        <div className="md:col-span-6">
          <h2 className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">Logiciels</h2>
          <ul className="flex flex-wrap gap-6">
            {SOFTWARE.map((s) => (
              <li key={s.name} className="group flex w-20 flex-col items-center gap-3 text-center">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:text-accent">
                  {"path" in s ? (
                    <svg viewBox="0 0 24 24" className="h-6 w-6 fill-current" aria-hidden>
                      <path d={s.path} />
                    </svg>
                  ) : (
                    <span className="text-base font-semibold tracking-tight">{s.short}</span>
                  )}
                </span>
                <span className="text-[11px] leading-tight text-muted transition-colors group-hover:text-paper">
                  {s.name}
                  {s.note && <span className="block text-[10px] opacity-60">({s.note})</span>}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 md:col-start-8">
          <h2 className="mb-6 text-xs uppercase tracking-[0.3em] text-muted">Savoir-faire</h2>
          <ul className="flex flex-wrap gap-2">
            {SKILLS.map((s) => (
              <li key={s} className="rounded-full border border-line px-3 py-1.5 text-xs text-muted">
                {s}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
