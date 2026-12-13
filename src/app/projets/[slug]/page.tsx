import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Gallery from "@/components/Gallery";
import { getProject, projectCover, projectImages, projects } from "@/data/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? { title: project.title, description: project.summary } : {};
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const idx = projects.indexOf(project);
  const next = projects[(idx + 1) % projects.length];
  const images = projectImages(project);

  const meta = [
    { label: "Mon rôle", value: project.role },
    { label: "Catégorie", value: project.category },
    { label: "Année", value: project.year },
    ...(project.credits ?? []),
  ];

  return (
    <article>
      {/* HERO */}
      <section className="relative flex h-[85svh] items-end overflow-hidden">
        <Image src={projectCover(project)} alt={project.title} fill priority sizes="100vw" className="object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-[1600px] px-6 pb-12 md:px-10">
          <Link href="/#projets" className="mb-8 inline-block text-xs uppercase tracking-[0.3em] text-paper/70 hover:text-accent">
            ← Tous les projets
          </Link>
          <h1 className="font-display text-[16vw] uppercase leading-[0.85] md:text-[9vw]">{project.title}</h1>
        </div>
      </section>

      {/* INFOS */}
      <section className="mx-auto grid max-w-[1600px] gap-12 px-6 py-20 md:grid-cols-12 md:px-10">
        <dl className="grid grid-cols-2 gap-6 self-start md:col-span-4 md:grid-cols-1">
          {meta.map((m) => (
            <div key={m.label} className="border-t border-line pt-3">
              <dt className="text-xs uppercase tracking-[0.3em] text-muted">{m.label}</dt>
              <dd className="mt-1 text-lg">{m.value}</dd>
            </div>
          ))}
        </dl>
        <div className="space-y-6 text-lg leading-relaxed text-paper/85 md:col-span-7 md:col-start-6">
          <p className="text-2xl leading-snug text-paper md:text-3xl">{project.summary}</p>
          {project.description.map((para, i) => (
            <p key={i}>{para}</p>
          ))}
        </div>
      </section>

      {/* VIDÉO (optionnelle) */}
      {project.videoUrl && (
        <section className="mx-auto max-w-[1600px] px-6 pb-20 md:px-10">
          <div className="relative aspect-video bg-line">
            <iframe
              src={project.videoUrl}
              title={project.title}
              className="absolute inset-0 h-full w-full"
              allow="autoplay; fullscreen; picture-in-picture"
              allowFullScreen
            />
          </div>
        </section>
      )}

      {/* GALERIE */}
      <section className="mx-auto max-w-[1600px] px-6 pb-24 md:px-10">
        <h2 className="mb-8 text-xs uppercase tracking-[0.3em] text-muted">Images du projet</h2>
        <Gallery images={images} title={project.title} />
      </section>

      {/* PROJET SUIVANT */}
      <Link href={`/projets/${next.slug}`} className="group relative block h-[50svh] overflow-hidden border-t border-line">
        <Image
          src={projectCover(next)}
          alt={next.title}
          fill
          sizes="100vw"
          className="object-cover opacity-40 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-60"
        />
        <div className="relative flex h-full flex-col items-center justify-center text-center">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-paper/70">Projet suivant</p>
          <p className="font-display text-6xl uppercase md:text-8xl">{next.title}</p>
        </div>
      </Link>
    </article>
  );
}
