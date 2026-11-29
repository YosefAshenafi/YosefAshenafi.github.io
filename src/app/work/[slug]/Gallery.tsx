"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowRight, CloseIcon } from "@/components/Icons";
import type { ProjectShot } from "@/types";

/** A screen in its frame. Clicking it opens the screen full size. */
function Screen({
  shot,
  alt,
  priority,
  onOpen,
}: {
  shot: ProjectShot;
  alt: string;
  priority?: boolean;
  onOpen: () => void;
}) {
  const phone = shot.kind === "phone";
  return (
    <figure className={`shrink-0 snap-start ${phone ? "w-[210px] sm:w-[240px]" : "w-[min(86vw,760px)]"}`}>
      <button
        type="button"
        onClick={onOpen}
        aria-label={`Open full size: ${shot.caption}`}
        className="group block w-full cursor-zoom-in rounded-[1.6rem] text-left"
      >
        {phone ? (
          <div className="relative aspect-[9/19.5] overflow-hidden rounded-[2rem] border-[6px] border-[#1d2129] bg-brand-tint shadow-lift">
            <Image src={shot.src} alt={alt} fill priority={priority} sizes="240px" className="object-cover object-top" />
          </div>
        ) : (
          <div className="rounded-[1.35rem] border border-line bg-cream p-2.5 shadow-soft transition-shadow group-hover:shadow-lift sm:p-3">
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
        )}
      </button>
      <figcaption className="mt-3 text-center text-xs font-medium text-ink-muted">{shot.caption}</figcaption>
    </figure>
  );
}

/** The row of screens, and a full-size viewer that steps through them with arrows. */
export default function Gallery({ shots, title }: { shots: ProjectShot[]; title: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState<number | null>(null);

  const show = (index: number) => {
    setOpen(index);
    dialog.current?.showModal();
  };
  const step = useCallback(
    (by: number) => setOpen((index) => (index === null ? index : (index + by + shots.length) % shots.length)),
    [shots.length]
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") step(1);
      if (event.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, step]);

  const current = open === null ? null : shots[open];
  const many = shots.length > 1;

  return (
    <>
      <div className="-mx-5 mt-5 flex snap-x snap-mandatory items-start gap-5 overflow-x-auto [scrollbar-color:rgb(var(--line))_transparent] [scrollbar-width:thin] scroll-px-5 px-5 pb-4 sm:-mx-6 sm:scroll-px-6 sm:px-6 lg:-mx-8 lg:scroll-px-8 lg:px-8">
        {shots.map((shot, index) => (
          <Screen
            key={shot.src}
            shot={shot}
            alt={`${title}: ${shot.caption}`}
            priority={index === 0}
            onOpen={() => show(index)}
          />
        ))}
      </div>

      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(event) => {
          // A click on the dark backdrop (the dialog itself, not its contents) closes it.
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
        aria-label={current ? `${title}: ${current.caption}` : title}
        className="m-0 h-dvh max-h-none w-screen max-w-none bg-transparent p-0 text-ink backdrop:bg-black/85 backdrop:backdrop-blur-sm"
      >
        {current ? (
          <div
            className="flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-8"
            onClick={(event) => {
              if (event.target === event.currentTarget) dialog.current?.close();
            }}
          >
            {/* Plain img so the screen shows at its own size, scaled down only to fit. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={current.src}
              alt={`${title}: ${current.caption}`}
              className={`max-h-[calc(100dvh-9rem)] max-w-full rounded-2xl object-contain shadow-lift ${
                current.kind === "phone" ? "w-auto" : ""
              }`}
            />
            <div className="flex items-center gap-3">
              {many ? (
                <button
                  type="button"
                  onClick={() => step(-1)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/40 text-white hover:bg-black/60"
                  aria-label="Previous screen"
                >
                  <ArrowRight className="h-4 w-4 rotate-180" aria-hidden="true" />
                </button>
              ) : null}
              <p className="min-w-[8rem] text-center text-sm font-medium text-white/85">
                {current.caption}
                {many ? <span className="ml-2 text-white/50">{(open ?? 0) + 1} / {shots.length}</span> : null}
              </p>
              {many ? (
                <button
                  type="button"
                  onClick={() => step(1)}
                  className="grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/40 text-white hover:bg-black/60"
                  aria-label="Next screen"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.close()}
              className="absolute right-4 top-4 grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-black/40 text-white hover:bg-black/60 sm:right-6 sm:top-6"
              aria-label="Close"
            >
              <CloseIcon className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
