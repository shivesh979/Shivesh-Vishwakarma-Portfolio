import { ArrowUpRight, BadgeCheck, ExternalLink, Maximize2, X } from "lucide-react";
import { useEffect, useState } from "react";
import { assetManifest } from "virtual:asset-manifest";
import { certifications, type Certification } from "@/data/portfolio";
import { Reveal } from "./Reveal";
import { Section } from "./Section";

/**
 * One credential. If the certificate image has been added to
 * /public/certifications, it is used as a thumbnail; otherwise the card falls
 * back to a purely typographic treatment. No image is ever substituted.
 */
function Card({
  cert,
  index,
  onInspect,
}: {
  cert: Certification;
  index: number;
  onInspect: (cert: Certification, imageSrc: string) => void;
}) {
  const image = assetManifest[cert.assetKey];
  const [failed, setFailed] = useState(false);
  const showImage = Boolean(image) && !failed;

  return (
    <Reveal as="li" delay={index * 80} className="h-full">
      <article className="surface-panel lift flex h-full flex-col overflow-hidden rounded-lg">
        {showImage && image ? (
          <button
            type="button"
            onClick={() => onInspect(cert, image)}
            aria-label={`View full certificate for ${cert.name}`}
            className="group/img relative aspect-16/10 w-full overflow-hidden border-b border-border bg-surface-2 text-left"
          >
            <img
              src={image}
              alt={`${cert.name} certificate issued by ${cert.issuer}`}
              loading="lazy"
              decoding="async"
              onError={() => setFailed(true)}
              className="size-full object-cover object-top transition-transform duration-500 group-hover/img:scale-[1.02]"
            />
            <span
              aria-hidden
              className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/5"
            />
            <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-border-strong bg-background/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-foreground uppercase backdrop-blur-sm transition-colors group-hover/img:border-signal/60 group-hover/img:text-signal">
              <Maximize2 aria-hidden className="size-3" />
              Inspect
            </span>
          </button>
        ) : null}

        <div className="flex flex-1 flex-col p-5">
          <div className="flex items-start gap-3.5">
            <span className="grid size-9 shrink-0 place-items-center rounded-md border border-border-strong bg-surface-2">
              <BadgeCheck aria-hidden className="size-4 text-signal" />
            </span>
            <div className="min-w-0 flex-1">
              <p className="meta-signal">{cert.issuer}</p>
              <h3 className="mt-1.5 text-[14.5px] leading-snug font-medium tracking-tight text-foreground">
                {cert.name}
              </h3>
            </div>
            <span className="meta shrink-0 pt-0.5">{cert.year}</span>
          </div>

          <p className="mt-4 text-[12.5px] leading-relaxed text-muted-foreground">{cert.focus}</p>

          <ul className="mt-4 flex flex-wrap gap-1.5">
            {cert.topics.map((topic) => (
              <li key={topic} className="chip">
                {topic}
              </li>
            ))}
          </ul>

          <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-5 font-mono text-[10px] leading-relaxed text-faint">
            <span className="inline-flex items-center gap-1.5">
              {showImage ? (
                <>
                  <ExternalLink aria-hidden className="size-3 shrink-0" />
                  {cert.credentialId ? `ID: ${cert.credentialId}` : "Verified credential · on file"}
                </>
              ) : (
                "Verified credential · issuer listed above"
              )}
            </span>

            {cert.verifyUrl ? (
              <a
                href={cert.verifyUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1 text-signal transition-opacity hover:opacity-80"
              >
                Verify
                <ArrowUpRight aria-hidden className="size-3" />
              </a>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function Certifications() {
  const [preview, setPreview] = useState<{ cert: Certification; imageSrc: string } | null>(null);

  useEffect(() => {
    if (!preview) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setPreview(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [preview]);

  return (
    <Section
      id="certifications"
      index="09"
      eyebrow="Certifications"
      title="Credentials I can point to."
      description="Both are completed, issuer-verified programmes. No exam-prep placeholders and no certificates-in-progress listed as achievements."
    >
      <ul className="grid gap-4 sm:grid-cols-2">
        {certifications.map((cert, index) => (
          <Card
            key={cert.id}
            cert={cert}
            index={index}
            onInspect={(selected, imageSrc) => setPreview({ cert: selected, imageSrc })}
          />
        ))}
      </ul>

      {preview ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${preview.cert.name} certificate`}
          onClick={() => setPreview(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-background/88 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="surface-panel bracket relative w-full max-w-4xl overflow-hidden rounded-lg"
          >
            <div className="flex items-center justify-between gap-4 border-b border-border px-5 py-3">
              <div className="min-w-0">
                <p className="meta-signal">{preview.cert.issuer}</p>
                <p className="mt-0.5 truncate text-[13.5px] font-medium text-foreground">
                  {preview.cert.name}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {preview.cert.verifyUrl ? (
                  <a
                    href={preview.cert.verifyUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="inline-flex min-h-8 items-center gap-1 rounded-md border border-border-strong px-2.5 font-mono text-[10px] tracking-[0.12em] text-signal uppercase hover:border-signal"
                  >
                    Verify
                    <ArrowUpRight aria-hidden className="size-3" />
                  </a>
                ) : null}
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close certificate preview"
                  className="grid size-8 place-items-center rounded-md border border-border text-muted-foreground transition-colors hover:border-border-strong hover:text-foreground"
                >
                  <X aria-hidden className="size-4" />
                </button>
              </div>
            </div>
            <div className="bg-surface-2 p-3 sm:p-5">
              <img
                src={preview.imageSrc}
                alt={`${preview.cert.name} certificate`}
                className="mx-auto max-h-[75vh] w-auto rounded border border-border object-contain"
              />
            </div>
          </div>
        </div>
      ) : null}
    </Section>
  );
}
