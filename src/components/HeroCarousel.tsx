import { useEffect, useState, useSyncExternalStore } from "react";
import Img from "./Img";

export const heroImage = "/images/carrollton-doctors.jpg";
export const heroSizes = "(min-width: 768px) 742px, 100vw";

const slides = [
  { src: heroImage, alt: "Dr. Donna Thomas-Moses and Dr. Hazeka Kadri outside the Carrollton Periodontics office" },
  { src: "/images/carousel/Moses-031-2000x680.jpeg", alt: "Reception room with a fireplace and armchairs" },
  { src: "/images/carousel/officeNEW-2000x680.jpeg", alt: "The practice building, a white house with a wraparound porch" },
  { src: "/images/carousel/practice-sign.jpeg", alt: "Practice sign at 530 Newnan Street" },
];

function useMediaQuery(query: string) {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(query);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(query).matches,
    () => false,
  );
}

/** Phones show one photo. Larger screens get a slideshow that visitors can pause. */
export default function HeroCarousel() {
  const [index, setIndex] = useState(0);
  const [moved, setMoved] = useState(false);
  const [paused, setPaused] = useState(false);
  const wide = useMediaQuery("(min-width: 768px)");
  const reducedMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const playing = wide && !paused && !reducedMotion;
  const current = wide ? index : 0;

  useEffect(() => {
    if (!playing) return;
    const timer = setInterval(() => {
      setMoved(true);
      setIndex((previous) => (previous + 1) % slides.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [playing]);

  return (
    <div role="group" aria-label="Practice photos" className="relative w-full aspect-[1394/1128] md:aspect-auto md:h-[600px] bg-slate-900 overflow-hidden">
      <div key={current} className={`absolute inset-0 ${moved ? "page-fade" : ""}`}>
        {current === 0 && (
          <div aria-hidden="true" className="absolute inset-0 hidden md:block pointer-events-none">
            <Img src={heroImage} alt="" sizes="480px" className="w-full h-full object-cover scale-110 blur-2xl brightness-50" />
          </div>
        )}
        <Img
          src={slides[current].src}
          alt={slides[current].alt}
          sizes={current === 0 ? heroSizes : "100vw"}
          className={`relative w-full h-full ${current === 0 ? "object-contain" : "object-cover"}`}
          priority
        />
      </div>

      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 hidden md:flex items-center rounded-full bg-black/60 px-2">
        {!reducedMotion && (
          <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? "Play slideshow" : "Pause slideshow"}
            className="grid size-9 place-items-center rounded-full text-white focus-visible:outline-2 focus-visible:outline-white">
            <svg aria-hidden="true" width="14" height="14" viewBox="0 0 14 14" fill="currentColor">
              {paused ? <path d="M3 1l10 6-10 6z" /> : <path d="M2 1h4v12H2zM8 1h4v12H8z" />}
            </svg>
          </button>
        )}
        {slides.map((slide, position) => (
          <button key={slide.src} type="button" onClick={() => { setMoved(true); setIndex(position); setPaused(true); }}
            aria-label={`Show photo ${position + 1} of ${slides.length}`} aria-current={current === position}
            className="grid size-7 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-white">
            <span className={`h-2 rounded-full transition-all ${current === position ? "w-6 bg-white" : "w-2 bg-white/60"}`} />
          </button>
        ))}
      </div>
    </div>
  );
}
