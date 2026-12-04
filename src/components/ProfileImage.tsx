import { useState } from "react";
import { assetManifest } from "virtual:asset-manifest";
import { profile } from "@/data/portfolio";

/**
 * Profile photograph with an honest fallback.
 *
 * The source is `/images/profile.jpg` inside `public/`. If the file has not been
 * added yet — or fails to load — the monogram plate is shown instead. No
 * generated or stock avatar is ever substituted.
 */
export function ProfileImage({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const src = assetManifest.profile;
  const showImage = Boolean(src) && !failed;

  const alt = `Portrait of ${profile.name}, ${profile.roles.join(", ")} based in ${profile.location}`;

  return (
    <div className={`relative ${className}`}>
      <div className="relative aspect-4/5 w-full overflow-hidden rounded-lg border border-border bg-surface-2">
        {showImage ? (
          <img
            src={src ?? undefined}
            alt={alt}
            width={640}
            height={800}
            loading="eager"
            decoding="async"
            onError={() => setFailed(true)}
            className="size-full object-cover object-top grayscale-[0.18] contrast-[1.04] transition-[filter,transform] duration-700 hover:grayscale-0"
          />
        ) : (
          <div
            role="img"
            aria-label={`${profile.name} — profile photo not yet added`}
            className="grid-field absolute inset-0 flex flex-col items-center justify-center gap-3"
          >
            <span className="font-display text-5xl font-semibold tracking-tight text-signal/85">
              {profile.monogram}
            </span>
            <span className="meta px-4 text-center">Add /images/profile.jpg</span>
          </div>
        )}

        {/* instrument overlay: corner reticle + scanline */}
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 rounded-lg ring-1 ring-inset ring-white/5"
        />
        <span aria-hidden className="scan-arm pointer-events-none absolute inset-0" />
      </div>

      <div className="mt-3 flex items-center justify-between gap-3">
        <span className="meta">{profile.name}</span>
        <span className="meta-signal">Mumbai · IN</span>
      </div>
    </div>
  );
}
