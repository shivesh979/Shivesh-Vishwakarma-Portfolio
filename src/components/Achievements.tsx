import { ArrowUpRight } from "lucide-react";
import { achievements, type Achievement } from "@/data/portfolio";
import { useCountUp } from "@/hooks/use-count-up";
import { scrollToId } from "@/lib/scroll";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * Counts up to the value carried by the record.
 *
 * Every figure is computed in `src/data/portfolio.ts` from the internships,
 * projects, certifications, publications and repositories already on this
 * page, so the animation can only ever land on a verified number.
 */
function Figure({ item }: { item: Achievement }) {
  const target = Number.parseFloat(item.value);
  const decimals = item.value.includes(".") ? (item.value.split(".")[1]?.length ?? 0) : 0;
  const { ref, value } = useCountUp(Number.isNaN(target) ? 0 : target, decimals);

  const display = Number.isNaN(target) ? item.value : value.toFixed(decimals);

  return (
    <div className="bg-surface px-4 py-5 transition-colors duration-300 hover:bg-surface-2 sm:px-5">
      <dt className="meta leading-tight">{item.label}</dt>
      <dd>
        <span
          ref={ref}
          className="mt-2 block font-display text-[2rem] leading-none font-semibold tracking-tight tabular-nums"
        >
          {display}
        </span>
        <span className="mt-2.5 block text-[12px] leading-relaxed text-muted-foreground">
          {item.detail}
        </span>
      </dd>
    </div>
  );
}

export function Achievements() {
  return (
    <Section
      id="achievements"
      index="10"
      eyebrow="Achievements"
      title="A short, checkable record."
      description="No vanity metrics. Every number below is counted directly from the internships, projects, credentials, publication and repositories documented on this site — so nothing here can drift from the underlying evidence."
    >
      <Reveal>
        <dl className="grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((item) => (
            <Figure key={item.label} item={item} />
          ))}
        </dl>
      </Reveal>

      <Reveal delay={90}>
        <p className="mt-6 rounded-lg border border-dashed border-border px-4 py-3.5 font-mono text-[10.5px] leading-relaxed text-faint">
          Deliberately short. Awards, speaking slots and press mentions are omitted because none are
          documented — an unverified badge helps nobody, least of all a recruiter reading quickly.
        </p>
      </Reveal>

      <Reveal delay={140}>
        <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3">
          {achievements
            .filter((item) => item.href?.startsWith("#"))
            .map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => scrollToId(item.href?.replace("#", "") ?? "")}
                className="group inline-flex min-h-6 items-center gap-1.5 font-mono text-[10.5px] tracking-[0.14em] text-faint uppercase transition-colors duration-200 hover:text-signal"
              >
                {item.label}
                <ArrowUpRight
                  aria-hidden
                  className="size-3 transition-transform duration-200 group-hover:translate-x-0.5"
                />
              </button>
            ))}
        </div>
      </Reveal>
    </Section>
  );
}
