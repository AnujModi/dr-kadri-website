// Checks the built HTML the way a crawler sees it, without running JavaScript.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, relative, resolve, sep } from 'node:path';

const site = 'https://www.carrolltonperio.com';
const dist = resolve(import.meta.dirname, '../dist');
const pages = readdirSync(dist, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && entry.name.endsWith('.html'))
  .map(entry => relative(dist, join(entry.parentPath, entry.name)).split(sep).join('/'));
const routeOf = file => file === 'index.html' ? '/' : '/' + file.replace(/\.html$/, '');
const seen = { title: new Map(), description: new Map() };
const indexable = [];

for (const file of pages) {
  const html = readFileSync(join(dist, file), 'utf8');
  const route = routeOf(file);
  const all = pattern => [...html.matchAll(pattern)].map(match => match[1]);
  const one = (pattern, name) => {
    const found = all(pattern);
    assert.equal(found.length, 1, `${route}: expected one ${name}, found ${found.length}`);
    return found[0];
  };
  const title = one(/<title[^>]*>([^<]*)<\/title>/g, 'title');
  const description = one(/name="description" content="([^"]*)"/g, 'description');
  const robots = one(/name="robots" content="([^"]*)"/g, 'robots tag');
  one(/<h1[\s>]([\s\S]*?)<\/h1>/g, 'H1');
  const levels = all(/<h([1-6])[\s>]/g).map(Number);
  // The footer starts a new branch, so only going deeper by more than one is an error.
  levels.forEach((level, index) => assert(index === 0 || level - levels[index - 1] <= 1, `${route}: heading jumps from H${levels[index - 1]} to H${level}`));
  for (const image of html.match(/<img[^>]*>/g) ?? []) assert(/\salt="/.test(image), `${route}: image without alt text`);
  for (const link of all(/href="(\/[^"#?]*)/g)) {
    const path = decodeURIComponent(link);
    assert(path === '/' || existsSync(join(dist, path)) && /\.\w+$/.test(path) || existsSync(join(dist, `${path}.html`)), `${route}: broken link ${link}`);
  }
  for (const json of all(/<script[^>]*ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(json);
  assert(!html.includes('aggregateRating'), `${route}: self-published rating markup`);
  for (const [url] of html.matchAll(/https?:\/\/[^"'\s<>\\]+/g)) assert.notEqual(new URL(url).hostname, 'carrolltonperio.com', `${route}: mixed host`);

  if (file === '404.html') {
    assert.match(robots, /noindex/);
    continue;
  }
  assert(!/noindex/.test(robots), `${route}: noindex`);
  assert.equal(one(/rel="canonical" href="([^"]*)"/g, 'canonical'), site + route);
  assert(title.length <= 90 && description.length >= 40 && description.length <= 180, `${route}: title or description length`);
  for (const [kind, value] of [['title', title], ['description', description]]) {
    assert(!seen[kind].has(value), `${route}: same ${kind} as ${seen[kind].get(value)}`);
    seen[kind].set(value, route);
  }
  indexable.push(site + route);
}

const sitemap = [...readFileSync(join(dist, 'sitemap.xml'), 'utf8').matchAll(/<loc>([^<]*)</g)].map(match => match[1]);
assert.deepEqual([...sitemap].sort(), indexable.sort(), 'Sitemap and pages differ');
assert(readFileSync(join(dist, 'robots.txt'), 'utf8').split(/\r?\n/).includes(`Sitemap: ${site}/sitemap.xml`), 'robots.txt does not name the sitemap');
console.log(`Checked ${indexable.length} indexable pages: unique metadata, canonicals, headings, links, schema, and sitemap.`);
