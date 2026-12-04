/**
 * Last-resort HTML for a catastrophic SSR failure.
 *
 * Rendered by `src/server.ts` when h3 has already turned the real error into a
 * generic 500 Response, so it has to be self-contained: inline styles, no
 * assets, no fonts. Colours are lifted from `src/styles.css` so the failure
 * state still reads as the same site.
 */
export function renderErrorPage(): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>This page didn't load</title>
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <meta name="robots" content="noindex" />
    <style>
      *, *::before, *::after { box-sizing: border-box; }
      body {
        margin: 0;
        min-height: 100dvh;
        display: grid;
        place-items: center;
        padding: 1.5rem;
        background-color: #131311;
        background-image:
          linear-gradient(to right, rgba(255,255,255,.032) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(255,255,255,.032) 1px, transparent 1px);
        background-size: 56px 56px;
        color: #f5f4f0;
        font: 15px/1.6 "Inter Tight", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif;
        -webkit-font-smoothing: antialiased;
      }
      .card {
        width: 100%;
        max-width: 30rem;
        padding: 2rem;
        border: 1px solid rgba(255,255,255,.1);
        background-color: #1b1b18;
      }
      .eyebrow {
        margin: 0 0 1rem;
        font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
        font-size: 10px;
        letter-spacing: .2em;
        text-transform: uppercase;
        color: #a3e635;
      }
      h1 { margin: 0 0 .75rem; font-size: 1.5rem; line-height: 1.15; letter-spacing: -.02em; }
      p { margin: 0 0 1.5rem; color: #a8a69e; }
      .actions { display: flex; gap: .5rem; justify-content: center; flex-wrap: wrap; }
      a, button {
        display: inline-flex;
        align-items: center;
        min-height: 2.75rem;
        padding: 0 1.25rem;
        border-radius: .5rem;
        font: inherit;
        font-size: 13px;
        cursor: pointer;
        text-decoration: none;
        border: 1px solid transparent;
      }
      .primary { background-color: #a3e635; color: #14200a; font-weight: 600; }
      .secondary { background-color: transparent; color: #f5f4f0; border-color: rgba(255,255,255,.18); }
      a:focus-visible, button:focus-visible { outline: 2px solid #a3e635; outline-offset: 3px; }
    </style>
  </head>
  <body>
    <div class="card">
      <p class="eyebrow">500 &middot; render failure</p>
      <h1>This page didn't load</h1>
      <p>Something failed while rendering this site. The error has been logged. Reloading usually clears it.</p>
      <div class="actions">
        <button class="primary" onclick="location.reload()">Try again</button>
        <a class="secondary" href="/">Go home</a>
      </div>
    </div>
  </body>
</html>`;
}
