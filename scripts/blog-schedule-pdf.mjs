// Builds docs/blog/programacion-blog.pdf: the blog calendar (published + scheduled articles) and the full text of
// every article in the six languages, with its cover photo. Run with `npm run blog:pdf` (after `npm run images`).
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const TMP = join(ROOT, ".blog-pdf-tmp");
const OUT = join(ROOT, "docs/blog/programacion-blog.pdf");
const SITE = (process.env.BLOG_PDF_SITE ?? "https://retuertographic.github.io/genghis").replace(/\/$/, "");
const BLOG = "src/components/sites/genghiskhan/blog";

// 1. Compile the blog data (TypeScript) to CommonJS so Node can read it.
rmSync(TMP, { recursive: true, force: true });
execFileSync(
  "npx",
  ["tsc", "--outDir", TMP, "--rootDir", "src", "--module", "commonjs", "--moduleResolution", "node", "--target", "es2020", "--skipLibCheck", "--esModuleInterop",
    `${BLOG}/posts.ts`, `${BLOG}/content/index.ts`, `${BLOG}/slugs/index.ts`],
  { cwd: ROOT, stdio: "inherit" },
);
const require = createRequire(import.meta.url);
// Playwright is required (not imported) so a global install on NODE_PATH also works.
const { chromium } = require("playwright");
const lib = (p) => require(join(TMP, "components/sites/genghiskhan/blog", p));
const { POSTS, blogToday } = lib("posts.js");
const { getBlogContent, readingMinutes } = lib("content/index.js");
const { blogPath } = lib("slugs/index.js");

const LANGS = [
  ["es", "Español"], ["en", "English"], ["de", "Deutsch"], ["fr", "Français"], ["it", "Italiano"], ["nl", "Nederlands"],
];
const content = Object.fromEntries(LANGS.map(([l]) => [l, getBlogContent(l)]));
const today = blogToday();
const chronological = [...POSTS].sort((a, b) => a.date.localeCompare(b.date));
// Covers are embedded as small JPEGs (640 px) to keep the PDF light enough to email.
const sharp = require("sharp");
const coverFiles = {};
mkdirSync(join(TMP, "covers"), { recursive: true });
for (const p of POSTS) {
  coverFiles[p.id] = join(TMP, "covers", `${p.id}.jpg`);
  await sharp(join(ROOT, `public/sites/genghiskhan/blog/${p.id}.jpg`)).resize(640).jpeg({ quality: 72, mozjpeg: true }).toFile(coverFiles[p.id]);
}

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const fmt = (iso) => new Intl.DateTimeFormat("es", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(iso));
const inline = (lang, text) =>
  esc(text)
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, href) => {
      const abs = href.startsWith("/") ? SITE + (lang === "en" ? "" : `/${lang}`) + href : href;
      return `<a href="${abs}">${label}</a>`;
    });
const markdown = (lang, body) =>
  body.trim().split(/\n\s*\n/).map((chunk) => {
    const lines = chunk.trim().split("\n").map((l) => l.trim());
    if (lines[0].startsWith("## ")) return `<h4>${inline(lang, lines[0].slice(3))}</h4>`;
    if (lines.every((l) => l.startsWith("- "))) return `<ul>${lines.map((l) => `<li>${inline(lang, l.slice(2))}</li>`).join("")}</ul>`;
    return `<p>${inline(lang, lines.join(" "))}</p>`;
  }).join("\n");
const cover = (id) => pathToFileURL(coverFiles[id]).href;
const status = (p) => (p.date <= today ? `<span class="st pub">Publicado</span>` : `<span class="st sch">Programado</span>`);

const calendar = chronological.map((p, i) => `
  <tr>
    <td>${i + 1}</td><td class="nowrap">${fmt(p.date)}</td><td>${status(p)}</td>
    <td>${esc(content.es.sections[p.section].name)}</td>
    <td><strong>${esc(content.es.posts[p.id].title)}</strong><br><span class="muted">${esc(content.en.posts[p.id].title)}</span></td>
  </tr>`).join("");

const articles = chronological.map((p, i) => `
  <section class="article">
    <div class="art-head">
      <img src="${cover(p.id)}" alt="">
      <div>
        <div class="kicker">Artículo ${i + 1} de ${chronological.length} · ${esc(content.es.sections[p.section].name)}</div>
        <h2>${esc(content.es.posts[p.id].title)}</h2>
        <div class="meta">${fmt(p.date)} · ${status(p)} · ${readingMinutes(content.es.posts[p.id].body)} min de lectura</div>
      </div>
    </div>
    ${LANGS.map(([l, name]) => {
      const t = content[l].posts[p.id];
      const url = SITE + blogPath.post(l, p.id);
      return `<div class="lang">
        <div class="lang-tag">${name}</div>
        <h3>${esc(t.title)}</h3>
        <p class="url"><a href="${url}">${esc(url)}</a></p>
        <p class="excerpt">${esc(t.excerpt)}</p>
        ${markdown(l, t.body)}
        <p class="cta">[ Botón «${l === "es" ? "Reservar" : l === "en" ? "Book Now" : l === "de" ? "Reservieren" : l === "fr" ? "Réserver" : l === "it" ? "Prenota" : "Reserveren"}» → abre el sistema de reservas ]</p>
      </div>`;
    }).join("")}
  </section>`).join("");

const published = POSTS.filter((p) => p.date <= today).length;
const html = `<!doctype html><html lang="es"><head><meta charset="utf-8"><title>Programación del blog</title>
<style>
  @page { size: A4; margin: 16mm 15mm 18mm; }
  body { font-family: "Helvetica Neue", Arial, sans-serif; color: #222; font-size: 10pt; line-height: 1.5; }
  h1 { font-size: 26pt; margin: 0 0 4mm; color: #0c0a1f; }
  h2 { font-size: 16pt; margin: 1mm 0; color: #0c0a1f; }
  h3 { font-size: 12pt; margin: 0 0 1mm; }
  h4 { font-size: 10.5pt; margin: 4mm 0 1mm; }
  p, ul { margin: 0 0 2.2mm; } ul { padding-left: 5mm; }
  a { color: #8a6430; text-decoration: none; }
  .muted { color: #777; } .nowrap { white-space: nowrap; }
  .cover { page-break-after: always; padding-top: 30mm; }
  .cover .gold { color: #b8873f; font-weight: 600; letter-spacing: 2px; text-transform: uppercase; font-size: 9pt; }
  .box { border: 1px solid #ddd; border-radius: 3mm; padding: 5mm 6mm; margin: 6mm 0; background: #faf8f4; }
  table { width: 100%; border-collapse: collapse; font-size: 9pt; }
  th, td { border-bottom: 1px solid #e5e5e5; padding: 2mm 1.5mm; text-align: left; vertical-align: top; }
  th { background: #0c0a1f; color: #fff; font-weight: 600; }
  .st { display: inline-block; padding: 0.3mm 2mm; border-radius: 2mm; font-size: 8pt; font-weight: 600; }
  .pub { background: #e3f3e6; color: #1d6b31; } .sch { background: #fbefd9; color: #8a5a10; }
  .calendar { page-break-after: always; }
  .article { page-break-before: always; }
  .art-head { display: flex; gap: 6mm; align-items: center; margin-bottom: 5mm; }
  .art-head img { width: 70mm; height: 46.7mm; object-fit: cover; border-radius: 2mm; }
  .kicker { color: #b8873f; font-weight: 600; font-size: 8.5pt; text-transform: uppercase; letter-spacing: 1px; }
  .meta { color: #555; font-size: 9pt; margin-top: 1mm; }
  .lang { border-top: 2px solid #0c0a1f; padding-top: 3mm; margin-top: 5mm; break-inside: auto; }
  .lang-tag { display: inline-block; background: #0c0a1f; color: #fff; font-size: 8pt; font-weight: 600; padding: 0.5mm 2.5mm; border-radius: 1mm; margin-bottom: 2mm; }
  .url { font-size: 8pt; word-break: break-all; }
  .excerpt { font-style: italic; color: #444; }
  .cta { color: #8a6430; font-weight: 600; font-size: 9pt; }
</style></head><body>
<div class="cover">
  <div class="gold">Genghis Khan, Innovative Grill</div>
  <h1>Programación del blog</h1>
  <p>Calendario de publicación y texto completo de cada artículo en español, inglés, alemán, francés, italiano y neerlandés.</p>
  <div class="box">
    <p><strong>${POSTS.length} artículos</strong>: ${published} publicados y ${POSTS.length - published} programados (situación a ${fmt(today)}).</p>
    <p><strong>Calendario:</strong> un artículo los días 1 y 15 de cada mes, del ${fmt(chronological.find((p) => p.date > "2026-12-01")?.date ?? today)} al ${fmt(chronological[chronological.length - 1].date)}.</p>
    <p><strong>Publicación automática:</strong> la web se vuelve a compilar y publicar cada mañana (06:05 UTC). Cada artículo aparece solo el día de su fecha en el blog, en la portada («Lo último en el blog»), en el sitemap y en llms.txt. Para cambiar una fecha basta con editarla en <code>src/components/sites/genghiskhan/blog/posts.ts</code>.</p>
    <p><strong>Al final de cada artículo</strong> hay un botón «Reservar» que abre el sistema de reservas, y un enlace a la carta.</p>
    <p><strong>Web:</strong> <a href="${SITE}/blog/">${SITE}/blog/</a></p>
  </div>
  <p class="muted">Generado el ${fmt(new Date().toISOString().slice(0, 10))} con <code>npm run blog:pdf</code>.</p>
</div>
<div class="calendar">
  <h2>Calendario</h2>
  <table><thead><tr><th>#</th><th>Fecha</th><th>Estado</th><th>Sección</th><th>Título (ES / EN)</th></tr></thead><tbody>${calendar}</tbody></table>
</div>
${articles}
</body></html>`;

// 2. Print to PDF with the pre-installed Chromium.
const htmlPath = join(TMP, "programacion-blog.html");
writeFileSync(htmlPath, html);
mkdirSync(dirname(OUT), { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(pathToFileURL(htmlPath).href, { waitUntil: "load" });
await page.pdf({
  path: OUT,
  format: "A4",
  printBackground: true,
  displayHeaderFooter: true,
  headerTemplate: "<span></span>",
  footerTemplate: `<div style="font-size:7pt;color:#888;width:100%;text-align:center;">Programación del blog · Genghis Khan, Innovative Grill · <span class="pageNumber"></span>/<span class="totalPages"></span></div>`,
  margin: { top: "16mm", bottom: "18mm", left: "15mm", right: "15mm" },
});
await browser.close();
rmSync(TMP, { recursive: true, force: true });
console.log(`blog-schedule-pdf: ${OUT} (${POSTS.length} articles, ${published} published)`);
