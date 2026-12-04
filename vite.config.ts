import tailwindcss from "@tailwindcss/vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { defineConfig, type Plugin } from "vite";
import { existsSync } from "node:fs";
import { resolve } from "node:path";

const VIRTUAL_ID = "virtual:asset-manifest";
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

/**
 * Optional local assets. The site degrades gracefully when a file has not been
 * added yet, so these are resolved from disk instead of hard-coded imports.
 */
const OPTIONAL_ASSETS: Record<string, string[]> = {
  profile: [
    "images/profile.jpg",
    "images/profile.jpeg",
    "images/profile.png",
    "images/profile.webp",
    "images/profile.JPG",
    "images/profile.PNG",
    "images/portrait.jpg",
  ],
  resume: [
    "resume/Shivesh-Vishwakarma-Resume.pdf",
    "resume/Shivesh_Vishwakarma_Resume.pdf",
    "resume/Shivesh-Vishwakarma.pdf",
    "resume/resume.pdf",
    "resume/Resume.pdf",
    "resume/Shivesh_Vishwakarma_Resume (1).pdf",
  ],
  paper: [
    "research/IRJMETS-V8-I4-2026.pdf",
    "research/retention-masterplan.pdf",
    "research/publication.pdf",
  ],
  certOracle: [
    "certifications/oracle-ai-foundations.png",
    "certifications/oracle.jpg",
    "certifications/oracle-ai-foundations.jpg",
    "certifications/oracle.png",
  ],
  certIbm: [
    "certifications/ibm-data-analysis-python.png",
    "certifications/ibm.jpg",
    "certifications/ibm-data-analysis-python.jpg",
    "certifications/ibm.png",
  ],
  // 1200x630 link-preview card. Absent, the site falls back to a `summary`
  // card rather than declaring a `summary_large_image` it cannot satisfy.
  social: [
    "images/og.png",
    "images/og.jpg",
    "images/og.jpeg",
    "images/og.webp",
    "images/social.png",
  ],
};

/**
 * Emits a virtual module describing which optional files exist in `public/`.
 * Works identically in `vite dev` and `vite build` — no generated files on disk.
 */
function assetManifest(): Plugin {
  return {
    name: "sv:asset-manifest",
    resolveId(id) {
      if (id === VIRTUAL_ID) return RESOLVED_ID;
      return null;
    },
    load(id) {
      if (id !== RESOLVED_ID) return null;

      const publicDir = resolve(process.cwd(), "public");
      const found: Record<string, string | null> = {};
      const missing: string[] = [];

      for (const [key, candidates] of Object.entries(OPTIONAL_ASSETS)) {
        const hit = candidates.find((candidate) => existsSync(resolve(publicDir, candidate)));
        if (hit) {
          found[key] = `/${hit}`;
        } else {
          found[key] = null;
          missing.push(candidates[0] ?? key);
        }
      }

      if (missing.length > 0 && process.env["NODE_ENV"] !== "production") {
        console.log(
          `\n[assets] Optional files not found — add them under /public:\n` +
            missing.map((file) => `          public/${file}`).join("\n") +
            `\n`,
        );
      }

      return `export const assetManifest = ${JSON.stringify(found, null, 2)};\n`;
    },
  };
}

export default defineConfig({
  // Vite 8 resolves `compilerOptions.paths` natively, which replaces the
  // deprecated `vite-tsconfig-paths` plugin.
  resolve: {
    tsconfigPaths: true,
  },
  plugins: [
    tanstackStart({
      // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
      // nitro/vite builds from this.
      server: { entry: "server" },
    }),
    viteReact(),
    tailwindcss(),
    assetManifest(),
  ],
});
