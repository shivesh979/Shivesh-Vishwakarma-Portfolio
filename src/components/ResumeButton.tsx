import { Download, FileWarning } from "lucide-react";
import { assetManifest } from "virtual:asset-manifest";

type Props = {
  variant?: "solid" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  className?: string;
  children?: React.ReactNode;
  showLabel?: boolean;
};

/**
 * Resume download.
 *
 * `assetManifest.resume` is resolved from disk by the Vite plugin, so the
 * button only becomes a real download link once the PDF actually exists in
 * `/public/resume/`. Until then it renders an explicitly unavailable state
 * rather than a link that would 404.
 */
export function ResumeButton({
  variant = "solid",
  size = "md",
  className = "",
  children,
  showLabel = true,
}: Props) {
  const href = assetManifest.resume;

  const sizes = {
    sm: "min-h-9 px-3.5 text-[12px] gap-1.5",
    md: "min-h-11 px-5 text-[13px] gap-2",
    lg: "min-h-12 px-6 text-sm gap-2",
  } as const;

  const base = `group inline-flex items-center justify-center rounded-lg font-medium transition-all duration-200 ${sizes[size]}`;

  const variants = {
    solid: "bg-signal text-signal-ink hover:bg-signal/88 active:translate-y-px",
    outline:
      "border border-border-strong text-foreground hover:border-signal/60 hover:text-signal active:translate-y-px",
    ghost: "text-muted-foreground hover:text-signal",
  } as const;

  if (!href) {
    return (
      <span
        className={`${base} ${variants.outline} ${className} cursor-not-allowed border-dashed text-faint`}
        title="Add your resume PDF to /public/resume/ to enable this download"
      >
        <FileWarning aria-hidden className="size-4 shrink-0" />
        {showLabel ? "Resume — not uploaded" : null}
      </span>
    );
  }

  return (
    <a
      href={href}
      download="Shivesh-Vishwakarma-Resume.pdf"
      className={`${base} ${variants[variant]} ${className}`}
    >
      <Download
        aria-hidden
        className="size-4 shrink-0 transition-transform duration-200 group-hover:translate-y-0.5"
      />
      {children ?? (showLabel ? "Download Resume" : null)}
    </a>
  );
}
