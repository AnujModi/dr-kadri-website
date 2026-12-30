import { createContext } from 'react';
import { practice } from '../data/practice';
import { breadcrumbSchema, type Schema } from '../data/schema';

export interface PageHead {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  schema?: Schema[];
}

// The prerenderer provides a collector; in the browser this stays null.
export const HeadCollector = createContext<((html: string) => void) | null>(null);

const escape = (value: string) => value
  .replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Every page-specific tag. The same output is used at build time and in the browser. */
export function renderHead(pathname: string, page: PageHead): string {
  const path = pathname.replace(/\/+$/, '') || '/';
  const url = practice.siteUrl + path;
  const image = practice.siteUrl + encodeURI(page.image ?? '/images/social-share.jpg');
  const meta = (attribute: 'name' | 'property', key: string, value: string) =>
    `<meta data-head ${attribute}="${key}" content="${escape(value)}">`;
  const tags = [
    `<title data-head>${escape(page.title)}</title>`,
    meta('name', 'description', page.description),
    meta('name', 'robots', page.noindex ? 'noindex' : 'index, follow, max-image-preview:large'),
    meta('property', 'og:type', 'website'),
    meta('property', 'og:site_name', practice.name),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', image),
    meta('name', 'twitter:card', 'summary_large_image'),
  ];
  if (!page.noindex) {
    tags.push(`<link data-head rel="canonical" href="${escape(url)}">`, meta('property', 'og:url', url));
    const schemas = [...(page.schema ?? []), ...(path === '/' ? [] : [breadcrumbSchema(path, page.title)])];
    for (const schema of schemas) {
      tags.push(`<script data-head type="application/ld+json">${JSON.stringify(schema).replace(/</g, '\\u003c')}</script>`);
    }
  }
  return tags.join('\n');
}

export function applyHead(html: string) {
  document.head.querySelectorAll('[data-head]').forEach(element => element.remove());
  document.head.insertAdjacentHTML('beforeend', html);
}
