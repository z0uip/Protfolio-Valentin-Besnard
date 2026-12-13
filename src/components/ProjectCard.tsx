import Image from "next/image";
import Link from "next/link";
import { type Project, projectCover } from "@/data/projects";

export default function ProjectCard({ project, index }: { project: Project; index: number }) {
  const reversed = index % 2 === 1;
  return (
    <Link
      href={`/projets/${project.slug}`}
      className="group grid items-center gap-6 border-t border-line py-12 md:grid-cols-12 md:gap-10 md:py-16"
    >
      <div
        className={`relative aspect-video overflow-hidden bg-line md:col-span-7 ${reversed ? "md:order-2 md:col-start-6" : ""}`}
      >
        <Image
          src={projectCover(project)}
          alt={project.title}
          fill
          sizes="(min-width: 768px) 58vw, 100vw"
          className="object-cover transition duration-700 ease-out group-hover:scale-[1.04] group-hover:brightness-110"
          priority={index === 0}
        />
      </div>

      <div className={`md:col-span-5 ${reversed ? "md:order-1 md:col-start-1 md:row-start-1" : ""}`}>
        <p className="mb-4 flex gap-4 text-xs uppercase tracking-[0.3em] text-muted">
          <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
          <span>{project.category}</span>
          <span>{project.year}</span>
        </p>
        <h3 className="font-display text-5xl uppercase leading-[0.9] md:text-7xl">{project.title}</h3>
        <p className="mt-5 max-w-md text-muted">{project.summary}</p>
        <span className="mt-8 inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em]">
          Voir le projet
          <span className="inline-block transition-transform duration-300 group-hover:translate-x-2">→</span>
        </span>
      </div>
    </Link>
  );
}
