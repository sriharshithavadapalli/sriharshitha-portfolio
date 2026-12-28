// @lovable.dev/vite-tanstack-config already includes the following — do NOT add them manually
// or the app will break with duplicate plugins:
//   - TanStack devtools (dev-only, first), tanstackStart, viteReact, tailwindcss, tsConfigPaths,
//     nitro (build-only using cloudflare as a default target), VITE_* env injection, @ path alias,
//     React/TanStack dedupe, error logger plugins, and sandbox detection (port/host/strictPort).
// Never set ssr.external or resolve.external: the Worker has no runtime module resolution, so
// the build fails. Never add compression (compressPublicAssets, vite-plugin-compression):
// hosting already compresses at the edge.
// You can pass additional config via defineConfig({ vite: { ... }, etc... }) if needed.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";

// GitHub Pages build: set only by .github/workflows/deploy-github-pages.yml. The value is the
// folder the site is served from ("/<repository>", or "" for a user site or custom domain).
// Unset everywhere else, so Lovable previews and publishing build exactly as before.
const pagesBase = process.env["GITHUB_PAGES_BASE"]?.replace(/\/+$/, "");
const forPages = pagesBase !== undefined;

export default defineConfig({
  ...(forPages
    ? {
        vite: { base: `${pagesBase}/` },
        // Same output folders as a Lovable build, so scripts/github-pages-files.mjs finds them.
        nitro: {
          preset: "cloudflare-module",
          output: { dir: "dist", serverDir: "dist/server", publicDir: "dist/client" },
        },
      }
    : {}),
  tanstackStart: {
    // Redirect TanStack Start's bundled server entry to src/server.ts (our SSR error wrapper).
    // nitro/vite builds from this
    server: { entry: "server" },
    ...(forPages
      ? {
          // The pages themselves are written out as HTML files by scripts/github-pages-files.mjs.
          router: { basepath: pagesBase === "" ? "/" : pagesBase },
        }
      : {}),
  },
});
