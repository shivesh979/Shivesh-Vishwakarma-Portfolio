import { Link } from "@tanstack/react-router";
import { ArrowUpRight, CircleSlash, Github } from "lucide-react";
import type { Project } from "@/data/portfolio";

const categoryTone: Record<Project["category"], string> = {
  "Machine Learning": "text-signal",
  "Generative AI": "text-signal",
  "Computer Vision": "text-signal",
};

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="surface-panel bracket group relative flex h-full flex-col overflow-hidden rounded-lg transition-[transform,border-color] duration-300 hover:-translate-y-1 hover:border-border-strong">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-border-strong transition-colors duration-300 group-hover:bg-signal/60"
      />

      <header className="flex items-start gap-4 border-b border-border px-5 py-4 sm:px-6">
        <span className="meta-signal shrink-0 pt-1">{project.index}</span>
        <div className="min-w-0 flex-1">
          <p className={`meta ${categoryTone[project.category]}`}>{project.category}</p>
          <h3 className="mt-1.5 font-display text-[1.05rem] leading-snug tracking-tight sm:text-xl">
            {project.name}
          </h3>
        </div>
      </header>

      <div className="flex flex-1 flex-col px-5 py-5 sm:px-6">
        <p className="text-[13.5px] leading-relaxed text-muted-foreground">{project.summary}</p>

        {/* verified metrics only */}
        {project.metrics.length > 0 ? (
          <dl className="mt-5 grid gap-px overflow-hidden rounded-md border border-border bg-border sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div key={metric.label} className="bg-surface-2 px-3 py-3">
                <dt className="meta leading-tight">{metric.label}</dt>
                <dd className="mt-1.5 font-display text-lg font-semibold tracking-tight text-foreground">
                  {metric.value}
                </dd>
                {metric.note ? (
                  <dd className="mt-0.5 font-mono text-[9.5px] leading-tight text-faint">
                    {metric.note}
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
        ) : null}

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.stack.slice(0, 8).map((tech) => (
            <li key={tech} className="chip">
              {tech}
            </li>
          ))}
          {project.stack.length > 8 ? (
            <li className="chip border-dashed">+{project.stack.length - 8}</li>
          ) : null}
        </ul>

        <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
          {project.features.slice(0, 4).map((feature) => (
            <li
              key={feature}
              className="flex gap-3 text-[13px] leading-relaxed text-muted-foreground"
            >
              <span aria-hidden className="mt-[0.55rem] size-1 shrink-0 bg-signal/60" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap items-center gap-2 pt-6">
          <Link
            to="/projects/$slug"
            params={{ slug: project.slug }}
            className="group/link inline-flex min-h-10 items-center gap-1.5 rounded-lg bg-signal px-4 text-[12.5px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
          >
            Case study
            <ArrowUpRight
              aria-hidden
              className="size-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
            />
          </Link>

          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-[12.5px] font-medium text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
            >
              <Github aria-hidden className="size-3.5" /> Source
            </a>
          ) : (
            <span
              className="hatch inline-flex min-h-10 cursor-not-allowed items-center gap-1.5 rounded-lg border border-dashed border-border px-4 text-[12.5px] text-faint"
              title="No public repository has been published for this project yet"
            >
              <CircleSlash aria-hidden className="size-3.5" /> Not published
            </span>
          )}

          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-10 items-center gap-1.5 rounded-lg border border-border px-4 text-[12.5px] font-medium text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
            >
              Live demo
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
