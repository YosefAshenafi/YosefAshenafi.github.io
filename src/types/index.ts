export interface Service {
  icon: string;
  title: string;
  description: string;
  points: string[];
}

export interface ProjectHighlight {
  title: string;
  body: string;
}

export interface ProjectShot {
  src: string;
  caption: string;
  /** "phone" for a tall mobile screen, "web" for a wide browser screen. */
  kind: "phone" | "web";
}

export interface Project {
  id: number;
  /** The project's page lives at /work/<slug>/. */
  slug: string;
  title: string;
  category: string;
  description: string;
  image?: string;
  link?: string;
  tech: string[];
  result: string;
  featured?: boolean;
  /** Feature list on the project page. */
  highlights: ProjectHighlight[];
  /** More screens shown after the main image on the project page. */
  shots?: ProjectShot[];
}

export interface Testimonial {
  id: number;
  name: string;
  position: string;
  company: string;
  image?: string;
  url?: string;
  quote: string;
}

export interface StackGroup {
  name: string;
  items: string[];
}

export interface ResumeItem {
  period: string;
  title: string;
  org: string;
  location?: string;
  description: string;
  mark?: string;
}

export interface Stat {
  value: string;
  label: string;
}
