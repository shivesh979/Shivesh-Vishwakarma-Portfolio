import { useEffect, useState } from "react";

/**
 * Tracks which section is currently in view so the navigation can mark it
 * active. Uses a rAF-throttled scroll read rather than an IntersectionObserver
 * per section: one listener, deterministic ordering, and the bottom-of-page
 * case (where nothing is intersecting) resolves to the final section.
 */
export function useActiveSection(ids: readonly string[], offset = 140): string {
  const [active, setActive] = useState<string>(ids[0] ?? "");

  useEffect(() => {
    if (ids.length === 0) return;

    let frame = 0;

    const measure = () => {
      frame = 0;
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight;
      const atBottom = scrollY + window.innerHeight >= docHeight - 8;

      if (atBottom) {
        setActive(ids[ids.length - 1] ?? "");
        return;
      }

      let current = ids[0] ?? "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.getBoundingClientRect().top + scrollY - offset <= scrollY) {
          current = id;
        }
      }
      setActive(current);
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
  }, [ids, offset]);

  return active;
}
