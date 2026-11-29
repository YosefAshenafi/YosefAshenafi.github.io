import { projects } from "@/data";
import type { Project, ProjectShot } from "@/types";

export const projectHref = (project: Project) => `/work/${project.slug}/`;

export const findProject = (slug: string) =>
  projects.find((project) => project.slug === slug);

/** Phone apps get a tall phone frame; everything else gets a browser frame. */
export const isPhoneApp = (project: Project) =>
  /mobile|android|ios/i.test(project.category);

/** "BawsHuman: Health Platform" and "BawsHuman" are the same product. */
const family = (project: Project) => project.title.split(":")[0].trim().toLowerCase();

/** The same product on other platforms, e.g. BawsHuman on web, Android and iOS. */
export const siblingsOf = (project: Project) =>
  projects.filter((other) => other.id !== project.id && family(other) === family(project));

/** `result` reads "2023 · Senior Engineer", "2026 · Google Play" or "2026 · In development". */
export function factsOf(project: Project) {
  const [year = "", detail = ""] = project.result.split("·").map((part) => part.trim());
  const store = /google play|app store/i.test(detail) ? detail : undefined;
  const status = /development/i.test(detail) ? detail : undefined;
  const role = store || status ? undefined : detail;
  return { year, role, store, status };
}

/** Where the project can be seen, and what the main button says. */
export function availabilityOf(project: Project) {
  const link = project.link;
  if (!link) {
    const { status } = factsOf(project);
    return { label: status ?? "Private", cta: "Ask about this project", host: undefined };
  }
  if (link.includes("play.google.com")) {
    return { label: "Google Play", cta: "Get it on Google Play", host: "play.google.com" };
  }
  if (link.includes("apps.apple.com")) {
    return { label: "App Store", cta: "View on the App Store", host: "apps.apple.com" };
  }
  const host = new URL(link).hostname.replace(/^www\./, "");
  return { label: "Live on the web", cta: "Visit the site", host };
}

/** Short platform name for a sibling chip: "Web", "Android", "iOS". */
export function platformOf(project: Project) {
  if (/ios/i.test(project.category)) return "iOS";
  if (/android|mobile/i.test(project.category)) return "Android";
  return "Web";
}

/** The main image, any extra screens, then the same product on other platforms. */
export function screensOf(project: Project): ProjectShot[] {
  const own: ProjectShot[] = project.image
    ? [{ src: project.image, caption: project.title, kind: isPhoneApp(project) ? "phone" : "web" }]
    : [];
  const siblings: ProjectShot[] = siblingsOf(project)
    .filter((other) => other.image)
    .map((other) => ({
      src: other.image as string,
      caption: `On ${platformOf(other)}`,
      kind: isPhoneApp(other) ? "phone" : "web",
    }));
  return [...own, ...(project.shots ?? []), ...siblings];
}

/** Other projects to show under "More work": same kind first, then the rest. */
export function moreLike(project: Project, count = 6) {
  const siblingIds = new Set(siblingsOf(project).map((other) => other.id));
  const pool = projects.filter((other) => other.id !== project.id && !siblingIds.has(other.id));
  const kind = (p: Project) => p.category.split("·").pop()?.trim();
  const same = pool.filter((other) => kind(other) === kind(project));
  const rest = pool.filter((other) => kind(other) !== kind(project));
  return [...same, ...rest].slice(0, count);
}
