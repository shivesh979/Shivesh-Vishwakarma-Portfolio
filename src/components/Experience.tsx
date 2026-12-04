import { ArrowUpRight, Github } from "lucide-react";
import { experience } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      index="03"
      eyebrow="Experience"
      title="Two internships in AI, Generative AI and Agentic AI."
      description="Both focused on building and reasoning about AI systems rather than only using them — from prototype components to multi-agent research pipelines."
    >
      <ol className="relative space-y-6 pl-7 sm:pl-9">
        {/* spine */}
        <span
          aria-hidden
          className="absolute inset-y-2 left-[0.3rem] w-px bg-border-strong sm:left-[0.55rem]"
        />

        {experience.map((item, index) => (
          <Reveal as="li" key={item.id} delay={index * 110} className="relative">
            <span
              aria-hidden
              className="absolute -left-[1.55rem] top-6 size-2.5 rounded-full border-2 border-signal bg-background sm:-left-[1.8rem]"
            />
            <span
              aria-hidden
              className="absolute -left-[1.15rem] top-7 h-px w-3 bg-border-strong sm:-left-[1.35rem] sm:w-4"
            />

            <article className="surface-panel sweep overflow-hidden rounded-lg">
              <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-border px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="meta-signal">{item.kind}</p>
                  <h3 className="mt-2 font-display text-lg tracking-tight sm:text-xl">
                    {item.org}
                  </h3>
                  <p className="mt-1 text-[13px] text-signal-dim">{item.role}</p>
                </div>
                <dl className="flex shrink-0 gap-6 text-right">
                  <div>
                    <dt className="meta">Start</dt>
                    <dd className="mt-1 font-mono text-[11px] text-foreground">{item.start}</dd>
                  </div>
                  <div>
                    <dt className="meta">End</dt>
                    <dd className="mt-1 font-mono text-[11px] text-foreground">{item.end}</dd>
                  </div>
                </dl>
              </header>

              <div className="px-5 py-5 sm:px-6">
                <ul className="space-y-3">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex gap-3 text-[13.5px] leading-relaxed text-muted-foreground"
                    >
                      <span aria-hidden className="mt-[0.55rem] size-1 shrink-0 bg-signal/70" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <ul className="mt-5 flex flex-wrap gap-2 border-t border-border pt-5">
                  {item.focus.map((tag) => (
                    <li key={tag} className="chip">
                      {tag}
                    </li>
                  ))}
                </ul>

                {item.repository ? (
                  <a
                    href={item.repository}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="group mt-5 inline-flex min-h-6 items-center gap-2 text-[12.5px] font-medium text-muted-foreground transition-colors hover:text-signal"
                  >
                    <Github aria-hidden className="size-4" />
                    <span className="border-b border-dashed border-border-strong pb-0.5 group-hover:border-signal/60">
                      Repository for this work
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className="size-3.5 transition-transform group-hover:translate-x-0.5"
                    />
                  </a>
                ) : null}
              </div>
            </article>
          </Reveal>
        ))}
      </ol>
    </Section>
  );
}
