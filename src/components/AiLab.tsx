import { Check, ChevronDown } from "lucide-react";
import { useState } from "react";
import { Link } from "@tanstack/react-router";
import { aiSystems, architectureLayers, projects } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * Interactive request-path diagram.
 *
 * Layers are ordered exactly as a request travels through the Cortex AI
 * workspace: client → gateway → agent layer → model → data/tools.
 * Rendered as a vertical flow so it stays readable down to 320px.
 */
function ArchitectureFlow() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="surface-panel overflow-hidden rounded-lg">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-4 py-3 sm:px-5">
        <span className="meta-signal">Request path</span>
        <span className="meta">Reference architecture · Cortex AI</span>
      </div>

      <ol className="px-4 py-5 sm:px-5">
        {architectureLayers.map((layer, index) => {
          const open = openIndex === index;
          const isLast = index === architectureLayers.length - 1;
          const panelId = `arch-layer-${index}`;

          return (
            <li key={layer.layer} className="relative pl-8">
              {/* node marker */}
              <span
                aria-hidden
                className={`absolute top-[1.35rem] left-0 grid size-6 place-items-center rounded border text-[9px] transition-colors duration-300 ${
                  open
                    ? "border-signal bg-signal text-signal-ink"
                    : "border-border-strong bg-surface-2 text-faint"
                }`}
              >
                {layer.index}
              </span>

              {/* connector */}
              {!isLast ? (
                <span
                  aria-hidden
                  className={`absolute top-11 left-[0.7rem] h-[calc(100%-2.25rem)] w-px ${open ? "flow-line" : "bg-border-strong"}`}
                />
              ) : null}

              <h3 className="text-[0.85rem]">
                <button
                  type="button"
                  onClick={() => setOpenIndex(open ? null : index)}
                  aria-expanded={open}
                  aria-controls={panelId}
                  className="group flex w-full items-center gap-3 py-3 text-left"
                >
                  <span className="min-w-0 flex-1">
                    <span className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                      <span
                        className={`font-display text-[15px] tracking-tight transition-colors duration-200 ${
                          open ? "text-signal" : "text-foreground"
                        }`}
                      >
                        {layer.layer}
                      </span>
                      <span className="meta">{layer.role}</span>
                    </span>
                  </span>
                  <ChevronDown
                    aria-hidden
                    className={`size-4 shrink-0 text-faint transition-transform duration-300 ${
                      open ? "rotate-180 text-signal" : "group-hover:text-muted-foreground"
                    }`}
                  />
                </button>
              </h3>

              <div id={panelId} hidden={!open} className="pb-5">
                <p className="text-[13px] leading-relaxed text-muted-foreground">{layer.detail}</p>
                <ul className="mt-3 flex flex-wrap gap-1.5">
                  {layer.tech.map((tech) => (
                    <li key={tech} className="chip">
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ol>

      <p className="border-t border-border px-4 py-3 font-mono text-[10px] leading-relaxed text-faint sm:px-5">
        Verified against the public repository README for cortex-ai. Other projects use a smaller
        subset of this path.
      </p>
    </div>
  );
}

export function AiLab() {
  return (
    <Section
      id="ai-lab"
      index="05"
      eyebrow="AI Lab"
      title="I don't just call AI APIs. I build the system around them."
      description="Model calls are one layer. The engineering is in the layers that decide when to call a model, what to give it, how to ground the answer, and how to serve the result."
    >
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal className="lg:col-span-5">
          <ArchitectureFlow />
        </Reveal>

        <div className="lg:col-span-7">
          <Reveal delay={90}>
            <h3 className="meta">Systems built in this area</h3>
          </Reveal>

          <ul className="mt-4 space-y-3">
            {aiSystems.map((system, index) => {
              const linked = system.projectSlug
                ? projects.find((project) => project.slug === system.projectSlug)
                : null;

              return (
                <Reveal as="li" key={system.id} delay={index * 80}>
                  <article className="surface-panel lift rounded-lg p-4 sm:p-5">
                    <div className="flex items-start gap-3.5">
                      <span className="meta-signal pt-1">{system.index}</span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                          <h4 className="font-display text-[15px] tracking-tight">
                            {system.title}
                          </h4>
                          <span className="meta text-signal/80">{system.discipline}</span>
                        </div>
                        <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                          {system.summary}
                        </p>

                        <ul className="mt-3.5 flex flex-wrap gap-1.5">
                          {system.signals.map((signal) => (
                            <li
                              key={signal}
                              className="inline-flex items-center gap-1.5 rounded border border-border bg-surface-2 px-2 py-1 font-mono text-[10px] text-muted-foreground"
                            >
                              <Check aria-hidden className="size-2.5 text-signal" />
                              {signal}
                            </li>
                          ))}
                        </ul>

                        <div className="mt-3.5 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-border pt-3.5">
                          <span className="meta">
                            {system.stack.slice(0, 5).join(" · ")}
                            {system.stack.length > 5 ? ` +${system.stack.length - 5}` : ""}
                          </span>
                          {linked ? (
                            <Link
                              to="/projects/$slug"
                              params={{ slug: linked.slug }}
                              className="ml-auto inline-flex min-h-6 shrink-0 items-center font-mono text-[10px] tracking-[0.14em] text-signal uppercase transition-opacity hover:opacity-75"
                            >
                              Case study →
                            </Link>
                          ) : (
                            <span className="meta ml-auto shrink-0">Detailed in Research</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </ul>

          <Reveal delay={120}>
            <p className="mt-6 rounded-lg border border-dashed border-border px-4 py-3.5 font-mono text-[10.5px] leading-relaxed text-faint">
              Scoped honestly: every technology listed here is used somewhere in my work, but no
              single project uses all of them. The diagram above reflects the largest system; the
              others sit on narrower slices of the same path.
            </p>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
