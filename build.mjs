// Wird automatisch von GitHub beim Veröffentlichen ausgeführt (siehe .github/workflows/deploy.yml).
// Schreibt Titel, Beschreibung und Vorschaubild für Google und geteilte Links in die Seiten
// und erstellt sitemap.xml und robots.txt. Ergebnis landet im Ordner _site.
import { readFileSync, writeFileSync, mkdirSync, cpSync, existsSync } from 'node:fs';

const json = f => JSON.parse(readFileSync(f, 'utf8'));
const S = json('content/settings.json');
const de = json('content/de.json');
const en = json('content/en.json');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const base = (S.seo?.site_url || '').trim().replace(/\/+$/, '');
const abs = p => !p ? '' : /^https?:/.test(p) ? p : base ? `${base}/${p.replace(/^\/+/, '')}` : '';
const image = abs(S.seo?.share_image || S.photo);

const pages = [
  ['index.html', S.name, en.description || de.description, true],
  ['impressum.html', `Legal notice – ${S.name}`, en.description || de.description, false],
  ['datenschutz.html', `Privacy – ${S.name}`, en.description || de.description, false]
];

mkdirSync('_site', { recursive: true });
for (const item of ['style.css', 'site.js', 'content', 'images']) {
  if (existsSync(item)) cpSync(item, `_site/${item}`, { recursive: true });
}
if (existsSync('CNAME')) cpSync('CNAME', '_site/CNAME');

const profiles = Object.entries(S.profiles || {})
  .filter(([k, v]) => k !== 'institute_name' && /^https?:/.test(v || '')).map(([, v]) => v);

for (const [file, title, desc, index] of pages) {
  const url = base ? `${base}/${file === 'index.html' ? '' : file}` : '';
  const tags = [
    `<title>${esc(title)}</title>`,
    `<meta name="description" content="${esc(desc)}">`,
    index ? '' : '<meta name="robots" content="noindex">',
    url ? `<link rel="canonical" href="${esc(url)}">` : '',
    `<meta property="og:type" content="${file === 'index.html' ? 'profile' : 'website'}">`,
    `<meta property="og:title" content="${esc(title)}">`,
    `<meta property="og:description" content="${esc(desc)}">`,
    url ? `<meta property="og:url" content="${esc(url)}">` : '',
    image ? `<meta property="og:image" content="${esc(image)}">` : '',
    `<meta name="twitter:card" content="${image ? 'summary_large_image' : 'summary'}">`,
    file === 'index.html' ? `<script type="application/ld+json">${JSON.stringify({
      '@context': 'https://schema.org', '@type': 'Person', name: S.name, jobTitle: en.position || de.position,
      url: url || undefined, image: image || undefined, sameAs: profiles.length ? profiles : undefined
    }).replace(/</g, '\\u003c')}</script>` : ''
  ].filter(Boolean).join('\n  ');
  let html = readFileSync(file, 'utf8')
    .replace(/<title>[\s\S]*?<\/title>\n?\s*/, '')
    .replace(/\s*<meta name="claude:search"[^>]*>/, '')
    .replace('<!-- SEO -->', tags);
  writeFileSync(`_site/${file}`, html);
}

if (base) {
  const urls = pages.filter(p => p[3]).map(([f]) => `  <url><loc>${esc(base)}/${f === 'index.html' ? '' : f}</loc></url>`);
  writeFileSync('_site/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
  writeFileSync('_site/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`);
}
console.log('Fertig: _site erstellt.');
