import { startTransition, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

const EXIT_MS = 300; // Matches the exit transitions in index.css
const ANIMATED = "(prefers-reduced-motion: no-preference) and (min-width: 768px)";
const sectionPages = /^\/(patient-info|periodontal-disease|non-surgical-procedures|surgical-procedures|referring-doctors)(?=\/|$)/;

/** Pages in one section share a key, so the sidebar stays put between them. */
const pageKey = (pathname: string) => pathname.match(sectionPages)?.[0] ?? pathname;

/** Keeps the old page on screen while it animates out, then shows the new one. */
export function usePageExit() {
  const location = useLocation();
  const [shown, setShown] = useState(location);
  const leaving = location.pathname !== shown.pathname;

  useEffect(() => {
    if (!leaving) return;
    const wait = window.matchMedia(ANIMATED).matches ? EXIT_MS : 0;
    const timer = setTimeout(() => startTransition(() => setShown(location)), wait);
    return () => clearTimeout(timer);
  }, [leaving, location]);

  const exit = pageKey(location.pathname) === pageKey(shown.pathname) ? "section" : "page";
  return {
    location: leaving ? shown : location,
    pageKey: pageKey(shown.pathname),
    leaving: leaving ? exit : undefined,
  };
}
