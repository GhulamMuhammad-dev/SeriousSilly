/** Background colour of a poster, page cover or section. */
export type Field = "vanilla" | "ink" | "tangerine" | "lilac";

/** Drawings from the brand kit that can stand in for artwork. */
export type SceneName =
  | "seesaw"
  | "spring"
  | "stairs"
  | "skip"
  | "echo"
  | "rings"
  | "launch";

export type SceneMedia = {
  kind: "scene";
  scene: SceneName;
  field: Field;
  caption?: string;
};

export type ImageMedia = {
  kind: "image";
  /** Path inside /public, for example "/work/my-film/cover.jpg". */
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
};

export type VideoMedia = {
  kind: "video";
  /** Path to an MP4 inside /public, or a full URL to one. */
  src: string;
  poster: string;
  title: string;
  /** What happens in the video, for people who cannot see or hear it. */
  description: string;
  /** WebVTT file. Required whenever the video contains speech. */
  captions?: string;
  caption?: string;
};

export type Media = SceneMedia | ImageMedia | VideoMedia;

export type ProjectType = "film" | "series" | "brand" | "cinematic";

export type Project = {
  slug: string;
  title: string;
  type: ProjectType;
  /** One sentence for posters and search results. */
  summary: string;
  /** Marks placeholder entries. Labelled on the site and hidden from search engines. */
  sample?: boolean;
  /** Shown on the home page, in file order. */
  featured?: boolean;
  year?: string;
  /** Technique, and where it is shown if that matters. */
  formats?: string[];
  /** Leave out until the client has agreed to be named. */
  client?: string;
  link?: { label: string; href: string };
  field: Field;
  cover: SceneMedia | ImageMedia;
  trailer?: VideoMedia;
  overview: string[];
  role: string[];
  challenge: { heading: string; body: string[] };
  solution: { heading: string; body: string[] };
  gallery: Media[];
  tech: string[];
  credits: { role: string; name: string }[];
};

export type ProductType = "tool" | "course";

export type Product = {
  slug: string;
  title: string;
  type: ProductType;
  summary: string;
  sample?: boolean;
  featured?: boolean;
  field: Field;
  previews: Media[];
  /** Price in whole currency units. Leave out to show "Price on request". */
  price?: { amount: number; currency: string };
  /** Hosted checkout page. Without it the buy button becomes "Ask about this". */
  checkoutUrl?: string;
  description: string[];
  included: string[];
  /** Tools usually fill this in. */
  requirements?: string[];
  /** Courses usually fill this in. */
  curriculum?: { title: string; detail: string }[];
  licence: string;
  faq: { question: string; answer: string }[];
};

export type Service = {
  slug: string;
  /** What a client says when they need this. */
  prompt: string;
  title: string;
  body: string;
  deliverables: string[];
};

export type ProcessStep = { title: string; body: string };

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: { src: string; alt: string };
};
