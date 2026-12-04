import { Link, useRouterState } from "@tanstack/react-router";
import { ArrowUpRight, Github, Linkedin, Menu, Sparkles, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navLinks, profile, sectionIds } from "@/data/portfolio";
import { useActiveSection } from "@/hooks/use-active-section";
import { sectionIdFromHref, scrollToId } from "@/lib/scroll";
import { ResumeButton } from "./ResumeButton";

/** Document scroll progress, 0–1. rAF-throttled so it never fights layout. */
function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0);
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return progress;
}

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = useRouterState({ select: (state) => state.location.pathname });
  const onHome = pathname === "/";
  const active = useActiveSection(onHome ? sectionIds : []);
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile sheet if the viewport grows past the breakpoint.
  useEffect(() => {
    const mql = window.matchMedia("(min-width: 1280px)");
    const sync = () => mql.matches && setOpen(false);
    mql.addEventListener("change", sync);
    return () => mql.removeEventListener("change", sync);
  }, []);

  // Lock body scroll while the mobile sheet is open.
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (href: string) => {
    setOpen(false);
    if (!onHome) return; // caller navigates home first
    const id = sectionIdFromHref(href);
    // Defer so the mobile sheet has released the body scroll lock.
    requestAnimationFrame(() => scrollToId(id));
    window.history.replaceState(null, "", href);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-300 ${
        scrolled
          ? "border-b border-border bg-background/85 backdrop-blur-xl"
          : "border-b border-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[84rem] items-center gap-4 px-5 sm:px-8">
        <Link
          to="/"
          className="group flex shrink-0 items-center gap-3"
          aria-label={`${profile.name} — back to top`}
          onClick={(event) => {
            if (!onHome) return;
            event.preventDefault();
            go("#home");
          }}
        >
          <span className="relative grid size-9 place-items-center overflow-hidden rounded-md border border-border-strong bg-surface-2 font-display text-[13px] font-bold tracking-tight text-signal transition-colors duration-300 group-hover:border-signal/60">
            {profile.monogram}
          </span>
          <span className="hidden min-w-0 flex-col leading-none sm:flex">
            <span className="truncate font-display text-[13px] font-semibold tracking-tight">
              Shivesh Vishwakarma
            </span>
            <span className="meta mt-1">AI Engineer · Full Stack</span>
          </span>
        </Link>

        <nav className="ml-auto hidden xl:block" aria-label="Sections">
          <ul className="flex items-center gap-0.5">
            {navLinks.map((link) => {
              const isActive = onHome && active === sectionIdFromHref(link.href);
              return (
                <li key={link.href}>
                  <a
                    href={onHome ? link.href : `/${link.href}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(event) => {
                      if (!onHome) return;
                      event.preventDefault();
                      go(link.href);
                    }}
                    className={`relative block rounded-md px-2.5 py-2 text-[12.5px] transition-colors duration-200 ${
                      isActive ? "text-signal" : "text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    {link.short}
                    <span
                      aria-hidden
                      className={`absolute inset-x-2.5 -bottom-px h-px origin-left bg-signal transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 xl:ml-3">
          {/* Assistant shortcut — an action, not a nav item, so it stays compact */}
          <a
            href={onHome ? "#assistant" : "/#assistant"}
            onClick={(event) => {
              if (!onHome) return;
              event.preventDefault();
              go("#assistant");
            }}
            className="hidden min-h-9 items-center gap-1.5 rounded-md border border-signal/40 bg-signal/[0.07] px-3 font-mono text-[10.5px] tracking-[0.12em] text-signal uppercase transition-colors duration-200 hover:bg-signal/15 md:inline-flex"
          >
            <Sparkles aria-hidden className="size-3" />
            Ask AI
          </a>

          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="GitHub profile"
            className="hidden size-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors duration-200 hover:border-border-strong hover:text-signal sm:grid"
          >
            <Github aria-hidden className="size-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer noopener"
            aria-label="LinkedIn profile"
            className="hidden size-9 place-items-center rounded-md border border-border text-muted-foreground transition-colors duration-200 hover:border-border-strong hover:text-signal sm:grid"
          >
            <Linkedin aria-hidden className="size-4" />
          </a>
          <div className="hidden sm:block">
            <ResumeButton size="sm" />
          </div>

          <button
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation menu" : "Open navigation menu"}
            className="grid size-10 shrink-0 place-items-center rounded-md border border-border text-foreground transition-colors duration-200 hover:border-border-strong xl:hidden"
          >
            {open ? <X aria-hidden className="size-5" /> : <Menu aria-hidden className="size-5" />}
          </button>
        </div>
      </div>

      {/* Scroll progress — a 1px rule, the only always-on motion in the header */}
      <div
        aria-hidden
        className={`h-px origin-left bg-signal transition-opacity duration-300 ${
          scrolled ? "opacity-100" : "opacity-0"
        }`}
        style={{ transform: `scaleX(${onHome ? progress : 0})` }}
      />

      {/* Mobile sheet */}
      <div
        id="mobile-navigation"
        hidden={!open}
        className="border-t border-border bg-background/97 backdrop-blur-xl xl:hidden"
      >
        <nav aria-label="Sections" className="mx-auto max-w-[84rem] px-5 sm:px-8">
          <ul className="max-h-[calc(100dvh-9rem)] overflow-y-auto py-3">
            {navLinks.map((link, index) => {
              const isActive = onHome && active === sectionIdFromHref(link.href);
              return (
                <li key={link.href} className="border-b border-border/60 last:border-b-0">
                  <a
                    href={onHome ? link.href : `/${link.href}`}
                    aria-current={isActive ? "true" : undefined}
                    onClick={(event) => {
                      if (!onHome) return;
                      event.preventDefault();
                      go(link.href);
                    }}
                    className="flex min-h-12 items-center gap-4 py-2.5"
                  >
                    <span className={`meta w-6 ${isActive ? "text-signal" : ""}`}>
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span
                      className={`font-display text-[15px] tracking-tight ${
                        isActive ? "text-signal" : "text-foreground"
                      }`}
                    >
                      {link.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      className={`ml-auto size-4 ${isActive ? "text-signal" : "text-faint"}`}
                    />
                  </a>
                </li>
              );
            })}

            {/* Assistant lives in the sheet rather than the desktop bar */}
            <li className="border-b border-border/60 last:border-b-0">
              <a
                href={onHome ? "#assistant" : "/#assistant"}
                onClick={(event) => {
                  if (!onHome) return;
                  event.preventDefault();
                  go("#assistant");
                }}
                className="flex min-h-12 items-center gap-4 py-2.5"
              >
                <span className="meta w-6 text-signal">AI</span>
                <span className="font-display text-[15px] tracking-tight text-signal">
                  Ask the assistant
                </span>
                <Sparkles aria-hidden className="ml-auto size-4 text-signal" />
              </a>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-2 border-t border-border py-4">
            <ResumeButton size="sm" className="flex-1" />
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border px-3.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-border-strong hover:text-signal"
            >
              <Github aria-hidden className="size-3.5" /> GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border px-3.5 font-mono text-[11px] text-muted-foreground transition-colors hover:border-border-strong hover:text-signal"
            >
              <Linkedin aria-hidden className="size-3.5" /> LinkedIn
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
