import { ArrowUpRight, FileText, Quote } from "lucide-react";
import { assetManifest } from "virtual:asset-manifest";
import { explorations, publications } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * Research & Technical Exploration.
 *
 * The publication block is only rendered when a record exists in the data file,
 * and the PDF link only when the file is actually in /public/research. Nothing
 * here is described as peer-reviewed beyond what the record itself states.
 */
function Publication() {
  const paper = publications[0];
  if (!paper) return null;

  const pdf = assetManifest.paper;
  const best = paper.benchmark.find((row) => row.proposed);
  const baseline = paper.benchmark.filter((row) => !row.proposed);

  return (
    <Reveal>
      <article className="surface-panel bracket-alt overflow-hidden rounded-lg">
        <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 border-b border-border px-5 py-4 sm:px-6">
          <div className="min-w-0">
            <p className="meta-signal flex items-center gap-2">
              <FileText aria-hidden className="size-3" />
              {paper.authorRole} · {paper.journal}
            </p>
            <h3 className="mt-2.5 max-w-2xl font-display text-lg leading-snug tracking-tight sm:text-xl">
              {paper.title}
            </h3>
          </div>
          <dl className="flex shrink-0 gap-5 text-right">
            <div>
              <dt className="meta">Volume</dt>
              <dd className="mt-1 font-mono text-[11px]">{paper.volume}</dd>
            </div>
            <div>
              <dt className="meta">Issue</dt>
              <dd className="mt-1 font-mono text-[11px]">{paper.issue}</dd>
            </div>
            <div>
              <dt className="meta">Date</dt>
              <dd className="mt-1 font-mono text-[11px]">{paper.date}</dd>
            </div>
          </dl>
        </header>

        <div className="px-5 py-5 sm:px-6">
          <p className="max-w-3xl text-[13.5px] leading-relaxed text-muted-foreground">
            {paper.abstract}
          </p>

          <div className="mt-6 grid gap-x-8 gap-y-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,20rem)]">
            {/* contributions */}
            <div>
              <h4 className="meta">What the paper covers</h4>
              <ul className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                {paper.contributions.map((item) => (
                  <li key={item.index} className="flex gap-3">
                    <span aria-hidden className="meta-signal shrink-0 pt-0.5">
                      {item.index}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-[13px] font-medium text-foreground">
                        {item.title}
                      </span>
                      <span className="mt-1 block text-[12.5px] leading-relaxed text-muted-foreground">
                        {item.detail}
                      </span>
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* benchmark */}
            <div>
              <h4 className="meta">Reported benchmark</h4>
              <table className="mt-3 w-full border-collapse text-left">
                <caption className="hide-target">
                  Classifier accuracy and ROC AUC reported in the publication
                </caption>
                <thead>
                  <tr>
                    <th scope="col" className="meta border-b border-border pb-2 font-normal">
                      Model
                    </th>
                    <th
                      scope="col"
                      className="meta border-b border-border pb-2 text-right font-normal"
                    >
                      Acc.
                    </th>
                    <th
                      scope="col"
                      className="meta border-b border-border pb-2 text-right font-normal"
                    >
                      ROC AUC
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paper.benchmark.map((row) => (
                    <tr key={row.model} className="border-b border-border/60 last:border-b-0">
                      <th
                        scope="row"
                        className={`py-2 pr-3 text-[12.5px] font-normal ${
                          row.proposed ? "text-signal" : "text-muted-foreground"
                        }`}
                      >
                        {row.model}
                      </th>
                      <td className="py-2 text-right font-mono text-[12px] text-foreground">
                        {row.accuracy}
                      </td>
                      <td className="py-2 text-right font-mono text-[12px] text-foreground">
                        {row.rocAuc}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {best && baseline.length > 0 ? (
                <p className="mt-3 font-mono text-[10px] leading-relaxed text-faint">
                  {best.model} is the paper&rsquo;s proposed model; the remaining {baseline.length}{" "}
                  rows are the comparison baselines.
                </p>
              ) : null}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-3 border-t border-border pt-5">
            <p className="text-[12.5px] text-muted-foreground">
              <span className="text-foreground">{paper.authors.join(", ")}</span> · {paper.issn}
            </p>
            {pdf ? (
              <a
                href={pdf}
                target="_blank"
                rel="noreferrer noopener"
                className="group/link ml-auto inline-flex min-h-9 items-center gap-1.5 rounded-md border border-border px-3 font-mono text-[10.5px] tracking-[0.14em] text-muted-foreground uppercase transition-colors duration-200 hover:border-signal/60 hover:text-signal"
              >
                <FileText aria-hidden className="size-3.5" /> Read the paper
                <ArrowUpRight
                  aria-hidden
                  className="size-3 transition-transform duration-200 group-hover/link:translate-x-0.5"
                />
              </a>
            ) : (
              <span className="meta ml-auto">Full text not published on this site</span>
            )}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

function Explorations() {
  return (
    <div>
      <Reveal>
        <h3 className="meta flex items-center gap-2">
          <Quote aria-hidden className="size-3" />
          Technical exploration
        </h3>
        <p className="mt-3 max-w-2xl text-[13.5px] leading-relaxed text-muted-foreground">
          Written work and applied investigation that did not become a paper. Each item below is
          traceable to a project or internship on this site.
        </p>
      </Reveal>

      <ul className="mt-6 space-y-3">
        {explorations.map((item, index) => (
          <Reveal as="li" key={item.index} delay={index * 80}>
            <article className="surface-panel lift flex flex-wrap items-start gap-x-5 gap-y-3 rounded-lg px-5 py-4">
              <span aria-hidden className="meta-signal shrink-0 pt-1">
                {item.index}
              </span>
              <div className="min-w-[12rem] flex-1">
                <h4 className="font-display text-[15px] tracking-tight">{item.title}</h4>
                <p className="meta mt-1.5">{item.context}</p>
              </div>
              <p className="w-full text-[13px] leading-relaxed text-muted-foreground sm:w-auto sm:flex-[2] sm:min-w-[16rem]">
                {item.detail}
              </p>
              <ul className="flex w-full flex-wrap gap-1.5 sm:w-auto sm:shrink-0">
                {item.tags.map((tag) => (
                  <li key={tag} className="chip">
                    {tag}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

export function Research() {
  const hasPublication = publications.length > 0;

  return (
    <Section
      id="research"
      index="07"
      eyebrow="Research"
      title={
        hasPublication ? "Research, published and applied." : "Research & technical exploration."
      }
      description={
        hasPublication
          ? "One co-authored paper on churn prediction and retention, alongside the applied research work done during the DeepScout internship."
          : "No peer-reviewed publications. The applied research and written exploration behind the projects on this site."
      }
    >
      <div className="space-y-10">
        {hasPublication ? <Publication /> : null}
        <Explorations />
      </div>
    </Section>
  );
}
