import { images, srcSet } from "../utils/images";

interface Props {
  /** Original path under /images. Run `npm run images` after adding a file. */
  src: string;
  alt: string;
  /** How wide the image is displayed, so the browser can pick the smallest file. */
  sizes: string;
  className?: string;
  /** Use only for the image that is visible when the page opens. */
  priority?: boolean;
  /** Zooms slightly on hover. Its parent needs `overflow-hidden`. */
  zoom?: boolean;
}

/** Serves AVIF or WebP at the right size, with dimensions that prevent layout shift. */
export default function Img({ src, alt, sizes, className, priority = false, zoom = true }: Props) {
  const entry = images[src];
  const image = (
    <img
      src={src}
      alt={alt}
      width={entry?.w}
      height={entry?.h}
      className={zoom ? `photo-zoom ${className ?? ""}` : className}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : undefined}
      decoding={priority ? undefined : "async"}
    />
  );
  if (!entry) return image;
  return (
    <picture className="contents [&>source]:hidden">
      {!entry.a && <source type="image/avif" srcSet={srcSet(entry, "avif")} sizes={sizes} />}
      <source type="image/webp" srcSet={srcSet(entry, "webp")} sizes={sizes} />
      {image}
    </picture>
  );
}
