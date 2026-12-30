import { useEffect, useRef } from "react";

export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const update = () => {
      const page = document.documentElement;
      const distance = page.scrollHeight - window.innerHeight;
      bar.current!.style.transform = `scaleX(${distance > 0 ? Math.min(window.scrollY / distance, 1) : 0})`;
    };
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return <div ref={bar} aria-hidden="true" style={{ transform: "scaleX(0)" }} className="fixed top-0 left-0 right-0 h-1 bg-black origin-left z-[60] transition-transform duration-300 ease-out" />;
}
