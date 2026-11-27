"use client";

import { useEffect, useState } from "react";

import { LEVELS } from "./levels";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const DAY_LABELS = ["", "Mon", "", "Wed", "", "Fri", ""];
const DAY_MS = 24 * 60 * 60 * 1000;

type Props = {
  // The Sunday the graph starts on, as YYYY-MM-DD.
  start: string;
  // One string per weekday (Sunday first): a digit 0-4 per week, the level of that day,
  // or a space where the graph has no day (before it starts or after today).
  levels: string[];
  // Contributions per day, in the same shape as levels.
  counts: number[][];
  total: string | null;
};

// The first column of each month gets the month's name above it.
function monthMarks(width: number, sundayOf: (col: number) => Date) {
  const marks: { col: number; label: string }[] = [];
  let last = "";
  for (let col = 0; col < width; col += 1) {
    const label = MONTHS[sundayOf(col).getUTCMonth()];
    if (label !== last) {
      marks.push({ col, label });
      last = label;
    }
  }
  return marks;
}

// The graph is far down the page, so it is drawn in the browser from a few
// hundred bytes of data instead of sending thousands of tags in the HTML.
export default function ContributionGraph({ start, levels, counts, total }: Props) {
  const [ready, setReady] = useState(false);
  useEffect(() => setReady(true), []);

  const width = Math.max(...levels.map((row) => row.length));
  const base = Date.parse(`${start}T00:00:00Z`);
  const dateOf = (weekday: number, col: number) => new Date(base + (col * 7 + weekday) * DAY_MS);
  const marks = monthMarks(width, (col) => dateOf(0, col));
  const columns = `1.75rem repeat(${width}, minmax(10px, 1fr))`;

  return (
    <div className="min-w-0 overflow-x-auto pb-2">
      <div className="w-full" style={{ minWidth: `calc(1.75rem + ${width * 14}px)` }}>
        <div
          className="grid h-4 w-full items-end text-[10px] leading-none text-ink-faint"
          style={{ gridTemplateColumns: columns, columnGap: 3 }}
          aria-hidden="true"
        >
          <span />
          {Array.from({ length: width }, (_, col) => {
            const mark = marks.find((item) => item.col === col);
            return (
              <span key={col} className="relative">
                {mark ? <span className="absolute bottom-0 left-0 whitespace-nowrap">{mark.label}</span> : null}
              </span>
            );
          })}
        </div>
        <div
          className="mt-1 grid w-full gap-[3px]"
          style={{ gridTemplateColumns: columns }}
          role="img"
          aria-label={`${total ? `${total}+` : "Recent"} GitHub contributions in the last year`}
        >
          {DAY_LABELS.map((label, weekday) => (
            <span
              key={label || `day-${weekday}`}
              className="flex items-center text-[10px] leading-none text-ink-faint"
              style={{ gridColumn: 1, gridRow: weekday + 1 }}
              aria-hidden="true"
            >
              {label}
            </span>
          ))}
          {ready
            ? levels.map((row, weekday) =>
                Array.from(row, (level, col) => {
                  if (level === " ") return null;
                  const count = counts[weekday]?.[col] ?? 0;
                  const date = dateOf(weekday, col);
                  const when = `${MONTHS[date.getUTCMonth()]} ${date.getUTCDate()}`;
                  return (
                    <span
                      key={`${weekday}-${col}`}
                      title={`${count || "No"} contribution${count === 1 ? "" : "s"} on ${when}`}
                      className="aspect-square w-full rounded-[2px]"
                      style={{
                        gridColumn: col + 2,
                        gridRow: weekday + 1,
                        backgroundColor: LEVELS[Number(level)] ?? LEVELS[0],
                      }}
                    />
                  );
                }),
              )
            : (
              // Holds the graph's height until it is drawn, so the page doesn't jump.
              <span style={{ gridColumn: "2 / -1", gridRow: "1 / 8", aspectRatio: `${width} / 7` }} />
            )}
        </div>
      </div>
    </div>
  );
}
