import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  ArrowUpRight,
  Download,
  ExternalLink,
  FileText,
  FileWarning,
  Printer,
} from "lucide-react";
import { assetManifest } from "virtual:asset-manifest";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Reveal } from "@/components/Reveal";
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  publications,
  skillGroups,
} from "@/data/portfolio";

const title = "Resume | Shivesh Vishwakarma";
const description =
  "Resume and structured curriculum vitae for Shivesh Vishwakarma — AI Engineer, Full Stack Developer, and Computer Science Engineering undergraduate.";

export const Route = createFileRoute("/resume")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { property: "og:url", content: "/resume" },
      { name: "twitter:card", content: assetManifest.social ? "summary_large_image" : "summary" },
      ...(assetManifest.social
        ? [
            { property: "og:image", content: assetManifest.social },
            { name: "twitter:image", content: assetManifest.social },
          ]
        : []),
    ],
    links: [{ rel: "canonical", href: "/resume" }],
  }),
  component: ResumePage,
});

function ResumePage() {
  const resumeHref = assetManifest.resume;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main id="main" className="flex-1">
        {/* ------------------------------------------------------------ header */}
        <header className="relative isolate overflow-hidden border-b border-border">
          <div aria-hidden className="grid-field absolute inset-0 -z-20" />
          <div
            aria-hidden
            className="absolute -top-32 left-1/3 -z-10 size-[28rem] max-w-full -translate-x-1/2 rounded-full bg-signal/[0.05] blur-[120px]"
          />

          <div className="mx-auto w-full max-w-[84rem] px-5 pt-10 pb-12 sm:px-8 sm:pt-14 sm:pb-14">
            <Link
              to="/"
              className="group inline-flex items-center gap-2 font-mono text-[10.5px] tracking-[0.16em] text-faint uppercase transition-colors duration-200 hover:text-signal"
            >
              <ArrowLeft
                aria-hidden
                className="size-3.5 transition-transform duration-200 group-hover:-translate-x-0.5"
              />
              Back to portfolio
            </Link>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="meta-signal">Curriculum Vitae</span>
              <span aria-hidden className="h-3 w-px bg-border-strong" />
              <span className="meta">{profile.availabilityNote}</span>
            </div>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <h1 className="font-display text-[2rem] leading-[1.06] tracking-tight sm:text-5xl">
                  {profile.name}
                </h1>
                <p className="mt-3 max-w-2xl text-[0.95rem] leading-relaxed text-muted-foreground sm:text-base">
                  {profile.professionalTitle} · {profile.location}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {resumeHref ? (
                  <>
                    <a
                      href={resumeHref}
                      download="Shivesh-Vishwakarma-Resume.pdf"
                      className="group inline-flex min-h-11 items-center gap-2 rounded-lg bg-signal px-5 text-[13px] font-semibold text-signal-ink transition-all duration-200 hover:bg-signal/88 active:translate-y-px"
                    >
                      <Download
                        aria-hidden
                        className="size-4 transition-transform duration-200 group-hover:translate-y-0.5"
                      />
                      Download PDF
                    </a>
                    <a
                      href={resumeHref}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border-strong px-4 text-[13px] font-medium text-foreground transition-colors duration-200 hover:border-signal/60 hover:text-signal"
                    >
                      <ExternalLink aria-hidden className="size-4" />
                      Open raw PDF
                    </a>
                  </>
                ) : (
                  <span className="inline-flex min-h-11 cursor-not-allowed items-center gap-2 rounded-lg border border-dashed border-border-strong px-4 text-[13px] text-faint">
                    <FileWarning aria-hidden className="size-4" />
                    Resume PDF not uploaded
                  </span>
                )}

                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-border px-4 text-[13px] font-medium text-muted-foreground transition-colors duration-200 hover:border-border-strong hover:text-foreground"
                >
                  <Printer aria-hidden className="size-4" />
                  Print
                </button>
              </div>
            </div>
          </div>
        </header>

        {/* -------------------------------------------------------------- body */}
        <div className="mx-auto w-full max-w-[84rem] space-y-10 px-5 py-12 sm:px-8 sm:py-14">
          {resumeHref ? (
            <Reveal>
              <section
                aria-label="Resume PDF viewer"
                className="surface-panel overflow-hidden rounded-lg"
              >
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3">
                  <span className="meta-signal inline-flex items-center gap-2">
                    <FileText aria-hidden className="size-3.5" />
                    Shivesh-Vishwakarma-Resume.pdf
                  </span>
                  <a
                    href={resumeHref}
                    download="Shivesh-Vishwakarma-Resume.pdf"
                    className="meta transition-colors hover:text-signal"
                  >
                    Direct download →
                  </a>
                </div>

                <div className="bg-surface-2">
                  <object
                    data={`${resumeHref}#toolbar=1&navpanes=0&view=FitH`}
                    type="application/pdf"
                    aria-label="Shivesh Vishwakarma Resume PDF"
                    className="h-[78vh] min-h-[540px] w-full"
                  >
                    <div className="flex flex-col items-center justify-center gap-4 px-6 py-16 text-center">
                      <p className="max-w-md text-[13.5px] leading-relaxed text-muted-foreground">
                        Inline PDF preview is not supported in this browser. You can open or
                        download the PDF directly, or read the structured version below.
                      </p>
                      <div className="flex flex-wrap justify-center gap-2.5">
                        <a
                          href={resumeHref}
                          download="Shivesh-Vishwakarma-Resume.pdf"
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-signal px-4 text-[12.5px] font-semibold text-signal-ink"
                        >
                          <Download aria-hidden className="size-4" />
                          Download PDF
                        </a>
                        <a
                          href={resumeHref}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-border-strong px-4 text-[12.5px] font-medium text-foreground"
                        >
                          <ExternalLink aria-hidden className="size-4" />
                          Open in new tab
                        </a>
                      </div>
                    </div>
                  </object>
                </div>
              </section>
            </Reveal>
          ) : null}

          {/* ---------------------------------------------- structured summary */}
          <Reveal delay={80}>
            <section
              aria-labelledby="structured-cv-heading"
              className="surface-panel overflow-hidden rounded-lg"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border px-5 py-3 sm:px-6">
                <h2 id="structured-cv-heading" className="meta-signal">
                  Structured CV
                </h2>
                <span className="meta">Synced with verified portfolio records</span>
              </div>

              <div className="divide-y divide-border px-5 py-2 sm:px-6">
                {/* Contact & Summary */}
                <div className="py-6">
                  <p className="text-[14px] leading-relaxed text-muted-foreground">
                    Computer Science Engineering undergraduate specializing in Full Stack
                    Development, Machine Learning, and Generative AI. Hands-on experience building
                    AI-powered applications and RESTful APIs using Python, React.js, Node.js,
                    Express.js, and MySQL, with applied internship exposure in Agentic AI and
                    multi-agent LLM research automation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 font-mono text-[11px] text-muted-foreground">
                    <a
                      href={`mailto:${profile.email}`}
                      className="transition-colors hover:text-signal"
                    >
                      {profile.email}
                    </a>
                    <a
                      href={`tel:${profile.phoneHref}`}
                      className="transition-colors hover:text-signal"
                    >
                      {profile.phone}
                    </a>
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 transition-colors hover:text-signal"
                    >
                      github.com/{profile.githubHandle}
                      <ArrowUpRight aria-hidden className="size-3" />
                    </a>
                    <a
                      href={profile.linkedin}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="inline-flex items-center gap-1 transition-colors hover:text-signal"
                    >
                      LinkedIn
                      <ArrowUpRight aria-hidden className="size-3" />
                    </a>
                  </div>
                </div>

                {/* Experience */}
                <div className="py-6">
                  <h3 className="meta">Internship experience</h3>
                  <ul className="mt-4 space-y-6">
                    {experience.map((item) => (
                      <li key={item.id}>
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <p className="font-display text-[15.5px] text-foreground">
                            {item.role} <span className="text-signal-dim">· {item.org}</span>
                          </p>
                          <span className="meta">{item.period}</span>
                        </div>
                        <ul className="mt-2.5 space-y-1.5 text-[13px] leading-relaxed text-muted-foreground">
                          {item.bullets.map((bullet) => (
                            <li key={bullet} className="flex gap-2.5">
                              <span
                                aria-hidden
                                className="mt-[0.55rem] size-1 shrink-0 bg-signal/70"
                              />
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Projects */}
                <div className="py-6">
                  <h3 className="meta">Key projects</h3>
                  <ul className="mt-4 grid gap-4 md:grid-cols-3">
                    {projects.map((project) => (
                      <li
                        key={project.slug}
                        className="flex flex-col rounded-md border border-border bg-surface-2 p-4"
                      >
                        <p className="meta-signal">{project.category}</p>
                        <h4 className="mt-1.5 font-display text-[14.5px] leading-snug text-foreground">
                          {project.name}
                        </h4>
                        <p className="mt-2 flex-1 text-[12.5px] leading-relaxed text-muted-foreground">
                          {project.summary}
                        </p>
                        <div className="mt-3 flex items-center justify-between gap-2 border-t border-border pt-3">
                          <Link
                            to="/projects/$slug"
                            params={{ slug: project.slug }}
                            className="font-mono text-[10.5px] tracking-[0.12em] text-signal uppercase hover:underline"
                          >
                            Case study →
                          </Link>
                          {project.github ? (
                            <a
                              href={project.github}
                              target="_blank"
                              rel="noreferrer noopener"
                              className="meta transition-colors hover:text-signal"
                            >
                              GitHub
                            </a>
                          ) : null}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Skills */}
                <div className="py-6">
                  <h3 className="meta">Technical skills</h3>
                  <dl className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {skillGroups.map((group) => (
                      <div
                        key={group.id}
                        className="rounded-md border border-border bg-surface-2 p-3.5"
                      >
                        <dt className="meta-signal">{group.label}</dt>
                        <dd className="mt-2 text-[12.5px] leading-relaxed text-muted-foreground">
                          {group.items.join(" · ")}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                {/* Education, Certifications & Publication */}
                <div className="grid gap-6 py-6 md:grid-cols-2">
                  <div>
                    <h3 className="meta">Education</h3>
                    <p className="mt-3 font-display text-[15px] text-foreground">
                      {education.institute}
                    </p>
                    <p className="mt-1 text-[13px] text-muted-foreground">
                      {education.degree} in {education.field} · {education.university}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-signal">
                      CGPA: {education.cgpa} / {education.cgpaOutOf} · {education.graduationLabel}
                    </p>

                    <h3 className="meta mt-6">Soft skills &amp; languages</h3>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted-foreground">
                      {profile.softSkills.join(" · ")}
                    </p>
                    <p className="mt-1.5 font-mono text-[11px] text-faint">
                      Languages: {profile.languages.join(" · ")}
                    </p>
                  </div>

                  <div>
                    <h3 className="meta">Certifications &amp; publication</h3>
                    <ul className="mt-3 space-y-2.5 text-[13px] text-muted-foreground">
                      {certifications.map((cert) => (
                        <li key={cert.id}>
                          <span className="text-foreground">{cert.name}</span> — {cert.issuer} (
                          {cert.year})
                        </li>
                      ))}
                      {publications.map((paper) => (
                        <li key={paper.reference}>
                          <span className="text-foreground">{paper.title}</span> — {paper.journal} (
                          {paper.date})
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </section>
          </Reveal>
        </div>
      </main>

      <Footer />
    </div>
  );
}
