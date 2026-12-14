// Link checker for dist/. Verifies every internal href/src resolves to a file
// (directories resolve to index.html) and every #fragment matches an id on the
// target page. Pass --external to also HEAD/GET external http(s) links.
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const OUT = resolve(dirname(fileURLToPath(import.meta.url)), "..", "dist");
const external = process.argv.includes("--external");
const walk = (d) => readdirSync(d).flatMap((n) => { const p = join(d, n); return statSync(p).isDirectory() ? walk(p) : [p]; });
const htmlFiles = walk(OUT).filter((f) => f.endsWith(".html"));

function fileFor(urlPath) {
  const p = join(OUT, decodeURIComponent(urlPath));
  if (existsSync(p) && statSync(p).isFile()) return p;
  const idx = join(p, "index.html");
  if (existsSync(idx)) return idx;
  return null;
}
const ids = new Map();
const idsOf = (f) => { if (!ids.has(f)) ids.set(f, new Set([...readFileSync(f, "utf8").matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]))); return ids.get(f); };

const problems = [];
const externals = new Set();
let checked = 0;
for (const f of htmlFiles) {
  const pageUrl = "/" + f.slice(OUT.length + 1).replace(/index\.html$/, "");
  const html = readFileSync(f, "utf8");
  for (const m of html.matchAll(/\s(?:href|src)="([^"]*)"/g)) {
    const ref = m[1];
    if (/^(mailto:|data:|javascript:)/.test(ref)) continue;
    // Self-references (canonical URLs) point at the production origin, which is not live until DNS is switched.
    if (ref.startsWith("https://open-drm.com/")) continue;
    if (/^https?:\/\//.test(ref)) { externals.add(ref); continue; }
    checked++;
    const [pathPart, frag] = ref.split("#");
    const target = pathPart === "" ? f : fileFor(new URL(pathPart, "http://x" + pageUrl).pathname);
    if (!target) { problems.push(pageUrl + " -> " + ref + " (no such file)"); continue; }
    if (frag && target.endsWith(".html") && !idsOf(target).has(frag)) problems.push(pageUrl + " -> " + ref + " (no such anchor)");
  }
}
console.log("internal links checked: " + checked + " across " + htmlFiles.length + " html files");
console.log("external links found: " + externals.size + (external ? "" : " (not fetched; run with --external)"));
if (external) {
  for (const u of [...externals].sort()) {
    const base = u.split("#")[0];
    try {
      let res = await fetch(base, { method: "HEAD", redirect: "follow" });
      if (res.status === 405 || res.status === 403) res = await fetch(base, { redirect: "follow" });
      if (!res.ok) problems.push("external " + u + " -> HTTP " + res.status);
    } catch (e) { problems.push("external " + u + " -> " + e.message); }
  }
}
if (problems.length) { console.error("PROBLEMS (" + problems.length + "):\n" + problems.join("\n")); process.exit(1); }
console.log("OK: no broken links");
