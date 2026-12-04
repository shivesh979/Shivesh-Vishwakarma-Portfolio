import { ArrowUpRight } from "lucide-react";
import { coreSubjects, education, experience, profile, projects } from "@/data/portfolio";
import { useCountUp } from "@/hooks/use-count-up";
import { scrollToId } from "@/lib/scroll";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/** The `|--` tree treatment. Rendered as a real list so it stays accessible. */
const focusTree = [
  { label: "Engineering", detail: "B.E. Computer Science Engineering, University of Mumbai" },
  { label: "Full Stack", detail: "React · Node.js · Express · MySQL · MongoDB" },
  { label: "AI / ML", detail: "Scikit-learn · Pandas · NumPy" },
  { label: "Generative AI", detail: "LLM integration, RAG, model routing" },
  { label: "Agentic AI", detail: "Multi-agent systems, tool use, research automation" },
  { label: "Problem Solving", detail: "DSA · OOP · DBMS · OS · Computer Networks" },
] as const;

/** Counted figures. Every number is derived from a record elsewhere on the page. */
const figures = [
  { label: "Internships", target: experience.length, hint: "AI & Agentic AI" },
  { label: "Systems shipped", target: projects.length, hint: "ML · GenAI · CV" },
  { label: "CGPA", target: education.cgpa, decimals: 2, hint: education.university },
  { label: "Graduation", target: 2027, hint: profile.availabilityNote.replace("· ", "") },
] as const;

function Figure({
  label,
  target,
  decimals = 0,
  hint,
}: {
  label: string;
  target: number;
  decimals?: number;
  hint: string;
}) {
  const { ref, value } = useCountUp(target, decimals);

  return (
    <div className="bg-surface px-4 py-4 transition-colors duration-300 hover:bg-surface-2 sm:px-5">
      <p className="meta">{label}</p>
      <p
        ref={ref}
        className="mt-1.5 font-display text-[1.75rem] leading-none font-semibold tracking-tight tabular-nums"
      >
        {value.toFixed(decimals)}
      </p>
      <p className="mt-2 text-[11.5px] leading-relaxed text-faint">{hint}</p>
    </div>
  );
}

export function About() {
  return (
    <Section
      id="about"
      index="01"
      eyebrow="About"
      title="Engineering the system around the model."
      description={`I am a Computer Science Engineering undergraduate in ${profile.location}, working across full stack development, machine learning, Generative AI and Agentic AI.`}
    >
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-8">
        {/* --------------------------------------------------------- prose */}
        <div className="lg:col-span-7">
          <Reveal>
            <div className="space-y-5 text-[0.95rem] leading-relaxed text-muted-foreground">
              <p>
                I build practical AI-powered applications — REST APIs, intelligent systems and
                modern web interfaces — rather than isolated model demos. The work I care about sits
                in the seams between disciplines: a Scikit-learn model is only useful once an API
                can serve it and a dashboard can explain it.
              </p>
              <p>
                My internships pushed that further into Agentic AI. At{" "}
                <span className="text-foreground">Infosys Springboard</span> I implemented
                multi-agent research workflows on the DeepScout open deep-research framework and
                documented how coordinated LLM agents automate multi-step research. At{" "}
                <span className="text-foreground">YBI Foundation</span> I applied Python and core
                AI/ML fundamentals and prototyped Generative AI application components.
              </p>
              <p>
                Most of what I know came from building. A churn prediction platform with an Express
                API and MySQL, a microservices AI workspace with RAG and vector search, and a
                face-recognition attendance system. Alongside the frameworks, I keep the
                fundamentals sharp — data structures and algorithms, OOP, DBMS, operating systems
                and computer networks.
              </p>
            </div>
          </Reveal>

          <Reveal delay={90}>
            <div className="mt-8">
              <h3 className="meta">Core CS foundation</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {coreSubjects.map((subject) => (
                  <li key={subject} className="chip">
                    {subject}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>

        {/* ---------------------------------------------------------- tree */}
        <div className="lg:col-span-5">
          <Reveal delay={120}>
            <div className="surface-panel overflow-hidden rounded-lg">
              <div className="flex items-center justify-between gap-3 border-b border-border px-4 py-2.5">
                <span className="meta-signal">Focus</span>
                <span className="meta">profile.json</span>
              </div>
              <ul className="p-4 font-mono text-[12px] leading-relaxed">
                {focusTree.map((item) => (
                  <li key={item.label} className="group flex gap-2.5 py-1.5">
                    <span aria-hidden className="shrink-0 text-faint">
                      {treeStem(item.label)}
                    </span>
                    <span className="min-w-0">
                      <span className="text-signal transition-colors duration-200 group-hover:text-signal/80">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block font-sans text-[12px] leading-snug text-faint">
                        {item.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>

      {/* ------------------------------------------------------------ figures */}
      <Reveal delay={80}>
        <dl className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {figures.map((figure) => (
            <Figure
              key={figure.label}
              label={figure.label}
              target={figure.target}
              decimals={"decimals" in figure ? figure.decimals : 0}
              hint={figure.hint}
            />
          ))}
        </dl>
      </Reveal>

      <Reveal delay={120}>
        <a
          href="#assistant"
          onClick={(event) => {
            event.preventDefault();
            scrollToId("assistant");
            window.history.replaceState(null, "", "#assistant");
          }}
          className="group mt-6 inline-flex min-h-6 items-center gap-2 text-[13px] font-medium text-muted-foreground transition-colors hover:text-signal"
        >
          <span className="border-b border-dashed border-border-strong pb-0.5 transition-colors group-hover:border-signal/60">
            Not sure where to start?
          </span>
          <span className="text-signal">Ask the portfolio assistant</span>
          <ArrowUpRight
            aria-hidden
            className="size-4 transition-transform group-hover:translate-x-0.5"
          />
        </a>
      </Reveal>
    </Section>
  );
}

/** ASCII tree stem — the root node uses a bare `|`, children use `|--`. */
function treeStem(label: string) {
  return label === "Engineering" ? "|" : "|--";
}
