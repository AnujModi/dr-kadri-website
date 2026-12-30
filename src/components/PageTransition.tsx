import { useLayoutEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";

const isBrowser = typeof window !== "undefined";
const landingPath = isBrowser ? window.location.pathname : "";
// React warns about layout effects while prerendering, where they never run.
const useBrowserLayoutEffect = isBrowser ? useLayoutEffect : () => {};

export default function PageTransition({ children }: { children: ReactNode }) {
  const { key, hash, pathname } = useLocation();

  // Reset after the destination mounts, including lazy-loaded pages.
  useBrowserLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [key, hash]);

  // The landing page must paint immediately, so only later pages fade in.
  return <div className={isBrowser && pathname !== landingPath ? "page-fade" : undefined}>{children}</div>;
}
