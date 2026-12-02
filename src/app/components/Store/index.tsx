import Image from "next/image";
import { ArrowRight, ArrowUpRight, TikTokIcon } from "@/components/Icons";
import { profile } from "@/data";

// The store is a plain static site under public/store, served at /store/.
const STORE = "/store/";

const apps = [
  {
    name: "Kise",
    blurb: "Reads your bank SMS and shows where every birr goes.",
    icon: "/store/apps/kise/icon.png",
    href: "/store/apps/kise/",
    meta: "Android · 54 MB",
  },
  {
    name: "JReader",
    blurb: "PDF, Word, Excel and PowerPoint in one app, light or dark.",
    icon: "/store/apps/jreader/icon.png",
    href: "/store/apps/jreader/",
    meta: "Windows · 123 MB",
  },
  {
    name: "jterm",
    blurb: "A fast terminal with split panes, a file tree, editor and Git.",
    icon: "/store/apps/jterm/icon.png",
    href: "/store/apps/jterm/",
    meta: "Windows · 3 MB",
  },
  {
    name: "Glass Notes",
    blurb: "See-through notes that stay on top of your other windows.",
    icon: "/store/apps/glassnotes/icon.png",
    href: "/store/apps/glassnotes/",
    meta: "Mac · 2.3 MB",
  },
  {
    name: "JNotes",
    blurb: "Folders, checklists, see-through mode, and a floating circle.",
    icon: "/store/apps/jnotes/icon.png",
    href: "/store/apps/jnotes/",
    meta: "Windows · 40 KB",
  },
  {
    name: "JSnap",
    blurb: "Freeze the screen, select, draw arrows, done. One shortcut.",
    icon: "/store/apps/jsnap/icon.png",
    href: "/store/apps/jsnap/",
    meta: "Windows · 35 KB",
  },
  {
    name: "JBrowser",
    blurb: "A fast AI browser with profiles, vertical tabs and Claude in a Chat panel.",
    icon: "/store/apps/jbrowser/icon.png",
    href: "/store/apps/jbrowser/",
    meta: "Windows · 476 KB",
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
                Free apps for your computer and phone
              </h2>
              <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-ink-muted sm:text-lg">
                Every app in the Store is designed and built by me, and given away free, for Windows, Mac and Android. No ads, no accounts, and your data stays on your device.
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

            <div className="relative pb-14 pr-[16%]">
              <a href="/store/apps/jnotes/" className="group relative block" aria-label="See JNotes in the Store">
                <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#1f1f1f] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] transition duration-300 group-hover:-translate-y-1">
                  <div className="flex h-8 items-center justify-end gap-4 border-b border-white/5 px-4 text-white/40" aria-hidden="true">
                    <span className="h-px w-2.5 bg-current" />
                    <span className="h-2.5 w-2.5 border border-current" />
                    <span className="relative h-2.5 w-2.5 before:absolute before:left-1/2 before:top-0 before:h-full before:w-px before:-translate-x-1/2 before:rotate-45 before:bg-current after:absolute after:left-1/2 after:top-0 after:h-full after:w-px after:-translate-x-1/2 after:-rotate-45 after:bg-current" />
                  </div>
                  <Image
                    src="/store/apps/jnotes/screen-dark.webp"
                    alt="JNotes for Windows, showing a folder of notes and a checklist"
                    width={1400}
                    height={875}
                    sizes="(max-width: 1024px) 85vw, 560px"
                    className="h-auto w-full"
                  />
                </div>
                <span className="absolute -bottom-4 left-6 inline-flex items-center gap-2 rounded-full border border-line bg-paper px-4 py-2 text-sm font-medium text-ink shadow-lift">
                  <Image src="/store/apps/jnotes/icon.png" alt="" width={20} height={20} className="h-5 w-5" />
                  JNotes for Windows
                  <ArrowUpRight className="h-3.5 w-3.5 text-ink-faint" />
                </span>
              </a>

              <a
                href="/store/apps/kise/"
                className="group absolute bottom-0 right-0 block w-[30%]"
                aria-label="See Kise for Android in the Store"
              >
                <Image
                  src="/store/apps/kise/pocket-dark.webp"
                  alt="Kise for Android, showing the money left over this month"
                  width={540}
                  height={1174}
                  sizes="(max-width: 1024px) 30vw, 200px"
                  className="h-auto w-full rounded-[1.4rem] border-[3px] border-[#2a2d34] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.8)] transition duration-300 group-hover:-translate-y-1"
                />
                <span className="absolute -bottom-3 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-line bg-paper px-3 py-1.5 text-xs font-medium text-ink shadow-lift">
                  <Image src="/store/apps/kise/icon.png" alt="" width={16} height={16} className="h-4 w-4 rounded-[4px]" />
                  Kise for Android
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
