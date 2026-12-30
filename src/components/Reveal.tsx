import { useEffect, useRef, type ReactNode } from "react";

interface Props {
  children: ReactNode;
  width?: "fit-content" | "100%";
  /** Extra seconds to wait, for items that rise one after another. */
  delay?: number;
}

/** Content rises into place the first time it is seen. The motion is CSS (see index.css), so it also works without JavaScript. */
export default function Reveal({ children, width = "fit-content", delay = 0 }: Props) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current!;
    const observer = new IntersectionObserver(([entry]) => {
      // Hold anything below the screen, and play it when it is scrolled to.
      element.toggleAttribute("data-waiting", !entry.isIntersecting);
      if (entry.isIntersecting) observer.disconnect();
    });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={box} className="reveal max-w-full" style={{ width }}>
      <div style={delay ? { animationDelay: `${0.25 + delay}s` } : undefined}>{children}</div>
    </div>
  );
}
