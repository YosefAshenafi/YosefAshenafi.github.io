import { GitHubIcon } from "@/components/Icons";
import { profile } from "@/data";
import { loadGithub, type ContributionDay } from "@/lib/github";
import SectionHeading from "../SectionHeading";
import ContributionGraph from "./ContributionGraph";
import { LEVELS } from "./levels";

const DAY_MS = 24 * 60 * 60 * 1000;

// Packs GitHub's day cells into a few hundred bytes for the browser to draw.
function compact(rows: ContributionDay[][]) {
  const cells = rows.flat();
  if (!cells.length) return null;
  const time = (date: string) => Date.parse(`${date}T00:00:00Z`);
  // The Sunday on or before the first day shown.
  const first = Math.min(...cells.map((cell) => time(cell.date)));
  const start = first - new Date(first).getUTCDay() * DAY_MS;
  const levels = Array.from({ length: 7 }, () => [] as string[]);
  const counts = Array.from({ length: 7 }, () => [] as number[]);
  for (const cell of cells) {
    const days = Math.round((time(cell.date) - start) / DAY_MS);
    const weekday = days % 7;
    const col = Math.floor(days / 7);
    while (levels[weekday].length < col) {
      levels[weekday].push(" ");
      counts[weekday].push(0);
    }
    levels[weekday][col] = String(Math.min(4, Math.max(0, cell.level)));
    const count = cell.label.match(/^([d,]+) contribution/);
    counts[weekday][col] = count ? Number(count[1].replace(/,/g, "")) : 0;
  }
  return {
    start: new Date(start).toISOString().slice(0, 10),
    levels: levels.map((row) => row.join("")),
    counts,
  };
}

export default async function Presence() {
  let data: Awaited<ReturnType<typeof loadGithub>> | null = null;
  try {
    data = await loadGithub();
  } catch {
    data = null;
  }

  const joined = new Date(data?.joined ?? profile.githubJoined);
  const joinedLabel = joined.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
  const grid = compact(data?.rows ?? []);

  return (
    <section id="github" className="section bg-cream">
      <div className="shell">
        <SectionHeading
          eyebrow={
            <>
              <GitHubIcon className="h-7 w-7 shrink-0 text-white" aria-hidden="true" />
              GitHub
            </>
          }
          title={`On GitHub since ${joinedLabel}`}
        >
          {data?.total
            ? `${data.total}+ contributions in the last year${data.repos ? `, across ${data.repos}+ public repositories` : ""}.`
            : "A public record of commits, reviews, and repositories since the account was opened."}
        </SectionHeading>

          {grid ? (
            <div className="mt-8 flex min-w-0 flex-col rounded-[1.25rem] border border-line bg-paper p-5 sm:p-6">
              <ContributionGraph start={grid.start} levels={grid.levels} counts={grid.counts} total={data?.total ?? null} />
              <div className="mt-4 flex h-12 items-center justify-between gap-4 text-xs text-ink-faint">
                <a href={profile.github} target="_blank" rel="noreferrer" className="font-medium text-brand hover:text-brand-dark">
                  View profile
                </a>
                <p className="flex items-center gap-1.5" aria-hidden="true">
                  Less
                  {LEVELS.map((level) => (
                    <span
                      key={level}
                      className="h-[10px] w-[10px] rounded-[2px]"
                      style={{ backgroundColor: level }}
                    />
                  ))}
                  More
                </p>
              </div>
            </div>
          ) : (
            <a href={profile.github} target="_blank" rel="noreferrer" className="btn-outline mt-8 self-start">
              View GitHub profile
            </a>
          )}
      </div>
    </section>
  );
}
