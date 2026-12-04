import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, ArrowUpRight, CircleSlash, Github } from "lucide-react";
import { assetManifest } from "virtual:asset-manifest";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Reveal } from "@/components/Reveal";
import { projects } from "@/data/portfolio";

export const Route = createFileRoute("/projects/$slug")({
  loader: ({ params }) => {
    const project = projects.find((item) => item.slug === params.slug);
    if (!project) throw notFound();
    return { project };
  },
  head: ({ loaderData, params }) => {
    if (!loaderData) {
      return {
        meta: [
          { title: "Project not found | Shivesh Vishwakarma" },
          { name: "robots", content: "noindex" },
        ],
      };
    }

    const project = loaderData.project;
    const title = `${project.name} | Shivesh Vishwakarma`;
    const description = project.summary;

    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "article" },
        { property: "og:url", content: `/projects/${params.slug}` },
        {
          name: "twitter:card",
          content: assetManifest.social ? "summary_large_image" : "summary",
        },
        ...(assetManifest.social
          ? [
              { property: "og:image", content: assetManifest.social },
              { name: "twitter:image", content: assetManifest.social },
            ]
          : []),
      ],
      links: [{ rel: "canonical", href: `/projects/${params.slug}` }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "CreativeWork",
            name: project.name,
            description: project.summary,
            url: project.github ?? undefined,
            codeRepository: project.github ?? undefined,
            programmingLanguage: project.stack,
            creator: { "@type": "Person", name: "Shivesh Vishwakarma" },
          }),
        },
      ],
    };
  },
  component: ProjectDetail,
  notFoundComponent: ProjectNotFound,
});

function ProjectNotFound() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />
      <main id="main" className="mx-auto w-full max-w-[84rem] flex-1 px-5 py-24 sm:px-8">
        <p className="meta-signal">404 · no record</p>
        <h1 className="mt-4 font-display text-3xl tracking-tight sm:text-4xl">Project not found</h1>
        <p className="mt-4 max-w-md text-[14px] leading-relaxed text-muted-foreground">
          That case study does not exist. It may have been renamed, or the link may be incomplete.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-colors hover:bg-signal/88"
        >
          <ArrowLeft aria-hidden className="size-4" /> Back to the portfolio
        </Link>
      </main>
      <Footer />
    </div>
  );
}

function Block({
  title,
  children,
  className = "",
}: {
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Reveal className={className}>
      <section className="surface-panel h-full overflow-hidden rounded-lg">
        <h2 className="border-b border-border px-5 py-3">
          <span className="meta-signal">{title}</span>
        </h2>
        <div className="px-5 py-4 text-[13.5px] leading-relaxed text-muted-foreground">
          {children}
        </div>
      </section>
    </Reveal>
  );
}

function List({ items }: { items: readonly string[] }) {
  return (
    <ul className="space-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden className="mt-[0.5rem] size-1 shrink-0 bg-signal/70" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  );
}

function ProjectDetail() {
  const { project } = Route.useLoaderData();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main id="main">
        {/* ------------------------------------------------------------ header */}
        <header className="relative isolate overflow-hidden border-b border-border">
          <div aria-hidden className="grid-field absolute inset-0 -z-20" />
          <div
            aria-hidden
            className="absolute -top-32 left-1/3 -z-10 size-[30rem] max-w-full -translate-x-1/2 rounded-full bg-signal/[0.05] blur-[120px] motion-safe:animate-[sv-drift_20s_ease-in-out_infinite]"
          />

          <div className="mx-auto w-full max-w-[84rem] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-16">
            <Link
              to="/"
              hash="projects"
              className="group inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-faint uppercase transition-colors duration-200 hover:text-signal"
            >
              <ArrowLeft
                aria-hidden
                className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              All projects
            </Link>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="meta-signal">Case study {project.index}</span>
              <span aria-hidden className="h-3 w-px bg-border-strong" />
              <span className="meta">{project.category}</span>
            </div>

            <h1 className="mt-4 max-w-4xl font-display text-[2rem] leading-[1.06] tracking-tight sm:text-5xl lg:text-[3.4rem]">
              {project.name}
            </h1>

            <p className="mt-5 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
              {project.summary}
            </p>

            {/* verified metrics only */}
            {project.metrics.length > 0 ? (
              <dl className="mt-8 grid max-w-2xl gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-3">
                {project.metrics.map((metric) => (
                  <div key={metric.label} className="bg-surface px-4 py-4">
                    <dt className="meta leading-tight">{metric.label}</dt>
                    <dd className="mt-1.5 font-display text-xl font-semibold tracking-tight tabular-nums">
                      {metric.value}
                    </dd>
                    {metric.note ? (
                      <dd className="mt-1 font-mono text-[9.5px] leading-tight text-faint">
                        {metric.note}
                      </dd>
                    ) : null}
                  </div>
                ))}
              </dl>
            ) : null}

            {/* stack */}
            <ul className="mt-7 flex flex-wrap gap-1.5">
              {project.stack.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>

            {/* actions — honest about what exists */}
            <div className="mt-8 flex flex-wrap items-center gap-2.5">
              <Link
                to="/"
                hash="projects"
                className="group/other inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
              >
                <ArrowLeft aria-hidden className="size-4" /> Other projects
              </Link>

              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group/repo inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
                >
                  <Github aria-hidden className="size-4" />
                  View source
                  <ArrowUpRight
                    aria-hidden
                    className="size-3.5 transition-transform duration-200 group-hover/repo:translate-x-0.5"
                  />
                </a>
              ) : (
                <span
                  className="hatch inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-border px-5 text-[13px] text-faint"
                  title="No public repository has been published for this project yet"
                >
                  <CircleSlash aria-hidden className="size-4" />
                  Repository not published
                </span>
              )}

              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong px-5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-signal hover:text-signal"
                >
                  Live demo
                  <ArrowUpRight aria-hidden className="size-3.5" />
                </a>
              ) : null}
            </div>
          </div>
        </header>

        {/* ------------------------------------------------------------- body */}
        <div className="mx-auto w-full max-w-[84rem] px-5 py-14 sm:px-8 sm:py-16">
          <div className="grid gap-4 lg:grid-cols-2">
            <Block title="Problem">
              <p>{project.problem}</p>
            </Block>
            <Block title="Solution">
              <p>{project.solution}</p>
            </Block>
          </div>

          <Reveal>
            <section className="surface-panel mt-4 overflow-hidden rounded-lg">
              <h2 className="border-b border-border px-5 py-3">
                <span className="meta-signal">Architecture</span>
              </h2>
              <ol className="flex flex-wrap items-stretch gap-px bg-border">
                {project.architecture.map((layer, index) => (
                  <li
                    key={layer}
                    className="flex min-w-[9rem] flex-1 items-center gap-2 bg-surface px-4 py-3.5"
                  >
                    <span aria-hidden className="meta-signal">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="min-w-0 font-mono text-[11.5px] leading-snug text-foreground">
                      {layer}
                    </span>
                  </li>
                ))}
              </ol>
            </section>
          </Reveal>

          <div className="mt-4 grid gap-4 lg:grid-cols-2">
            <Block title="Key features">
              <List items={project.features} />
            </Block>
            <Block title="Technology stack">
              <ul className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <li key={tech} className="chip">
                    {tech}
                  </li>
                ))}
              </ul>
            </Block>
            <Block title="My contribution">
              <List items={project.contribution} />
            </Block>
            <Block title="Challenges">
              <List items={project.challenges} />
            </Block>
            <Block title="What I would do next">
              <List items={project.future} />
            </Block>
            <Block title="Source of record">
              <p>{project.sourceNote}</p>
            </Block>
          </div>
        </div>

        {/* ------------------------------------------------------------- next */}
        <div className="border-t border-border">
          <div className="mx-auto flex w-full max-w-[84rem] flex-wrap items-center justify-between gap-4 px-5 py-10 sm:px-8">
            <p className="max-w-md text-[13px] leading-relaxed text-muted-foreground">
              Every figure and capability on this page is taken from the project itself. Where
              something has not been published, the page says so instead of implying otherwise.
            </p>
            <Link
              to="/"
              hash="contact"
              className="group/cta inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
            >
              Get in touch
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover/cta:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
