import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

/**
 * Section shell with the sheet-margin treatment: a monospace index + label in
 * the left gutter on wide screens, an eyebrow above the heading everywhere else.
 */
export function Section({
  id,
  index,
  eyebrow,
  title,
  description,
  aside,
  children,
  className = "",
  contentClassName = "",
}: {
  id: string;
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  aside?: ReactNode;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`relative scroll-mt-24 border-t border-border ${className}`}
    >
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8">
        {/*
          The base track is `minmax(0,1fr)`, not the implicit `auto`. An `auto`
          track is sized by its min-content, so one long unbreakable string — a
          repository name, a URL, a display-sized word — would widen the whole
          column past the viewport and produce horizontal scroll. Capping the
          track at 1fr lets that content shrink and clip instead.
        */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-x-8 lg:grid-cols-[3.25rem_minmax(0,1fr)] xl:grid-cols-[4rem_minmax(0,1fr)]">
          {/* Sheet margin — desktop only, purely decorative */}
          <div aria-hidden className="hidden lg:block">
            <div className="sticky top-28 flex flex-col items-center gap-4 py-20">
              <span className="meta-signal">{index}</span>
              <span className="h-10 w-px bg-border" />
              <span className="rail-label">{eyebrow}</span>
            </div>
          </div>

          <div className="py-16 sm:py-20 lg:py-24">
            <Reveal>
              <p className="meta-signal flex items-center gap-2.5 lg:hidden">
                <span>{index}</span>
                <span aria-hidden className="h-px w-6 bg-signal/50" />
                <span>{eyebrow}</span>
              </p>
              <h2
                id={`${id}-heading`}
                className="mt-4 max-w-3xl text-[1.75rem] leading-[1.1] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.06]"
              >
                {title}
              </h2>
              {description ? (
                <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground">
                  {description}
                </p>
              ) : null}
            </Reveal>

            <div className={`mt-10 sm:mt-12 ${contentClassName}`}>{children}</div>

            {aside ? <div className="mt-10">{aside}</div> : null}
          </div>
        </div>
      </div>
    </section>
  );
}
