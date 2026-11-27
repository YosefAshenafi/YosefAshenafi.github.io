import { isWordmark, logoFill, toolId, toolLogos } from "../components/Resume/toolLogos";

export const dynamic = "force-static";

// Every tool logo in one SVG sprite, published as /tools.svg at build time.
export function GET() {
  const symbols = Object.entries(toolLogos)
    .map(
      ([name, icon]) =>
        `<symbol id="${toolId(name)}" viewBox="${isWordmark(name) ? "0 14.4 24 5.4" : "0 0 24 24"}"><path d="${icon.path}" fill="${logoFill(icon.hex)}"/></symbol>`
    )
    .join("");
  return new Response(`<svg xmlns="http://www.w3.org/2000/svg">${symbols}</svg>`, {
    headers: { "Content-Type": "image/svg+xml" },
  });
}
