import manifest from "../data/imageManifest.json";

interface Entry { n: string; w: number; h: number; s: number[]; a?: number }
export const images = manifest as Record<string, Entry>;
const file = (entry: Entry, width: number, type: string) => `/images/opt/${entry.n}-${width}.${type}`;
export const srcSet = (entry: Entry, type: string) => entry.s.map(width => `${file(entry, width, type)} ${width}w`).join(", ");

export function preloadFor(src: string, sizes: string) {
  const entry = images[src];
  return { imageSrcSet: srcSet(entry, "avif"), imageSizes: sizes };
}
