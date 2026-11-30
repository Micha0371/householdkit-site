// Check the site: relative links and anchors resolve, no external resources,
// every page has lang, viewport, charset and title. Usage: node tools/check-site.cjs site
// Published pages must carry no draft box, no noindex and no placeholder.
const fs = require('node:fs');
const path = require('node:path');

const root = process.argv[2];
const pages = [];
(function walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) walk(p);
    else if (e.name.endsWith('.html')) pages.push(p);
  }
})(root);

let problems = 0;
const report = (page, msg) => { problems++; console.log(`${path.relative(root, page)}: ${msg}`); };
const ids = (html) => new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));

for (const page of pages) {
  const html = fs.readFileSync(page, 'utf8');
  for (const need of ['<html lang="', '<meta charset="utf-8">', 'name="viewport"', '<title>']) {
    if (!html.includes(need)) report(page, `missing ${need}`);
  }
  if (/<script|<iframe|<img|@import|url\(/i.test(html)) report(page, 'script, iframe, image or import found');
  for (const marker of ['class="draft"', 'noindex', 'class="placeholder"']) {
    if (html.includes(marker)) report(page, `draft marker left: ${marker}`);
  }
  for (const m of html.matchAll(/\s(href|src)="([^"]+)"/g)) {
    const ref = m[2];
    if (ref.startsWith('mailto:') || /^tel:\+\d+$/.test(ref)) continue;
    if (/^[a-z]+:/i.test(ref) || ref.startsWith('//')) { report(page, `external reference ${ref}`); continue; }
    const [file, anchor] = ref.split('#');
    const target = file ? path.resolve(path.dirname(page), file) : page;
    if (!fs.existsSync(target)) { report(page, `broken link ${ref}`); continue; }
    if (anchor && target.endsWith('.html') && !ids(fs.readFileSync(target, 'utf8')).has(anchor)) report(page, `missing anchor ${ref}`);
  }
}
const css = fs.readFileSync(path.join(root, 'styles.css'), 'utf8');
if (/@import|url\(|https?:/i.test(css)) { problems++; console.log('styles.css: external reference'); }
console.log(`${pages.length} pages checked, ${problems} problems`);
process.exitCode = problems ? 1 : 0;
