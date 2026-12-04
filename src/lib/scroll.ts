const HEADER_OFFSET = 76;

/**
 * Re-aligns the viewport once the scroll has come to rest.
 *
 * Web fonts and other late layout shift move the target *after* it has been
 * measured, which parks a section short of the header. Correcting is deferred
 * until the scroll stops moving, so this never interrupts a smooth glide.
 */
function settleScroll(el: HTMLElement) {
  let last = window.scrollY;
  let polls = 0;

  const tick = () => {
    const now = window.scrollY;
    const gliding = Math.abs(now - last) > 1;
    last = now;

    // Still gliding — come back once the position stops changing.
    if (gliding && polls < 24) {
      polls += 1;
      window.setTimeout(tick, 120);
      return;
    }

    const drift = el.getBoundingClientRect().top - HEADER_OFFSET;
    if (Math.abs(drift) > 1) window.scrollBy({ top: drift, behavior: "auto" });
  };

  window.setTimeout(tick, 220);
}

/**
 * Scrolls to a section by id with the sticky header accounted for.
 *
 * Accepts a bare id or a `#hash`, so every caller can pass its href through
 * unchanged. Native `scrollIntoView` + CSS `scroll-padding-top` is avoided here
 * because the offset needs to be exact for the scroll-progress maths in the
 * navigation, and because the behaviour has to switch to instant for
 * reduced-motion users.
 */
export function scrollToId(idOrHash: string) {
  const el = document.getElementById(sectionIdFromHref(idOrHash));
  if (!el) return;

  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);

  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  settleScroll(el);

  // Move focus without a second scroll jump — required for keyboard users so
  // the next Tab continues from the section they just navigated to.
  if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}

export function sectionIdFromHref(href: string) {
  return href.startsWith("#") ? href.slice(1) : href;
}
