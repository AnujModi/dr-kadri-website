import { useLayoutEffect, type ReactNode } from "react";
import { useLocation } from "react-router-dom";
import Enter from "./Enter";

const isBrowser = typeof window !== "undefined";
// React warns about layout effects while prerendering, where they never run.
const useBrowserLayoutEffect = isBrowser ? useLayoutEffect : () => {};

export default function PageTransition({ children }: { children: ReactNode }) {
  const { key, hash } = useLocation();

  // Reset after the destination mounts, including lazy-loaded pages.
  useBrowserLayoutEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [key, hash]);

  return <Enter animation="page-fade">{children}</Enter>;
}
