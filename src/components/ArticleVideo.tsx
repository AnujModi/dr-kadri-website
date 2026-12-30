import { useEffect, useRef } from "react";

interface Props {
  src: string;
  title: string;
  poster?: string;
}

/** Plays once, without sound, when it scrolls into view. Nothing but its details download before that. */
export default function ArticleVideo({ src, title, poster }: Props) {
  const video = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const element = video.current!;
    const { connection } = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (connection?.saveData || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      // Browsers may refuse to autoplay; the controls still work.
      element.play().catch(() => {});
    }, { threshold: 0.5 });
    observer.observe(element);
    return () => observer.disconnect();
  }, [src]);

  return (
    <video ref={video} src={src} poster={poster} aria-label={title} controls muted playsInline preload="metadata" className="w-full h-full object-cover">
      Your browser does not support the video tag.
    </video>
  );
}
