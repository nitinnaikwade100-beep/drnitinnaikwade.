import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { render, routeMeta } from '../dist-server/entry-server.js';

const SITE_URL = 'https://drnitinnaikwade.netlify.app';
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const template = readFileSync(join(root, 'dist/index.html'), 'utf-8');

const esc = (s) =>
  s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function headTags(route) {
  const url = route.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${route.path}`;
  return [
    `<title>${esc(route.title)}</title>`,
    `<meta name="description" content="${esc(route.description)}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:site_name" content="360 Brain &amp; Spine" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:title" content="${esc(route.title)}" />`,
    `<meta property="og:description" content="${esc(route.description)}" />`,
    `<meta property="og:image" content="${SITE_URL}/images/dr-nitin-scrubs.jpg" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${esc(route.title)}" />`,
    `<meta name="twitter:description" content="${esc(route.description)}" />`,
    `<meta name="twitter:image" content="${SITE_URL}/images/dr-nitin-scrubs.jpg" />`,
  ].join('\n    ');
}

const today = new Date().toISOString().slice(0, 10);

for (const route of routeMeta) {
  const appHtml = await render(route.path);
  const html = template
    .replace('<!--head-tags-->', headTags(route))
    .replace('<!--app-html-->', appHtml);
  const outPath =
    route.path === '/'
      ? join(root, 'dist/index.html')
      : join(root, 'dist', route.path.slice(1), 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log(`prerendered ${route.path} (${(html.length / 1024).toFixed(0)} kB)`);
}

const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${routeMeta
  .map(
    (r) => `  <url>
    <loc>${r.path === '/' ? `${SITE_URL}/` : `${SITE_URL}${r.path}`}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>${r.priority}</priority>
  </url>`,
  )
  .join('\n')}
</urlset>
`;
writeFileSync(join(root, 'dist/sitemap.xml'), sitemap);
console.log(`sitemap.xml written with ${routeMeta.length} URLs`);
