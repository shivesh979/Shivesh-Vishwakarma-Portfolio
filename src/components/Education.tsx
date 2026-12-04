import { Building2, CalendarClock, GraduationCap, Landmark } from "lucide-react";
import { coreSubjects, education, profile } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

const facts = [
  { icon: GraduationCap, label: "Degree", value: `${education.degree}, ${education.field}` },
  { icon: Landmark, label: "University", value: education.university },
  { icon: CalendarClock, label: "Graduation", value: education.graduationLabel },
  { icon: Building2, label: "Campus", value: education.location },
] as const;

export function Education() {
  return (
    <Section
      id="education"
      index="08"
      eyebrow="Education"
      title="Computer Science Engineering, University of Mumbai."
      description="The degree is the base layer; the AI and full-stack work is what I build on top of it."
    >
      <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ------------------------------------------------------ degree card */}
        <Reveal className="lg:col-span-7">
          <article className="surface-panel bracket h-full overflow-hidden rounded-lg">
            <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-4 border-b border-border px-5 py-5 sm:px-6">
              <div className="min-w-0">
                <p className="meta-signal">Primary degree</p>
                <h3 className="mt-2.5 font-display text-lg leading-snug tracking-tight sm:text-xl">
                  {education.institute}
                </h3>
                <p className="mt-1.5 text-[13px] text-signal-dim">
                  {education.degree} · {education.field}
                </p>
              </div>

              {/* CGPA readout — a real recorded figure, so a meter is honest here */}
              <div className="shrink-0 text-right">
                <p className="meta">Cumulative CGPA</p>
                <p className="mt-1.5 font-display text-3xl leading-none font-semibold tracking-tight tabular-nums">
                  {education.cgpa}
                  <span className="text-base text-faint">/{education.cgpaOutOf}</span>
                </p>
                <div
                  className="meter mt-3 w-28"
                  style={
                    {
                      "--meter": `${(education.cgpa / education.cgpaOutOf) * 100}%`,
                    } as React.CSSProperties
                  }
                >
                  <span className="hide-target">
                    {education.cgpa} out of {education.cgpaOutOf}
                  </span>
                </div>
              </div>
            </div>

            <dl className="grid gap-px bg-border sm:grid-cols-2">
              {facts.map((fact) => (
                <div key={fact.label} className="flex items-start gap-3 bg-surface px-5 py-4">
                  <fact.icon aria-hidden className="mt-0.5 size-4 shrink-0 text-signal" />
                  <div className="min-w-0">
                    <dt className="meta">{fact.label}</dt>
                    <dd className="mt-1 text-[13px] leading-snug text-foreground">{fact.value}</dd>
                  </div>
                </div>
              ))}
            </dl>

            {/* academic timeline */}
            <div className="border-t border-border px-5 py-5 sm:px-6">
              <h4 className="meta">Academic timeline</h4>
              <ol className="relative mt-4 pl-6">
                <span
                  aria-hidden
                  className="absolute inset-y-1 left-[0.3rem] w-px bg-border-strong"
                />
                <li className="relative pb-5 last:pb-0">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-1 size-2.5 rounded-full border-2 border-signal bg-background"
                  />
                  <p className="font-mono text-[11px] text-signal-dim">2023</p>
                  <p className="mt-1 text-[13px] text-foreground">
                    Enrolled — B.E. Computer Science Engineering
                  </p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                    Core coursework across algorithms, object-oriented programming, database
                    management systems, operating systems and computer networks.
                  </p>
                </li>
                <li className="relative">
                  <span
                    aria-hidden
                    className="absolute -left-6 top-1 size-2.5 rounded-full border-2 border-border-strong bg-background"
                  />
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {education.graduation}
                  </p>
                  <p className="mt-1 text-[13px] text-foreground">Expected graduation</p>
                  <p className="mt-1 text-[12.5px] leading-relaxed text-muted-foreground">
                    {profile.availabilityNote}
                  </p>
                </li>
              </ol>
            </div>
          </article>
        </Reveal>

        {/* ------------------------------------------------------ core subjects */}
        <Reveal delay={90} className="lg:col-span-5">
          <div className="surface-panel h-full overflow-hidden rounded-lg">
            <div className="flex items-center justify-between gap-3 border-b border-border px-5 py-3">
              <span className="meta-signal">Core CS foundation</span>
              <span className="meta">syllabus.json</span>
            </div>

            <ul className="divide-y divide-border">
              {coreSubjects.map((subject, index) => (
                <li
                  key={subject}
                  className="group flex items-center gap-3 px-5 py-3.5 transition-colors duration-200 hover:bg-surface-2"
                >
                  <span aria-hidden className="meta-signal w-5 shrink-0">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1 text-[13.5px] text-foreground">{subject}</span>
                  <span
                    aria-hidden
                    className="size-1 shrink-0 rounded-full bg-signal/0 transition-colors duration-200 group-hover:bg-signal"
                  />
                </li>
              ))}
            </ul>

            <p className="border-t border-border px-5 py-3 font-mono text-[10px] leading-relaxed text-faint">
              These fundamentals are what the frameworks sit on. The AI work is applied on top of
              them, not instead of them.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
