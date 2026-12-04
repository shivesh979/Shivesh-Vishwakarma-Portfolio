import { ArrowUpRight, GitFork, Github, Scale, Star } from "lucide-react";
import { profile, repositories } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * Static, verified repository records.
 *
 * No GitHub API call is made: that would mean shipping a token to the browser
 * for a decorative gain, and it would break the moment a rate limit hit. The
 * list below mirrors what is publicly visible on the profile, and the profile
 * itself remains the live source of truth.
 */
function RepoCard({ repo }: { repo: (typeof repositories)[number] }) {
  return (
    <a
      href={repo.url}
      target="_blank"
      rel="noreferrer noopener"
      className="surface-panel lift group flex h-full flex-col rounded-lg p-4 focus-visible:border-signal/60"
    >
      <div className="flex items-start justify-between gap-3">
        <h4 className="min-w-0 truncate font-mono text-[13px] tracking-tight text-foreground transition-colors duration-200 group-hover:text-signal">
          {repo.name}
        </h4>
        <ArrowUpRight
          aria-hidden
          className="mt-0.5 size-3.5 shrink-0 text-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-signal"
        />
      </div>

      <p
        className={`mt-2.5 flex-1 text-[12.5px] leading-relaxed ${
          repo.description ? "text-muted-foreground" : "text-faint italic"
        }`}
      >
        {repo.description ?? "No description on the repository."}
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-x-3.5 gap-y-2 border-t border-border pt-3">
        {repo.language ? (
          <span className="inline-flex items-center gap-1.5 font-mono text-[10.5px] text-muted-foreground">
            <span aria-hidden className="size-2 rounded-full bg-signal/70" />
            {repo.language}
          </span>
        ) : null}
        {repo.license ? (
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-faint">
            <Scale aria-hidden className="size-3" />
            {repo.license}
          </span>
        ) : null}
        {repo.stars > 0 ? (
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-faint">
            <Star aria-hidden className="size-3" />
            {repo.stars}
          </span>
        ) : null}
        {repo.fork ? (
          <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-faint">
            <GitFork aria-hidden className="size-3" />
            fork
          </span>
        ) : null}
        <span className="meta ml-auto">{repo.updated}</span>
      </div>
    </a>
  );
}

function LinkedInCard() {
  return (
    <Reveal delay={90}>
      <article className="surface-panel bracket-alt flex h-full flex-col overflow-hidden rounded-lg">
        <div className="border-b border-border px-5 py-3">
          <span className="meta-signal">Professional network</span>
        </div>

        <div className="flex flex-1 flex-col p-5">
          <p className="font-display text-lg leading-snug tracking-tight">
            Let&rsquo;s connect professionally.
          </p>
          <p className="mt-3 text-[13px] leading-relaxed text-muted-foreground">
            Open to software engineering and AI/ML roles from July 2027. If you are hiring, building
            an AI product, or just want to compare notes on applied LLM work — the invitation is
            open.
          </p>

          <ul className="mt-5 grid gap-2">
            {[
              { label: "Role", value: "AI Engineer · Full Stack · Generative AI" },
              { label: "Location", value: profile.location },
              { label: "Graduation", value: profile.availabilityNote },
            ].map((row) => (
              <li key={row.label} className="flex gap-3 text-[12.5px]">
                <span className="meta w-20 shrink-0 pt-px">{row.label}</span>
                <span className="min-w-0 flex-1 text-muted-foreground">{row.value}</span>
              </li>
            ))}
          </ul>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            className="group/link mt-auto inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-border-strong px-5 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-signal hover:text-signal active:translate-y-px"
          >
            Connect on LinkedIn
            <ArrowUpRight
              aria-hidden
              className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
            />
          </a>
        </div>
      </article>
    </Reveal>
  );
}

export function GitHubSection() {
  const featured = repositories.filter((repo) => repo.featured);
  const rest = repositories.filter((repo) => !repo.featured);
  const own = repositories.filter((repo) => !repo.fork).length;

  return (
    <Section
      id="github"
      index="11"
      eyebrow="Code"
      title="The code behind the case studies."
      description={`${repositories.length} repositories, ${own} of them my own work. Every project on this site links straight to its source, so the claims can be checked rather than taken on trust.`}
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ------------------------------------------------------ repositories */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="meta-signal">Featured repositories</h3>
              <span className="meta">github.com/{profile.githubHandle}</span>
            </div>
          </Reveal>

          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {featured.map((repo, index) => (
              <Reveal as="li" key={repo.url} delay={index * 70} className="h-full">
                <RepoCard repo={repo} />
              </Reveal>
            ))}
          </ul>

          {rest.length > 0 ? (
            <>
              <Reveal>
                <h3 className="meta mt-8">Other repositories</h3>
              </Reveal>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {rest.map((repo, index) => (
                  <Reveal as="li" key={repo.url} delay={index * 60}>
                    <a
                      href={repo.url}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group flex items-center gap-3 rounded-md border border-border bg-surface px-3.5 py-3 transition-colors duration-200 hover:border-signal/50"
                    >
                      <Github
                        aria-hidden
                        className="size-3.5 shrink-0 text-faint transition-colors duration-200 group-hover:text-signal"
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-mono text-[12px] text-foreground transition-colors duration-200 group-hover:text-signal">
                          {repo.name}
                        </span>
                        {repo.description ? (
                          <span className="mt-0.5 block truncate text-[11.5px] text-muted-foreground">
                            {repo.description}
                          </span>
                        ) : null}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        className="size-3.5 shrink-0 text-faint transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-signal"
                      />
                    </a>
                  </Reveal>
                ))}
              </ul>
            </>
          ) : null}

          <Reveal delay={80}>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group/link mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
            >
              <Github aria-hidden className="size-4" />
              View full GitHub profile
              <ArrowUpRight
                aria-hidden
                className="size-4 transition-transform duration-200 group-hover/link:translate-x-0.5"
              />
            </a>
          </Reveal>
        </div>

        {/* --------------------------------------------------------- linkedin */}
        <div className="lg:col-span-5">
          <LinkedInCard />
        </div>
      </div>
    </Section>
  );
}
