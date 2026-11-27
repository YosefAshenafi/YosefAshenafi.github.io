import Image from "next/image";
import { ArrowRight, ArrowUpRight, TikTokIcon } from "@/components/Icons";
import { profile } from "@/data";

// The store is a plain static site under public/store, served at /store/.
const STORE = "/store/";

const apps = [
  {
    name: "Notes",
    blurb: "Folders, checklists, see-through mode, and a floating circle.",
    icon: "/store/apps/notes/icon.png",
    href: "/store/apps/notes/",
    meta: "v1.7.0 · 38 KB",
  },
  {
    name: "Snap",
    blurb: "Freeze the screen, select, draw arrows, done. One shortcut.",
    icon: "/store/apps/snap/icon.png",
    href: "/store/apps/snap/",
    meta: "v1.0.0 · 35 KB",
  },
];

export default function Store() {
  return (
    <section id="store" className="section bg-paper">
      <div className="shell">
        <div className="reveal relative overflow-hidden rounded-[2rem] border border-line bg-cream">
          <div
            className="pointer-events-none absolute -right-40 -top-40 h-[36rem] w-[36rem] rounded-full bg-[radial-gradient(circle,rgba(59,110,246,0.22)_0%,rgba(19,21,26,0)_65%)]"
            aria-hidden="true"
          />

          <div className="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-12 lg:p-14">
            <div className="min-w-0">
              <p className="eyebrow">Store</p>
              <h2 className="mt-4 font-display text-[2rem] font-semibold leading-[1.1] tracking-tight text-balance text-ink sm:text-5xl">
                Free apps for Windows
              </h2>
              <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
                Small, useful tools I build and give away. No ads, no accounts, nothing leaves your PC.
              </p>

              <ul className="mt-8 grid grid-cols-1 gap-3">
                {apps.map((app) => (
                  <li key={app.name}>
                    <a
                      href={app.href}
                      className="group flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-3 pr-4 transition-colors hover:border-brand/40 hover:bg-paper"
                    >
                      <Image src={app.icon} alt="" width={52} height={52} className="h-[52px] w-[52px] shrink-0" />
                      <span className="min-w-0 flex-1">
                        <span className="flex items-center gap-2">
                          <span className="font-display text-base font-semibold text-ink">{app.name}</span>
                          <span className="rounded-full bg-brand-tint px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-brand">
                            Free
                          </span>
                        </span>
                        <span className="mt-0.5 block truncate text-sm text-ink-muted">{app.blurb}</span>
                      </span>
                      <span className="hidden text-xs text-ink-faint sm:block">{app.meta}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-ink-faint transition-transform group-hover:translate-x-0.5 group-hover:text-ink" />
                    </a>
                  </li>
                ))}
                <li className="flex items-center gap-4 rounded-2xl border border-dashed border-line p-3 pr-4">
                  <span className="grid h-[52px] w-[52px] shrink-0 place-items-center rounded-[14px] border border-line text-ink-faint">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="h-6 w-6" aria-hidden="true">
                      <rect x="9" y="3" width="6" height="11" rx="3" />
                      <path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7" />
                    </svg>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="font-display text-base font-semibold text-ink-soft">Podcasts</span>
                    <span className="mt-0.5 block text-sm text-ink-faint">Coming soon</span>
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={STORE} className="btn-primary">
                  Open the Store
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a href={profile.tiktok} target="_blank" rel="noopener noreferrer" className="btn-outline">
                  <TikTokIcon className="h-4 w-4" />
                  New apps on TikTok
                </a>
              </div>
            </div>

            <a
              href="/store/apps/notes/"
              className="group relative block"
              aria-label="See Notes in the Store"
            >
              <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1f1f1f] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition duration-300 group-hover:-translate-y-1">
                <div className="flex h-8 items-center justify-end gap-4 border-b border-white/5 px-4 text-white/40" aria-hidden="true">
                  <span className="h-px w-2.5 bg-current" />
                  <span className="h-2.5 w-2.5 border border-current" />
                  <span className="relative h-2.5 w-2.5 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:rotate-45 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:-translate-x-1/2 after:-rotate-45 after:bg-current" />
                </div>
                <Image
                  src="/store/apps/notes/screen-dark.webp"
                  alt="Notes for Windows, showing a folder of notes and a checklist"
                  width={1400}
                  height={875}
                  sizes="(max-width: 1024px) 100vw, 640px"
                  className="h-auto w-full"
                />
              </div>
              <span className="absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink shadow-lift">
                <Image src="/store/apps/notes/icon.png" alt="" width={20} height={20} className="h-5 w-5" />
                Notes for Windows
                <ArrowUpRight className="h-3.5 w-3.5 text-ink-faint" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
