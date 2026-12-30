// Turns the client build into real HTML files, one per page, plus the sitemap
// and 404 page. Runs as the last step of `npm run build`.
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const root = resolve(import.meta.dirname, '..');
const dist = join(root, 'dist');
const { render, allRoutes, practice } = await import(pathToFileURL(join(root, 'node_modules/.ssr/entry-server.js')).href);
const template = readFileSync(join(dist, 'index.html'), 'utf8');
if (!template.includes('<!--page-head-->') || !template.includes('<div id="root"></div>')) {
  throw new Error('index.html is missing its prerender placeholders. Run the client build first.');
}

// Fetch the page's own script early so its buttons respond sooner.
const manifest = JSON.parse(readFileSync(join(dist, '.vite/manifest.json'), 'utf8'));
rmSync(join(dist, '.vite'), { recursive: true });
const pageSources = [
  [/^\/contact$/, 'Contact'], [/^\/about$/, 'About'], [/^\/tmj$/, 'TMJ'], [/^\/disclaimer$/, 'Disclaimer'],
  [/^\/patient-info/, 'PatientInfo'], [/^\/periodontal-disease/, 'PeriodontalDisease'],
  [/^\/non-surgical-procedures/, 'NonSurgicalProcedures'], [/^\/surgical-procedures/, 'SurgicalProcedures'],
  [/^\/referring-doctors/, 'ReferringDoctors'], [/^\/our-team$/, 'OurTeam'], [/^\/our-team\/staff$/, 'TeamStaff'],
  [/^\/our-team\/office-tour$/, 'OfficeTour'], [/^\/our-team\//, 'DoctorBio'],
];
function preloads(route) {
  const source = pageSources.find(([pattern]) => pattern.test(route))?.[1];
  if (!source) return '';
  const entry = manifest[`src/pages/${source}.tsx`];
  const files = [entry.file, ...(entry.imports ?? []).map(key => manifest[key].file)];
  return files.filter(file => !template.includes(file))
    .map(file => `<link rel="modulepreload" crossorigin href="/${file}">\n`).join('');
}

async function write(route, file, marker = route) {
  const { html, head } = await render(route);
  if (!/<h1[\s>]/.test(html) || !head.includes('<title')) throw new Error(`Incomplete page: ${route}`);
  const page = template
    .replace('<!--page-head-->', () => head)
    .replace('</head>', () => `${preloads(route)}</head>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-path="${marker}">${html}</div>`);
  const path = join(dist, file);
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, page);
}

for (const route of allRoutes) await write(route, route === '/' ? 'index.html' : `${route.slice(1)}.html`);
// Cloudflare serves this file, with a real 404 status, for unknown addresses.
await write('/page-not-found', '404.html', '404');

writeFileSync(join(dist, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${allRoutes.map(route => `  <url><loc>${practice.siteUrl}${route}</loc></url>`).join('\n')}
</urlset>
`);
console.log(`Prerendered ${allRoutes.length} pages, 404.html, and sitemap.xml.`);
