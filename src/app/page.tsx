import BackgroundSlideshow from "@/components/BackgroundSlideshow";
import ProjectCard from "@/components/ProjectCard";
import Reveal from "@/components/Reveal";
import Skills from "@/components/Skills";
import { projects, projectCover } from "@/data/projects";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <BackgroundSlideshow images={projects.map(projectCover)} />
      <section className="relative flex min-h-[100svh] flex-col justify-end">
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-16 md:px-10 md:pb-24">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-accent">Monteur vidéo · Postproduction</p>
          <h1 className="font-display text-[18vw] uppercase leading-[0.82] md:text-[12vw]">
            Valentin
            <br />
            Besnard
          </h1>
          <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <p className="max-w-xl text-lg text-paper/80">
              Montage, étalonnage et réalisation : courts-métrages, aftermovies et films d&apos;événement.
              Actuellement en Cycle Pro Cinéma &amp; TV à Travelling.
            </p>
            <a href="#projets" className="text-sm uppercase tracking-[0.2em] hover:text-accent">
              Découvrir les projets ↓
            </a>
          </div>
        </div>
      </section>

      {/* PROJETS */}
      <section id="projets" className="mx-auto max-w-[1600px] px-6 py-24 md:px-10">
        <div className="mb-8 flex items-baseline justify-between">
          <h2 className="text-xs uppercase tracking-[0.3em] text-muted">Projets sélectionnés</h2>
          <span className="text-xs text-muted">{String(projects.length).padStart(2, "0")}</span>
        </div>
        {projects.map((p, i) => (
          <Reveal key={p.slug} from={i % 2 === 0 ? "left" : "right"}>
            <ProjectCard project={p} index={i} />
          </Reveal>
        ))}
      </section>

      {/* COMPÉTENCES */}
      <Skills />
    </>
  );
}
