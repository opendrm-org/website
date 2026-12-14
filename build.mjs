// Tiny static site generator. No dependencies. Node 18+.
// Reads src/pages/**/*.html (with a small front-matter block), wraps each in
// src/layout.html and writes dist/. Static files in src/static/ are copied as is.
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, statSync } from "node:fs";
import { join, dirname, relative, sep } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const SRC = join(root, "src");
const OUT = join(root, "dist");
const SITE = "https://open-drm.com";

const layout = readFileSync(join(SRC, "layout.html"), "utf8");

const docsNav = [
  ["/docs/", "Overview"],
  ["/docs/quickstart/", "Quickstart"],
  ["/docs/clearkey-license-api/", "ClearKey license API"],
  ["/docs/hls-key-api/", "HLS key API"],
  ["/docs/tokens-and-policies/", "Tokens and policies"],
  ["/docs/limitations/", "Limitations"],
];

function walk(dir) {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? walk(p) : [p];
  });
}

function parse(text, file) {
  const m = text.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(file + ": missing front matter");
  const meta = {};
  for (const line of m[1].split("\n")) {
    const i = line.indexOf(":");
    meta[line.slice(0, i).trim()] = line.slice(i + 1).trim();
  }
  for (const k of ["title", "description", "section"]) if (!meta[k]) throw new Error(file + ": front matter needs " + k);
  return { meta, body: m[2] };
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
cpSync(join(SRC, "static"), OUT, { recursive: true });

const urls = [];
for (const file of walk(join(SRC, "pages")).sort()) {
  const rel = relative(join(SRC, "pages"), file).split(sep).join("/");
  const { meta, body } = parse(readFileSync(file, "utf8"), rel);
  let outRel, url;
  if (rel === "404.html") { outRel = "404.html"; url = null; }
  else if (rel === "index.html") { outRel = "index.html"; url = "/"; }
  else if (rel.endsWith("/index.html")) { outRel = rel; url = "/" + rel.slice(0, -"index.html".length); }
  else { outRel = rel.replace(/\.html$/, "/index.html"); url = "/" + rel.replace(/\.html$/, "/"); }

  const nav = meta.section === "docs"
    ? '<nav class="side" aria-label="Documentation"><ul>' +
      docsNav.map(([h, t]) => '<li><a href="' + h + '"' + (h === url ? ' aria-current="page"' : "") + ">" + t + "</a></li>").join("") +
      "</ul></nav>"
    : "";
  const title = meta.title === "openDRM" ? "openDRM: self-hosted DRM license server" : meta.title + " | openDRM";
  const html = layout
    .replaceAll("{{title}}", title)
    .replaceAll("{{description}}", meta.description)
    .replaceAll("{{canonical}}", url ? '<link rel="canonical" href="' + SITE + url + '">' : '<meta name="robots" content="noindex">')
    .replaceAll("{{docsActive}}", meta.section === "docs" ? ' aria-current="true"' : "")
    .replaceAll("{{layoutClass}}", meta.section === "docs" ? "with-side" : "single")
    .replaceAll("{{nav}}", nav)
    .replaceAll("{{body}}", body);
  const dest = join(OUT, outRel);
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, html);
  if (url) urls.push(url);
}

writeFileSync(join(OUT, "sitemap.xml"),
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
  urls.map((u) => "  <url><loc>" + SITE + u + "</loc></url>").join("\n") + "\n</urlset>\n");
writeFileSync(join(OUT, "robots.txt"), "User-agent: *\nAllow: /\nSitemap: " + SITE + "/sitemap.xml\n");
console.log("built " + urls.length + " pages + 404 into " + relative(root, OUT) + "/");
