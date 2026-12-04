import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportRuntimeError } from "../lib/error-reporting";
import { profile, sectionIndex } from "../data/portfolio";
import { assetManifest } from "virtual:asset-manifest";

function NotFoundComponent() {
  return (
    <div className="relative isolate flex min-h-screen flex-col bg-background">
      <div aria-hidden className="grid-field absolute inset-0 -z-10" />

      <main className="mx-auto flex w-full max-w-[84rem] flex-1 flex-col justify-center px-5 py-20 sm:px-8">
        <p className="meta-signal">404 · route not found</p>
        <h1 className="mt-5 max-w-2xl font-display text-[2.25rem] leading-[1.05] tracking-tight sm:text-5xl">
          This page does not exist.
        </h1>
        <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground">
          The link is either out of date or mistyped. Every section of the portfolio is listed
          below.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex min-h-11 w-fit items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-colors hover:bg-signal/88"
        >
          Back to the portfolio
        </Link>

        <nav aria-label="All sections" className="mt-12 border-t border-border pt-8">
          <ul className="grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {sectionIndex.map((item) => (
              <li key={item.id}>
                <Link to="/" hash={item.id} className="group flex items-baseline gap-3">
                  <span aria-hidden className="meta w-5 shrink-0 text-faint">
                    {item.index}
                  </span>
                  <span className="min-w-0">
                    <span className="block text-[13.5px] text-foreground transition-colors duration-200 group-hover:text-signal">
                      {item.label}
                    </span>
                    <span className="block truncate text-[12px] text-faint">{item.summary}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </main>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  const router = useRouter();
  useEffect(() => {
    reportRuntimeError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-background">
      <div aria-hidden className="grid-field absolute inset-0 -z-10" />

      <main className="mx-auto flex w-full max-w-[84rem] flex-1 flex-col justify-center px-5 py-20 sm:px-8">
        <p className="meta-signal">500 · render failure</p>
        <h1 className="mt-5 max-w-2xl font-display text-[2.25rem] leading-[1.05] tracking-tight sm:text-5xl">
          This section didn&rsquo;t load.
        </h1>
        <p className="mt-5 max-w-lg text-[0.95rem] leading-relaxed text-muted-foreground">
          Something failed while rendering. Reloading usually clears it — if it keeps happening, the
          error has been logged.
        </p>

        <div className="mt-8 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-colors hover:bg-signal/88"
          >
            Try again
          </button>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong px-5 text-[13px] font-medium text-foreground transition-colors hover:border-signal/50 hover:text-signal"
          >
            Report it
          </a>
          <Link
            to="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg px-4 text-[13px] font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            Go home
          </Link>
        </div>
      </main>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Shivesh Vishwakarma | AI Engineer | Full Stack Developer | Generative AI" },
      {
        name: "description",
        content:
          "AI Engineer and Full Stack Developer from Mumbai, India. Machine learning, Generative AI, agentic AI and computer vision systems built end to end.",
      },
      { name: "author", content: "Shivesh Vishwakarma" },
      { property: "og:site_name", content: "Shivesh Vishwakarma" },
      { property: "og:type", content: "website" },
      /*
       * A `summary_large_image` card is only valid with an image behind it, so
       * the card type follows the manifest. Links to absolute URLs are resolved
       * by the router at request time; the OG image is served from `public/`.
       */
      { name: "twitter:card", content: assetManifest.social ? "summary_large_image" : "summary" },
      ...(assetManifest.social
        ? [
            { property: "og:image", content: assetManifest.social },
            { property: "og:image:width", content: "1200" },
            { property: "og:image:height", content: "630" },
            { name: "twitter:image", content: assetManifest.social },
          ]
        : []),
      { name: "theme-color", content: "#131311" },
      { name: "color-scheme", content: "dark" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Archivo:wght@500;600;700&family=Inter+Tight:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "icon", href: "/favicon.ico", sizes: "any" },
    ],
  }),

  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
