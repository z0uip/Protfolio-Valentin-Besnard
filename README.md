# Portfolio Valentin Besnard

Portfolio de **Valentin Besnard**, monteur vidéo (montage, étalonnage, réalisation) : courts-métrages, aftermovies et films d'événement.

Site construit avec [Next.js](https://nextjs.org) 16 (App Router), React 19, TypeScript et Tailwind CSS 4.

## Démarrer

Le projet utilise [Bun](https://bun.sh) (Node.js fonctionne aussi avec `npm`).

```bash
bun install      # installer les dépendances
bun run dev      # serveur de développement : http://localhost:3000
bun run build    # build de production
bun run start    # lancer le build de production
```

## Structure

```
src/
  app/
    page.tsx                 page d'accueil (hero, liste des projets, compétences)
    projets/[slug]/page.tsx  page détaillée d'un projet
    layout.tsx               en-tête, pied de page, polices
    globals.css              couleurs, animations (diaporama, apparition des projets)
  components/
    BackgroundSlideshow.tsx  fond fixe de l'accueil + voile qui s'assombrit au scroll
    ProjectCard.tsx          carte d'un projet sur l'accueil
    Reveal.tsx               glissement des projets depuis le bord de l'écran
    Gallery.tsx              galerie d'images avec agrandissement (lightbox)
    Skills.tsx               logiciels et savoir-faire
    Header.tsx / Footer.tsx
  data/
    projects.ts              textes et informations de chaque projet
public/projects/<projet>/    images optimisées (01.jpg, 02.jpg…)
scripts/optimize-images.mjs  conversion des captures brutes en JPG optimisés
```

## Modifier le contenu

### Textes d'un projet

Tout se trouve dans `src/data/projects.ts`. Pour chaque projet :

| Champ         | Rôle                                                          |
| ------------- | ------------------------------------------------------------- |
| `title`       | titre                                                         |
| `category`    | catégorie (Court-métrage, Aftermovie…)                        |
| `year`        | année                                                         |
| `role`        | « Mon rôle »                                                  |
| `summary`     | phrase de présentation (accueil + page projet)                |
| `description` | paragraphes supplémentaires sur la page projet (optionnel)    |
| `credits`     | lignes en plus dans la fiche : Durée, Client, Lieu… (optionnel) |
| `videoUrl`    | lien d'intégration YouTube / Vimeo (optionnel)                |
| `imageCount`  | nombre d'images dans `public/projects/<slug>/`                |
| `cover`       | numéro de l'image de couverture (1 par défaut)                |

L'ordre des projets dans le tableau est l'ordre d'affichage (et la numérotation 01, 02…).

### Ajouter ou remplacer des images

Les captures brutes sont rangées dans le dossier parent du dépôt, un sous-dossier par projet (`smile/`, `Battle Unity/`…). Le script les convertit en JPG optimisés (2400 px de large max) :

```bash
bun run images
```

La correspondance entre dossiers et projets est en haut de `scripts/optimize-images.mjs`. Pensez ensuite à mettre à jour `imageCount` dans `projects.ts`.

### Réglages visuels

- **Couleur d'accent** : `--color-accent` dans `src/app/globals.css`.
- **Voile du fond** : `MIN_DIM` / `MAX_DIM` dans `BackgroundSlideshow.tsx` ; `SLIDESHOW = true` pour réactiver le diaporama des couvertures.
- **Apparition / disparition des projets** : durées dans les règles `.reveal` de `globals.css`, seuil de déclenchement (`VISIBLE_RATIO`) dans `Reveal.tsx`.

## Déploiement

Le plus simple est [Vercel](https://vercel.com) : importer le dépôt GitHub, les réglages Next.js sont détectés automatiquement.
