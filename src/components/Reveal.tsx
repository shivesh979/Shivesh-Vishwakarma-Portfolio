import { useEffect, useRef, useState, type ReactNode } from "react";

type RevealTag = "div" | "li" | "section" | "article" | "span" | "header" | "figure";

/**
 * Fade + translate reveal driven by IntersectionObserver.
 *
 * Reveals are one-shot (the observer disconnects on first intersection) and the
 * effect is skipped entirely for users who prefer reduced motion, so those
 * visitors get fully rendered content with no movement.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
  far = false,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: RevealTag;
  far?: boolean;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          setVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.06 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const Component = Tag as "div";

  return (
    <Component
      ref={ref as never}
      data-visible={visible ? "true" : "false"}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`${far ? "reveal-far" : "reveal"} ${className}`}
    >
      {children}
    </Component>
  );
}
