import { useEffect, useRef } from "react";

interface Turnstile {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  remove(id: string): void;
}
declare global {
  interface Window { turnstile?: Turnstile }
}

const scriptUrl = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let loading: Promise<Turnstile> | undefined;

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  loading ??= new Promise<Turnstile>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = scriptUrl;
    script.onload = () => resolve(window.turnstile!);
    script.onerror = () => { loading = undefined; script.remove(); reject(new Error("Turnstile did not load")); };
    document.head.append(script);
  });
  return loading;
}

/**
 * Cloudflare's free check that a person is filling in the form. It adds a hidden
 * one-time code to the form. The form service verifies that code with Cloudflare,
 * so skipping this page does not get around it. Change `key` for a new code.
 */
export default function HumanCheck({ siteKey }: { siteKey: string }) {
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = box.current!;
    let widget: string | undefined;
    let gone = false;
    // Load only when the form is near, so it never slows the rest of the page.
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      loadTurnstile().then(turnstile => {
        if (!gone) widget = turnstile.render(element, { sitekey: siteKey, action: "appointment", theme: "light", size: "flexible" });
      }).catch(() => { /* Submitting explains how to reach the office. */ });
    }, { rootMargin: "300px" });
    observer.observe(element);
    return () => {
      gone = true;
      observer.disconnect();
      if (widget) window.turnstile?.remove(widget);
    };
  }, [siteKey]);

  return <div ref={box} className="min-h-[65px] max-w-sm" />;
}
