import type { Lang } from '../i18n/routes';

/** Valeur traduite : une entrée par langue. */
export type Localized<T> = Record<Lang, T>;

export interface KeyFigure {
  value: string;
  label: string;
}

export interface ApproachStep {
  title: string;
  points: string[];
}

export interface Challenge {
  problem: string;
  solution: string;
}

/** Contenu rédactionnel d'un projet, dans une langue. */
export interface ProjectContent {
  title: string;
  /** Nom court (liens depuis les compétences). */
  shortTitle: string;
  /** Une phrase, affichée sur la carte et en tête de l'étude de cas. */
  summary: string;
  category: string;
  /** Cadre du projet : école, client fictif, équipe… */
  context: string;
  problem: string;
  objectives: string[];
  data?: string[];
  approach: ApproachStep[];
  results: string[];
  keyFigures?: KeyFigure[];
  /** Résultat mis en avant sur la carte du projet. */
  cardResult?: string;
  /** Trois points clés affichés sur la carte (plus détaillés que le CV). */
  highlights?: string[];
  /** Contribution personnelle, pour les projets d'équipe. */
  contribution?: string[];
  /** Phrase d'introduction facultative, affichée avant la liste de la contribution. */
  contributionIntro?: string;
  challenges?: Challenge[];
  learnings?: string[];
  limits?: string[];
  skills?: string;
  /** Précision importante sur le statut ou les sources du projet. */
  note?: string;
}

export interface ProjectLink {
  label: Localized<string>;
  url: string;
}

/**
 * Image d'un projet. Les fichiers sont générés par `npm run images` dans
 * public/img/projets/<slug>/<name>-<largeur>.(webp|jpg).
 */
export interface ProjectFigure {
  name: string;
  /** Dimensions de l'image source, pour réserver la place avant chargement. */
  width: number;
  height: number;
  /** Où l'image apparaît : sous les chiffres clés, ou dans la section Résultats. */
  placement: 'overview' | 'results';
  alt: Localized<string>;
  caption: Localized<string>;
}

export interface Project {
  slug: string;
  year?: string;
  kind: 'personal' | 'academic';
  /** Nombre de personnes (1 = projet mené seule). Absent si non renseigné. */
  teamSize?: number;
  featured: boolean;
  stack: string[];
  /** Liens publics (dépôt, démo). À compléter lorsqu'ils seront disponibles. */
  links: ProjectLink[];
  /** Visualisation de résultats intégrée à l'étude de cas. */
  chart?: 'mnist-accuracy';
  figures?: ProjectFigure[];
  content: Localized<ProjectContent>;
}
