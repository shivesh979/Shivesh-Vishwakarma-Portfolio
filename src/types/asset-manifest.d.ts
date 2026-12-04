declare module "virtual:asset-manifest" {
  /**
   * Paths are resolved at dev/build time by the `sv:asset-manifest` Vite plugin
   * (see vite.config.ts). A `null` value means the file has not been added to
   * `public/` yet — components must degrade gracefully rather than link to it.
   */
  export const assetManifest: {
    profile: string | null;
    resume: string | null;
    paper: string | null;
    certOracle: string | null;
    certIbm: string | null;
    /** 1200x630 Open Graph card. `null` until one is added to `public/images/`. */
    social: string | null;
  };
}
