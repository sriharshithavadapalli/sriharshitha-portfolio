// Turns a finished build into a site GitHub Pages can serve (run by
// .github/workflows/deploy-github-pages.yml after `bun run build`).
// GitHub Pages serves files only, so this script:
// 1. writes every page out as an HTML file, plus 404.html for unknown addresses;
// 2. places the photo and resume inside the site. They live on Lovable's file storage, which
//    GitHub Pages cannot reach, so copies are kept in github-pages/files;
// 3. adds .nojekyll, so GitHub does not skip folders whose names start with an underscore.
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const base = (process.env["GITHUB_PAGES_BASE"] ?? "").replace(/\/+$/, "");
const outDir = "dist/client";

// One page per file in src/routes: index.tsx is the home page, projects.tsx is /projects.
const pages = (await readdir("src/routes"))
  .filter((name) => name.endsWith(".tsx") && !name.startsWith("_") && !name.includes("$"))
  .map((name) => name.replace(/\.tsx$/, ""))
  .map((name) => (name === "index" ? "/" : `/${name.replaceAll(".", "/")}`));

const server = (await import(pathToFileURL(resolve("dist/server/index.mjs")).href)).default;
const render = (path) =>
  server.fetch(new Request(`http://localhost${base}${path}`), {}, { waitUntil() {} });

for (const page of pages) {
  const response = await render(page);
  if (response.status !== 200) throw new Error(`${page} answered ${response.status}`);
  // /projects is saved as projects.html, which GitHub Pages serves at /projects.
  const file = join(outDir, page === "/" ? "index.html" : `${page}.html`);
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, await response.text());
  console.log(`page ${page} -> ${file}`);
}

const notFound = await render("/this-page-does-not-exist");
if (notFound.status !== 404) throw new Error(`The not-found page answered ${notFound.status}`);
await writeFile(join(outDir, "404.html"), await notFound.text());

for (const name of await readdir("src/assets")) {
  if (!name.endsWith(".asset.json")) continue;
  const pointer = JSON.parse(await readFile(join("src/assets", name), "utf8"));
  const source = join("github-pages/files", pointer.original_filename);
  const target = join(outDir, pointer.url);
  await mkdir(dirname(target), { recursive: true });
  try {
    await copyFile(source, target);
  } catch {
    throw new Error(
      `${source} is missing. Add a copy of ${pointer.original_filename} to github-pages/files so GitHub Pages can serve it.`,
    );
  }
  console.log(`file ${source} -> ${target}`);
}

await writeFile(join(outDir, ".nojekyll"), "");
await rm(join(outDir, "_headers"), { force: true });
console.log("added 404.html and .nojekyll");
process.exit(0);
