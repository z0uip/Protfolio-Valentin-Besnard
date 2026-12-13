// Données des projets : c'est ici qu'on remplacera les textes provisoires.
// Les images sont générées par `bun run images` dans public/projects/<slug>/.

export type Project = {
  slug: string;
  title: string;
  category: string; // ex. "Court-métrage", "Aftermovie"
  year: string;
  role: string; // rôle de Valentin sur le projet
  summary: string; // texte court affiché sur la page d'accueil
  description: string[]; // paragraphes de la page projet
  credits?: { label: string; value: string }[];
  videoUrl?: string; // lien YouTube / Vimeo (optionnel)
  imageCount: number;
  cover?: number; // index (1-based) de l'image de couverture
};

export const projects: Project[] = [
  {
    slug: "smile",
    title: "Smile",
    category: "Court-métrage",
    year: "2026",
    role: "Scénario, réalisation, cadrage, montage et postproduction",
    summary:
      "Un court-métrage personnel, de l'écriture à la postproduction, tourné intégralement avec la DJI Osmo Pocket 3.",
    description: [],
    credits: [{ label: "Durée", value: "Environ 10 min" }],
    imageCount: 10,
  },
  {
    slug: "battle-unity",
    title: "Battle Unity",
    category: "Aftermovie",
    year: "2025",
    role: "Cadreur et monteur",
    summary:
      "Captation et montage de l’aftermovie de Battle Unity, une compétition internationale de breakdance à Caen. Un projet événementiel qui associe l’énergie des danseurs, la dynamique du montage et la recherche visuelle.",
    description: [],
    credits: [
      { label: "Durée", value: "Environ 2 min" },
      { label: "Client", value: "SNT Crew" },
      { label: "Lieu", value: "Caen" },
    ],
    imageCount: 6,
  },
  {
    slug: "cluedo",
    title: "Cluedo",
    category: "Court-métrage",
    year: "2025",
    role: "Scénario, réalisation, cadrage, montage et postproduction",
    summary:
      "Une réalisation personnelle pour laquelle j’ai assuré toutes les étapes de création, de l’écriture au montage final.",
    description: [],
    imageCount: 7,
  },
  {
    slug: "chateau-de-lasson",
    title: "Château de Lasson",
    category: "Aftermovie événementiel",
    year: "2025",
    role: "Cadreur et monteur",
    summary:
      "Captation et montage d’un événement au Château de Lasson, entre architecture, moments de convivialité et ambiance de soirée.",
    description: [],
    imageCount: 5,
  },
  {
    slug: "behind-the-light",
    title: "Behind The Light",
    category: "Court-métrage",
    year: "2026",
    role: "Scénario, réalisation, cadrage, montage et postproduction",
    summary: "Un court-métrage personnel réalisé de l’écriture à la postproduction.",
    description: [],
    imageCount: 3,
  },
];

export function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export function projectImages(p: Project) {
  return Array.from(
    { length: p.imageCount },
    (_, i) => `/projects/${p.slug}/${String(i + 1).padStart(2, "0")}.jpg`,
  );
}

export function projectCover(p: Project) {
  return projectImages(p)[(p.cover ?? 1) - 1];
}
