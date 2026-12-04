import { useCallback, useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "./use-prefers-reduced-motion";

/**
 * Counts from 0 to `target` once the element scrolls into view.
 *
 * Intended for figures that are backed by real records in
 * `src/data/portfolio.ts` — never for invented percentages or vanity metrics.
 * Honours `prefers-reduced-motion` by rendering the final value immediately.
 *
 * Returns a callback ref rather than a `RefObject` so it can be attached to
 * any element type without a cast at each call site.
 */
export function useCountUp(target: number, decimals = 0, duration = 1100) {
  const node = useRef<HTMLElement | null>(null);
  const reduced = usePrefersReducedMotion();
  const [value, setValue] = useState(reduced ? target : 0);
  const done = useRef(false);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return;
    }
    const element = node.current;
    if (!element) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting) || done.current) return;
        done.current = true;
        observer.disconnect();

        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min(1, (now - start) / duration);
          // easeOutExpo — fast commit, gentle settle
          const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
          setValue(Number((target * eased).toFixed(decimals)));
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, [target, decimals, duration, reduced]);

  const ref = useCallback((element: HTMLElement | null) => {
    node.current = element;
  }, []);

  return { ref, value };
}
