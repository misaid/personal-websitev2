"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import { Github, Globe, Code, Maximize2 } from "lucide-react";
import Image from "next/image";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import ProjectCarousel from "@/components/ProjectCarousel";
import type { ProjectImage } from "@/lib/projects";

type Props = {
  image?: string;
  imageDark?: string;
  imageContain?: boolean;
  languages: string[];
  name: string;
  description: string;
  source?: string;
  live?: string;
  highlights?: string[];
  images?: ProjectImage[];
  /** Load the thumbnail eagerly (above-the-fold cards). */
  eager?: boolean;
};

export default function ProjectCard({
  image,
  imageDark,
  imageContain,
  languages,
  name,
  description,
  source,
  live,
  highlights,
  images,
  eager,
}: Props) {
  const [open, setOpen] = useState(false);
  // The dialog stays mounted until its close transition has finished.
  const [mounted, setMounted] = useState(false);
  const unmountTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const cardRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  // Map the dialog's resting box onto the card's box. The dialog is centred in the
  // viewport, so its resting box comes from its layout size (offset*), which a
  // half-finished transform cannot skew.
  const syncMorph = useCallback(() => {
    const el = contentRef.current;
    const card = cardRef.current;
    if (!el || !card) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    const vw = document.documentElement.clientWidth;
    const vh = document.documentElement.clientHeight;
    const from = card.getBoundingClientRect();
    // Centre the dialog on the card, then clip it down to the card's size.
    const dx = from.left + from.width / 2 - vw / 2;
    const dy = from.top + from.height / 2 - vh / 2;
    const px = (n: number) => `${Math.max(0, n)}px`;
    el.style.setProperty("--morph-x", `${dx}px`);
    el.style.setProperty("--morph-y", `${dy}px`);
    el.style.setProperty("--morph-t", px((h - from.height) / 2));
    el.style.setProperty("--morph-b", px((h - from.height) / 2));
    el.style.setProperty("--morph-l", px((w - from.width) / 2));
    el.style.setProperty("--morph-r", px((w - from.width) / 2));
  }, []);

  // Stable ref callback. On mount the panel is laid out as the card, then flipped to
  // "open" after a forced reflow so the browser has a state to transition from.
  const setContent = useCallback(
    (el: HTMLDivElement | null) => {
      contentRef.current = el;
      if (!el) return;
      // Lay the panel out as the card, let one frame paint, then flip it to "open" so
      // the browser has a real starting state to transition from.
      // syncMorph reads layout, which resolves style before the --morph vars exist.
      // Setting them afterwards would start a stray identity -> card transition, so
      // suppress transitions until the card-shaped state has been resolved and painted.
      el.style.transition = "none";
      syncMorph();
      void getComputedStyle(el).transform;
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (contentRef.current !== el) return;
          el.style.transition = "";
          el.dataset.morph = "open";
        }),
      );
    },
    [syncMorph],
  );

  useEffect(() => () => clearTimeout(unmountTimer.current), []);

  const openDetails = () => {
    clearTimeout(unmountTimer.current);
    setMounted(true);
    setOpen(true);
    // Reopened while still folding back: reverse from where it is.
    if (contentRef.current) contentRef.current.dataset.morph = "open";
  };

  const handleOpenChange = (next: boolean) => {
    if (next) return openDetails();
    syncMorph(); // card may have moved since the dialog opened
    if (contentRef.current) delete contentRef.current.dataset.morph;
    setOpen(false);
    clearTimeout(unmountTimer.current);
    unmountTimer.current = setTimeout(() => setMounted(false), 340);
  };
  const gallery: ProjectImage[] =
    images && images.length > 0
      ? images
      : image
        ? [
            {
              src: image,
              srcDark: imageDark,
              width: 1600,
              height: 900,
              alt: `${name} screenshot`,
            },
          ]
        : [];
  const interactive = Boolean(highlights?.length) || gallery.length > 1;

  return (
    <>
      <article
        ref={cardRef}
        className={`relative h-full w-full shadow-md rounded-lg border row-span-5 grid [grid-template-rows:subgrid] gap-y-2 p-2 sm:p-4 transition-[transform,box-shadow,border-color] duration-200 ease-out-strong hover:-translate-y-0.5 hover:border-foreground/20 hover:shadow-lg motion-reduce:transform-none ${
          interactive
            ? "cursor-pointer has-[[data-card-open]:active]:scale-[0.985]"
            : ""
        }`}
      >
        <AspectRatio ratio={16 / 9}>
          {image ? (
            [
              { src: image, cls: imageDark ? "dark:hidden" : "" },
              ...(imageDark
                ? [{ src: imageDark, cls: "hidden dark:block" }]
                : []),
            ].map((v) => (
              <Image
                key={v.src}
                src={v.src}
                alt={name}
                fill
                sizes="(max-width: 640px) 100vw, 450px"
                loading={eager ? "eager" : undefined}
                className={`${imageContain ? "object-contain" : "object-cover rounded-md ring-1 ring-border"} ${v.cls}`}
              />
            ))
          ) : (
            <div className="w-full h-full flex justify-center items-center">
              <Code size={42} />
            </div>
          )}
        </AspectRatio>
        <h3 className="scroll-m-20 text-xl font-semibold tracking-tight">
          {interactive ? (
            <button
              type="button"
              onClick={openDetails}
              aria-haspopup="dialog"
              data-card-open
              className="text-left after:absolute after:inset-0 after:rounded-lg focus-visible:outline-none focus-visible:after:ring-2 focus-visible:after:ring-ring"
            >
              {name}
            </button>
          ) : (
            name
          )}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-3">
          {description}
        </p>
        <div className="w-full flex flex-row flex-wrap content-start gap-1">
          {languages.map((language) => (
            <Badge className="text-[10px]" variant="outline" key={language}>
              {language}
            </Badge>
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-2 self-end">
          <>
            {interactive && (
              <Button
                type="button"
                size="sm"
                onClick={openDetails}
                aria-haspopup="dialog"
                aria-label={`Open ${name} details`}
                className="relative z-10"
              >
                <Maximize2 />
                Details
              </Button>
            )}
            {source && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="relative z-10"
              >
                <a
                  href={source}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`View ${name} source code`}
                >
                  <Github />
                  Source
                </a>
              </Button>
            )}
            {live && (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="relative z-10"
              >
                <a
                  href={live}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${name} website`}
                >
                  <Globe />
                  Live site
                </a>
              </Button>
            )}
          </>
        </div>
      </article>
      {interactive && (
        <Dialog open={open} onOpenChange={handleOpenChange}>
          {mounted && (
            <DialogContent
              ref={setContent}
              morph
              tabIndex={-1}
              onOpenAutoFocus={(e) => {
                e.preventDefault();
                contentRef.current?.focus();
              }}
              className="sm:max-w-3xl lg:max-w-4xl"
            >
              <div className="p-6 pb-3 pr-14 space-y-1.5 text-left">
                <DialogTitle className="text-2xl">{name}</DialogTitle>
                <DialogDescription>{description}</DialogDescription>
              </div>
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-6 pb-6 space-y-4">
                {gallery.length > 0 && (
                  <ProjectCarousel images={gallery} name={name} />
                )}
                {highlights && highlights.length > 0 && (
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-muted-foreground">
                    {highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                )}
                <div className="flex flex-wrap gap-1">
                  {languages.map((language) => (
                    <Badge
                      className="text-[10px]"
                      variant="outline"
                      key={language}
                    >
                      {language}
                    </Badge>
                  ))}
                </div>
              </div>
              {(source || live) && (
                <div className="border-t px-6 py-3 flex flex-wrap gap-2">
                  {live && (
                    <Button asChild>
                      <a href={live} target="_blank" rel="noopener noreferrer">
                        <Globe />
                        Live site
                      </a>
                    </Button>
                  )}
                  {source && (
                    <Button asChild variant="outline">
                      <a
                        href={source}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Github />
                        Source
                      </a>
                    </Button>
                  )}
                </div>
              )}
            </DialogContent>
          )}
        </Dialog>
      )}
    </>
  );
}
