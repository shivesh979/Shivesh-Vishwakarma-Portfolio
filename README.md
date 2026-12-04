# Shivesh Vishwakarma — Portfolio

Personal portfolio for an AI engineer and full stack developer, built as a static,
server-rendered site. The design language is a dark "engineering instrument"
panel: hairline rules, a monospace metadata layer, a signal-lime accent, and a
fixed index down the side of every section.

## Stack

- TanStack Start (SSR) + TanStack Router
- React 19 + TypeScript
- Tailwind CSS v4
- Vite

## Requirements

- Node.js 20+
- npm 10+

## Development

```sh
npm install
npm run dev
```

## Validation

```sh
npm run format      # Prettier
npx tsc --noEmit    # types
npx eslint .        # lint
npm run build       # production build
npm run preview     # serve the build
```

## Layout

```
src/
  data/portfolio.ts   all content: profile, skills, experience, projects,
                      AI systems, research, education, certifications, repos
  lib/assistant.ts    deterministic intent matcher for the site assistant
  lib/scroll.ts       header-aware, reduced-motion-aware section scrolling
  components/         one component per section
  routes/             index, projects/$slug, root shell
public/
  images/             profile photo (optional)
  resume/             resume PDF (optional)
  certifications/     certificate images (optional)
  research/           publication PDFs (optional)
```

## Optional assets

The site ships without binary assets and states so honestly rather than
placeholder-ing them. Drop files at these exact paths and the UI switches to the
real thing on the next build — no code change needed:

| Purpose       | Path                                           |
| ------------- | ---------------------------------------------- |
| Profile photo | `public/images/profile.jpg`                    |
| Link preview  | `public/images/og.png` (1200×630)              |
| Resume        | `public/resume/Shivesh-Vishwakarma-Resume.pdf` |
| Certificates  | `public/certifications/<issuer>.png`           |
| Publication   | `public/research/<paper>.pdf`                  |

`vite.config.ts` builds an asset manifest from these directories. Optional
certificate images may be named `<issuer>.png` or `certificates.<issuer>.png`.
While `og.png` is missing the site emits a `summary` card rather than a
`summary_large_image` it cannot satisfy.

## The assistant

`src/lib/assistant.ts` is a keyword and entity matcher over `data/portfolio.ts`.
It is not a language model: it makes no network request, needs no API key, and
can only restate fields that already exist in the data file. A question naming a
specific project, internship or paper is answered from that record; anything
else falls back to the nearest section and says what it can answer.

## Content rules

Every fact on the site comes from `src/data/portfolio.ts`, which is hand-verified.
Achievement counters are derived from the records rather than typed, so they
cannot drift. Do not add claims, metrics, employers or publications to that file
without a source.
