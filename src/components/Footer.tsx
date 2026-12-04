import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUp, FileText, Github, Linkedin, Mail } from "lucide-react";
import { profile, sectionIndex } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";

const year = new Date().getFullYear();

export function Footer() {
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onHome = pathname === "/";
  return (
    <footer className="border-t border-border">
      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8">
        <div className="grid gap-10 py-14 lg:grid-cols-12 lg:gap-8">
          {/* ------------------------------------------------------- identity */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <span className="grid size-9 place-items-center rounded-md border border-border-strong bg-surface-2 font-display text-[13px] font-bold tracking-tight text-signal">
                {profile.monogram}
              </span>
              <span className="min-w-0">
                <span className="block font-display text-[13px] font-semibold tracking-tight">
                  {profile.name}
                </span>
                <span className="meta mt-1">AI Engineer · Full Stack</span>
              </span>
            </div>

            <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-muted-foreground">
              {profile.professionalTitle}. Building intelligent applications by combining full-stack
              engineering, machine learning and Generative AI.
            </p>

            <ul className="mt-5 flex items-center gap-2">
              {[
                { icon: Github, label: "GitHub", href: profile.github },
                { icon: Linkedin, label: "LinkedIn", href: profile.linkedin },
                { icon: Mail, label: "Email", href: `mailto:${profile.email}` },
              ].map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target={item.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer noopener"
                    aria-label={item.label}
                    className="grid size-10 place-items-center rounded-md border border-border text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
                  >
                    <item.icon aria-hidden className="size-4" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* ------------------------------------------------------ jump grid */}
          <nav aria-label="All sections" className="lg:col-span-5">
            <h2 className="meta">Index</h2>
            <ul className="mt-4 grid gap-x-6 gap-y-0.5 sm:grid-cols-2">
              {sectionIndex.map((item) => (
                <li key={item.id}>
                  <Link
                    to="/"
                    hash={item.id}
                    onClick={(event) => {
                      if (!onHome) return;
                      event.preventDefault();
                      scrollToId(item.id);
                      window.history.replaceState(null, "", `#${item.id}`);
                    }}
                    className="group flex items-baseline gap-3 py-1.5"
                  >
                    <span aria-hidden className="meta w-5 shrink-0 text-faint">
                      {item.index}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[13px] text-foreground transition-colors duration-200 group-hover:text-signal">
                        {item.label}
                      </span>
                      <span className="block truncate text-[11.5px] text-faint">
                        {item.summary}
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ---------------------------------------------------- availability */}
          <div className="lg:col-span-3">
            <h2 className="meta">Availability</h2>
            <p className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] text-signal">
              <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
              {profile.availability}
            </p>
            <p className="mt-2.5 text-[12.5px] leading-relaxed text-muted-foreground">
              {profile.availabilityNote}
            </p>
            <p className="mt-4 text-[12.5px] text-muted-foreground">{profile.location}</p>

            <div className="mt-5 flex flex-wrap items-center gap-2">
              <Link
                to="/resume"
                className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border-strong px-3 font-mono text-[10px] tracking-[0.16em] text-foreground uppercase transition-colors duration-200 hover:border-signal/60 hover:text-signal"
              >
                <FileText aria-hidden className="size-3" />
                Resume
              </Link>
              <button
                type="button"
                onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                className="group inline-flex min-h-9 items-center gap-2 rounded-md border border-border px-3 font-mono text-[10px] tracking-[0.16em] text-faint uppercase transition-colors duration-200 hover:border-signal/50 hover:text-signal"
              >
                <ArrowUp
                  aria-hidden
                  className="size-3 transition-transform duration-200 group-hover:-translate-y-0.5"
                />
                Back to top
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-border py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[12px] text-muted-foreground">
            © {year} {profile.name}. All rights reserved.
          </p>
          <p className="meta">
            React · TanStack Start · Tailwind CSS — every claim on this page links to its source
          </p>
        </div>
      </div>
    </footer>
  );
}
