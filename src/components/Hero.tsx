import { Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  FileText,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";
import { profile, systemStatus, tickerItems } from "@/data/portfolio";
import { scrollToId } from "@/lib/scroll";
import { ProfileImage } from "./ProfileImage";
import { ResumeButton } from "./ResumeButton";
import { Reveal } from "./Reveal";

function StatusInstrument() {
  return (
    <div className="surface-panel scan-arm relative overflow-hidden rounded-lg">
      <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
        <span className="meta-signal">AI System Status</span>
        <span className="meta flex items-center gap-1.5">
          <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
          live
        </span>
      </div>

      <ul className="divide-y divide-border">
        {systemStatus.map((row, index) => (
          <li
            key={row.layer}
            className="flex items-center gap-3 px-4 py-2.5 transition-colors duration-200 hover:bg-surface-2"
            style={{ transitionDelay: `${index * 20}ms` }}
          >
            <span className="font-mono text-[11px] tracking-wide text-muted-foreground">
              {row.layer}
            </span>
            <span aria-hidden className="h-px flex-1 bg-border" />
            {/* indeterminate activity line — deliberately not a percentage */}
            <span aria-hidden className="relative h-[3px] w-10 overflow-hidden bg-surface-3">
              <span className="absolute inset-y-0 w-1/2 bg-signal/70 motion-safe:animate-[sv-sweep_2.8s_ease-in-out_infinite]" />
            </span>
            <span className="font-mono text-[10px] tracking-[0.16em] text-signal">{row.state}</span>
          </li>
        ))}
      </ul>

      <p className="border-t border-border px-4 py-2 font-mono text-[10px] leading-relaxed text-faint">
        Reflects the stack I actively build with — not a live telemetry feed.
      </p>
    </div>
  );
}

function Ticker() {
  // The track holds two identical runs and translates -50%, so the loop is seamless.
  const run = (
    <ul className="flex shrink-0 items-center" aria-hidden>
      {tickerItems.map((item) => (
        <li key={item} className="flex items-center">
          <span className="px-5 font-mono text-[10.5px] tracking-[0.18em] text-faint">{item}</span>
          <span aria-hidden className="text-signal/40">
            ◆
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative overflow-hidden border-y border-border bg-surface/40 py-2.5">
      <div className="marquee-track motion-reduce:hidden">
        {run}
        {run}
      </div>
      <ul className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 motion-reduce:flex sm:hidden">
        {tickerItems.slice(0, 8).map((item) => (
          <li key={item} className="font-mono text-[10px] tracking-[0.16em] text-faint">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Hero() {
  const go = (id: string) => (event: React.MouseEvent) => {
    event.preventDefault();
    scrollToId(id);
    window.history.replaceState(null, "", `#${id}`);
  };

  return (
    <section id="home" aria-labelledby="hero-heading" className="relative isolate overflow-hidden">
      {/* ambient layers */}
      <div aria-hidden className="grid-field absolute inset-0 -z-20" />
      <div aria-hidden className="absolute inset-x-0 top-0 -z-10 h-px bg-border-strong" />
      <div
        aria-hidden
        className="absolute -top-40 left-1/2 -z-10 h-80 w-[52rem] max-w-full -translate-x-1/2 rounded-full bg-signal/[0.055] blur-[120px] motion-safe:animate-[sv-drift_18s_ease-in-out_infinite]"
      />

      <div className="mx-auto w-full max-w-[84rem] px-5 sm:px-8">
        <div className="grid gap-12 pt-12 pb-16 sm:pt-16 lg:grid-cols-12 lg:gap-10 lg:pt-20 lg:pb-20">
          {/* ------------------------------------------------------- identity */}
          <div className="lg:col-span-7 xl:col-span-7">
            <Reveal>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="meta-signal inline-flex items-center gap-2">
                  <span aria-hidden className="pulse-dot size-1.5 rounded-full bg-signal" />
                  {profile.availability}
                </span>
                <span aria-hidden className="hidden h-3 w-px bg-border-strong sm:block" />
                <span className="meta inline-flex items-center gap-1.5">
                  <MapPin aria-hidden className="size-3" />
                  {profile.location}
                </span>
              </div>
            </Reveal>

            <h1 id="hero-heading" className="mt-7">
              <span className="line-mask">
                <Reveal far>
                  <span className="block font-display text-[2.25rem] leading-[0.94] font-bold tracking-[-0.045em] uppercase sm:text-6xl lg:text-[4.6rem]">
                    Shivesh
                  </span>
                </Reveal>
              </span>
              <span className="line-mask">
                <Reveal far delay={90}>
                  <span className="block font-display text-[2.25rem] leading-[0.94] font-bold tracking-[-0.045em] uppercase sm:text-6xl lg:text-[4.6rem]">
                    Vishwakarma
                  </span>
                </Reveal>
              </span>
            </h1>

            <Reveal delay={170}>
              <ul className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2">
                {profile.roles.map((role, index) => (
                  <li key={role} className="flex items-center gap-3">
                    {index > 0 ? (
                      <span aria-hidden className="text-signal/60">
                        /
                      </span>
                    ) : null}
                    <span className="font-display text-[0.95rem] tracking-tight text-foreground sm:text-base">
                      {role}
                    </span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={230}>
              <p className="mt-6 max-w-xl text-[1.05rem] leading-relaxed text-foreground/90 sm:text-lg">
                {profile.headline}
              </p>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">
                {profile.subheadline}
              </p>
            </Reveal>

            <Reveal delay={300}>
              <div className="mt-8 flex flex-wrap gap-2.5">
                <a
                  href="#projects"
                  onClick={go("projects")}
                  className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
                >
                  View Projects
                  <ArrowRight
                    aria-hidden
                    className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                  />
                </a>
                <ResumeButton variant="outline" />
                <Link
                  to="/resume"
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:border-signal/60 hover:text-signal"
                >
                  <FileText aria-hidden className="size-4" />
                  View Resume
                </Link>
                <a
                  href="#contact"
                  onClick={go("contact")}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:text-foreground"
                >
                  Contact
                  <ArrowDown aria-hidden className="size-4" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={360}>
              <ul className="mt-8 flex flex-wrap items-center gap-2">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border px-3.5 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
                  >
                    <Github aria-hidden className="size-3.5" /> GitHub
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border px-3.5 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
                  >
                    <Linkedin aria-hidden className="size-3.5" /> LinkedIn
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border px-3.5 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
                  >
                    <Mail aria-hidden className="size-3.5" /> Email
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phoneHref}`}
                    className="inline-flex min-h-9 items-center gap-2 rounded-md border border-border px-3.5 font-mono text-[11px] text-muted-foreground transition-colors duration-200 hover:border-signal/50 hover:text-signal"
                  >
                    <Phone aria-hidden className="size-3.5" /> {profile.phone}
                  </a>
                </li>
              </ul>
            </Reveal>
          </div>

          {/* --------------------------------------------------- instrument */}
          <div className="lg:col-span-5">
            <Reveal
              delay={140}
              className="grid gap-5 sm:grid-cols-[minmax(0,0.85fr)_minmax(0,1fr)] lg:grid-cols-1"
            >
              <ProfileImage className="mx-auto w-full max-w-[19rem] sm:mx-0" />
              <StatusInstrument />
            </Reveal>
          </div>
        </div>
      </div>

      <Ticker />
    </section>
  );
}
