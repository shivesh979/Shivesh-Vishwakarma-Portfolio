import { useState } from "react";
import { skillGroups } from "@/data/portfolio";
import { usePrefersReducedMotion } from "@/hooks/use-prefers-reduced-motion";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * Interactive skill matrix.
 *
 * Implemented as a real tablist so arrow-key navigation, Home/End and roving
 * tabindex all work. No proficiency percentages are shown — none are verifiable.
 */
export function Skills() {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduced = usePrefersReducedMotion();
  const active = skillGroups[activeIndex] ?? skillGroups[0];

  const onKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    const last = skillGroups.length - 1;
    let next: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown")
      next = activeIndex >= last ? 0 : activeIndex + 1;
    else if (event.key === "ArrowLeft" || event.key === "ArrowUp")
      next = activeIndex <= 0 ? last : activeIndex - 1;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = last;

    if (next === null) return;
    event.preventDefault();
    setActiveIndex(next);
    document.getElementById(`skill-tab-${next}`)?.focus();
  };

  return (
    <Section
      id="skills"
      index="02"
      eyebrow="Skills"
      title="A toolkit organised by layer, not by confidence."
      description="Select a category to inspect what I actually work with. These are the technologies in my projects and coursework — not self-assigned proficiency scores."
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ------------------------------------------------------- category list */}
        <Reveal className="lg:col-span-5">
          <div
            role="tablist"
            aria-label="Skill categories"
            aria-orientation="vertical"
            onKeyDown={onKeyDown}
            className="surface-panel overflow-hidden rounded-lg"
          >
            {skillGroups.map((group, index) => {
              const selected = index === activeIndex;
              return (
                <button
                  key={group.id}
                  id={`skill-tab-${index}`}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  aria-controls="skill-panel"
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setActiveIndex(index)}
                  className={`group relative flex w-full items-center gap-3 border-b border-border px-4 py-3.5 text-left transition-colors duration-200 last:border-b-0 ${
                    selected ? "bg-surface-2" : "hover:bg-surface-2/60"
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute inset-y-0 left-0 w-0.5 transition-colors duration-300 ${
                      selected ? "bg-signal" : "bg-transparent"
                    }`}
                  />
                  <span className={`meta w-6 ${selected ? "text-signal" : ""}`}>{group.index}</span>
                  <span
                    className={`font-display text-[15px] tracking-tight transition-colors duration-200 ${
                      selected
                        ? "text-foreground"
                        : "text-muted-foreground group-hover:text-foreground"
                    }`}
                  >
                    {group.label}
                  </span>
                  <span className="meta ml-auto">{group.items.length}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* ------------------------------------------------------------ panel */}
        <Reveal delay={90} className="lg:col-span-7">
          <div
            id="skill-panel"
            role="tabpanel"
            aria-labelledby={`skill-tab-${activeIndex}`}
            tabIndex={0}
            className="surface-panel relative h-full overflow-hidden rounded-lg p-5 sm:p-6"
          >
            <div
              aria-hidden
              className="grid-fine pointer-events-none absolute inset-0 opacity-60"
            />

            <div className="relative">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="font-display text-lg tracking-tight">{active?.label}</h3>
                <span className="meta-signal">{active?.index}</span>
              </div>
              <p className="mt-2 max-w-md text-[13px] leading-relaxed text-muted-foreground">
                {active?.blurb}
              </p>

              <ul className="mt-6 flex flex-wrap gap-2">
                {active?.items.map((item, index) => (
                  <li
                    key={item}
                    className="inline-flex items-center gap-2 rounded-md border border-border-strong bg-surface-2 px-3 py-1.5 font-mono text-[12px] text-foreground transition-all duration-200 hover:border-signal/60 hover:text-signal"
                    style={
                      reduced
                        ? undefined
                        : {
                            animation: "sv-rise 0.45s cubic-bezier(0.22,1,0.36,1) both",
                            animationDelay: `${index * 45}ms`,
                          }
                    }
                  >
                    <span aria-hidden className="size-1 rounded-full bg-signal/70" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex flex-wrap gap-1.5 border-t border-border pt-5">
                {skillGroups.map((group, index) => (
                  <button
                    key={group.id}
                    type="button"
                    onClick={() => setActiveIndex(index)}
                    aria-pressed={index === activeIndex}
                    className={`min-h-6 rounded px-2 py-1 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors duration-200 ${
                      index === activeIndex
                        ? "bg-signal/12 text-signal"
                        : "text-faint hover:text-muted-foreground"
                    }`}
                  >
                    {group.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
