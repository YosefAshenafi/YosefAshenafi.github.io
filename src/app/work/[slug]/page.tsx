import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, CheckIcon } from "@/components/Icons";
import { profile, projects } from "@/data";
import type { Project, ProjectShot } from "@/types";
import {
  availabilityOf,
  factsOf,
  findProject,
  moreLike,
  platformOf,
  projectHref,
  screensOf,
  siblingsOf,
} from "@/lib/projects";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import SiteShell from "../../components/SiteShell";

// Every project page is written out at build time (the site is a static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

type Params = { params: Promise<{ slug: string }> };

/** The first sentence, for the line under the title and the page description. */
const firstSentence = (text: string) => text.match(/^.*?[.!?](?=\s|$)/)?.[0] ?? text;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const project = findProject((await params).slug);
  if (!project) return {};
  const title = `${project.title} | ${profile.name}`;
  const description = firstSentence(project.description);
  return {
    title,
    description,
    openGraph: {
      type: "website",
      title,
      description,
      siteName: profile.name,
      ...(project.image ? { images: [project.image] } : {}),
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

function AppIcon({ project, size = "lg" }: { project: Project; size?: "lg" | "sm" }) {
  const letter = project.title.trim().charAt(0).toUpperCase();
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center bg-[linear-gradient(145deg,#4f8dff_0%,#2563eb_45%,#1e3a8a_100%)] font-display font-bold text-white shadow-lift ring-1 ring-inset ring-white/15 ${
        size === "lg"
          ? "h-24 w-24 rounded-[1.6rem] text-5xl sm:h-32 sm:w-32 sm:rounded-[2rem] sm:text-6xl"
          : "h-12 w-12 rounded-[0.85rem] text-xl"
      }`}
    >
      {letter}
    </span>
  );
}

function Screen({ shot, alt, priority }: { shot: ProjectShot; alt: string; priority?: boolean }) {
  if (shot.kind === "phone") {
    return (
      <figure className="w-[210px] shrink-0 snap-start sm:w-[240px]">
        <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] border-[6px] border-[#1d2129] bg-brand-tint shadow-lift">
          <Image
            src={shot.src}
            alt={alt}
            fill
            priority={priority}
            sizes="240px"
            className="object-cover object-top"
          />
        </div>
        <figcaption className="mt-3 text-center text-xs font-medium text-ink-muted">
          {shot.caption}
        </figcaption>
      </figure>
    );
  }
  return (
    <figure className="w-[min(86vw,760px)] shrink-0 snap-start">
      <div className="rounded-[1.35rem] border border-line bg-cream p-2.5 shadow-soft sm:p-3">
        <div className="mb-2.5 flex items-center gap-1.5 px-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-[#E7C8C4]" />
          <span className="h-2 w-2 rounded-full bg-[#E7DDB8]" />
          <span className="h-2 w-2 rounded-full bg-[#C9D4E8]" />
        </div>
        <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-brand-tint">
          <Image
            src={shot.src}
            alt={alt}
            fill
            priority={priority}
            sizes="(max-width: 860px) 86vw, 760px"
            className="object-contain object-top"
          />
        </div>
      </div>
      <figcaption className="mt-3 text-center text-xs font-medium text-ink-muted">
        {shot.caption}
      </figcaption>
    </figure>
  );
}

function Fact({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className="flex min-w-[9.5rem] flex-1 flex-col items-center gap-1 px-4 py-4 text-center">
      <span className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-faint">
        {label}
      </span>
      <span className="font-display text-lg font-semibold leading-tight text-ink">{value}</span>
      {note ? <span className="text-xs text-ink-muted">{note}</span> : null}
    </div>
  );
}

export default async function ProjectPage({ params }: Params) {
  const project = findProject((await params).slug);
  if (!project) notFound();

  const { year, role, status } = factsOf(project);
  const available = availabilityOf(project);
  const siblings = siblingsOf(project);
  const screens = screensOf(project);
  const more = moreLike(project);
  const external = Boolean(project.link);
  const mainHref = project.link ?? "/#contact";
  const [mainTech, ...otherTech] = project.tech;

  const info: { label: string; value: React.ReactNode }[] = [
    { label: "Category", value: project.category },
    { label: "Year", value: year },
    ...(role ? [{ label: "My role", value: role }] : []),
    {
      label: "Platforms",
      value: [project, ...siblings].map(platformOf).filter((p, i, all) => all.indexOf(p) === i).join(", "),
    },
    { label: "Built with", value: project.tech.join(", ") },
    { label: "Status", value: status ?? (external ? "Live" : "Private") },
    ...(project.link
      ? [
          {
            label: "Link",
            value: (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-brand hover:underline"
              >
                {available.host}
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            ),
          },
        ]
      : []),
  ];

  return (
    <SiteShell>
      <Header home="/" />
      <main id="main" className="pt-[4.5rem]">
        <div className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute -right-48 -top-56 h-[40rem] w-[40rem] rounded-full bg-[radial-gradient(circle,rgba(59,110,246,0.2)_0%,rgba(10,11,14,0)_65%)]"
            aria-hidden="true"
          />

          <div className="shell relative pt-8 sm:pt-12">
            <Link
              href="/#work"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-ink-muted transition-colors hover:text-ink"
            >
              <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
              All work
            </Link>

            {/* The listing head: icon, name, one line, and the main button. */}
            <header className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-start sm:gap-8">
              <AppIcon project={project} />
              <div className="min-w-0 flex-1">
                <p className="text-2xs font-semibold uppercase tracking-label text-brand">
                  {project.category}
                </p>
                <h1 className="mt-2 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight text-balance text-ink sm:text-5xl">
                  {project.title}
                </h1>
                <p className="mt-3 max-w-2xl text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
                  {firstSentence(project.description)}
                </p>
                <p className="mt-2 text-sm text-ink-faint">
                  {profile.name}
                  {role ? ` · ${role}` : ""}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={mainHref}
                    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className="btn-primary"
                  >
                    {available.cta}
                    {external ? (
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    )}
                  </a>
                  {external ? (
                    <Link href="/#contact" className="btn-outline">
                      Start a project like this
                    </Link>
                  ) : null}
                </div>
              </div>
            </header>

            {/* The row of quick facts under the head, as on a store listing. */}
            <div className="mt-10 flex overflow-x-auto rounded-3xl border border-line bg-cream/70 [scrollbar-width:none] [&>*+*]:border-l [&>*+*]:border-line">
              <Fact label="Year" value={year} note={status ?? "Shipped"} />
              <Fact label="Platform" value={platformOf(project)} note={project.category.split("·")[1]?.trim()} />
              {role ? <Fact label="Role" value={role} note="My part" /> : null}
              {mainTech ? (
                <Fact
                  label="Stack"
                  value={mainTech}
                  note={otherTech.length ? `+ ${otherTech.join(", ")}` : undefined}
                />
              ) : null}
              <Fact label="Available" value={available.label} note={available.host} />
            </div>
          </div>
        </div>

        {/* Screens: a sideways scroller, like store screenshots. */}
        {screens.length ? (
          <section className="mt-12 sm:mt-14" aria-labelledby="preview-title">
            <div className="shell">
              <h2 id="preview-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
                Preview
              </h2>
            </div>
            <div className="shell">
              <div className="-mx-5 mt-5 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto [scrollbar-color:rgb(var(--line))_transparent] [scrollbar-width:thin] scroll-px-5 px-5 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8">
                {screens.map((shot, index) => (
                  <Screen
                    key={shot.src}
                    shot={shot}
                    alt={`${project.title}: ${shot.caption}`}
                    priority={index === 0}
                  />
                ))}
              </div>
            </div>
          </section>
        ) : null}

        <div className="shell mt-12 grid gap-12 pb-4 sm:mt-14 lg:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] lg:gap-16">
          <div className="min-w-0">
            <section aria-labelledby="about-title">
              <h2 id="about-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
                About this project
              </h2>
              <p className="mt-4 max-w-2xl text-pretty leading-relaxed text-ink-muted">
                {project.description}
              </p>
            </section>

            {project.highlights.length ? (
              <section className="mt-12" aria-labelledby="highlights-title">
                <h2
                  id="highlights-title"
                  className="font-display text-2xl font-semibold tracking-tight text-ink"
                >
                  Highlights
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {project.highlights.map((item) => (
                    <li
                      key={item.title}
                      className="flex gap-3 rounded-2xl border border-line bg-cream p-4"
                    >
                      <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-brand-tint text-brand">
                        <CheckIcon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <span>
                        <span className="block font-semibold text-ink">{item.title}</span>
                        <span className="mt-1 block text-sm leading-relaxed text-ink-muted">
                          {item.body}
                        </span>
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {siblings.length ? (
              <section className="mt-12" aria-labelledby="also-title">
                <h2 id="also-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
                  Also available on
                </h2>
                <ul className="mt-5 grid gap-3 sm:grid-cols-2">
                  {siblings.map((other) => (
                    <li key={other.id}>
                      <Link
                        href={projectHref(other)}
                        className="group flex items-center gap-4 rounded-2xl border border-line bg-cream p-3 pr-4 transition-colors hover:border-brand/40"
                      >
                        <AppIcon project={other} size="sm" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-semibold text-ink">{platformOf(other)}</span>
                          <span className="block truncate text-sm text-ink-muted">{other.title}</span>
                        </span>
                        <ArrowRight
                          className="h-4 w-4 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>

          <aside aria-labelledby="info-title" className="min-w-0">
            <div className="rounded-3xl border border-line bg-cream p-6 lg:sticky lg:top-24">
              <h2 id="info-title" className="font-display text-xl font-semibold tracking-tight text-ink">
                Information
              </h2>
              <dl className="mt-4 divide-y divide-line text-sm">
                {info.map((row) => (
                  <div key={row.label} className="flex justify-between gap-6 py-3">
                    <dt className="shrink-0 text-ink-faint">{row.label}</dt>
                    <dd className="min-w-0 text-right font-medium text-ink">{row.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="mt-5 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink-soft"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>
        </div>

        {/* "You might also like": the rest of the work, same kind first. */}
        <section className="section !pb-0" aria-labelledby="more-title">
          <div className="shell">
            <div className="flex items-end justify-between gap-4">
              <h2 id="more-title" className="font-display text-2xl font-semibold tracking-tight text-ink">
                More work
              </h2>
              <Link
                href="/#work"
                className="inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-brand hover:underline"
              >
                See all
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <ul className="-mx-5 mt-5 flex snap-x snap-mandatory gap-5 overflow-x-auto [scrollbar-color:rgb(var(--line))_transparent] [scrollbar-width:thin] scroll-px-5 px-5 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8">
              {more.map((other) => (
                <li key={other.id} className="w-[260px] shrink-0 snap-start sm:w-[300px]">
                  <Link href={projectHref(other)} className="group block">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-brand-tint">
                      {other.image ? (
                        <Image
                          src={other.image}
                          alt=""
                          fill
                          sizes="300px"
                          className="object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                        />
                      ) : null}
                    </div>
                    <div className="mt-3 flex items-center gap-3">
                      <AppIcon project={other} size="sm" />
                      <span className="min-w-0">
                        <span className="block truncate font-semibold text-ink">{other.title}</span>
                        <span className="block truncate text-sm text-ink-muted">{other.category}</span>
                      </span>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section">
          <div className="shell">
            <div className="flex flex-col items-start justify-between gap-6 rounded-[2rem] border border-line bg-cream p-8 sm:flex-row sm:items-center sm:p-10">
              <div>
                <h2 className="font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
                  Want something like {project.title.split(":")[0]}?
                </h2>
                <p className="mt-2 max-w-lg text-ink-muted">
                  Tell me what you are building and where you are with it.
                </p>
              </div>
              <Link href="/#contact" className="btn-primary shrink-0">
                Let&apos;s talk
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>
      </main>
      <Footer home="/" />
    </SiteShell>
  );
}
