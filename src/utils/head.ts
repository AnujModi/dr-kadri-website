import { createContext } from 'react';
import { practice } from '../data/practice';
import { preloadFor } from './images';
import { breadcrumbSchema, type Schema } from '../data/schema';

export interface PageHead {
  title: string;
  description: string;
  image?: string;
  noindex?: boolean;
  schema?: Schema[];
  /** The image visible when the page opens. */
  preload?: { src: string; sizes: string };
}

// The prerenderer provides a collector; in the browser this stays null.
export const HeadCollector = createContext<((html: string) => void) | null>(null);

let firstLoad = true;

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
  if (page.preload) {
    const { imageSrcSet, imageSizes } = preloadFor(page.preload.src, page.preload.sizes);
    tags.push(`<link data-head rel="preload" as="image" type="image/avif" imagesrcset="${imageSrcSet}" imagesizes="${escape(imageSizes)}" fetchpriority="high">`);
  }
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
  // A prerendered page already has these tags; only navigation replaces them.
  if (firstLoad) {
    firstLoad = false;
    if (document.head.querySelector('[data-head]')) return;
  }
  document.head.querySelectorAll('[data-head]').forEach(element => element.remove());
  document.head.insertAdjacentHTML('beforeend', html);
}
