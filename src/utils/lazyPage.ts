import { lazy, type ComponentType } from "react";

/**
 * Loads a page's script on demand. A script can be missing for a moment during
 * an upload, or for good in a tab opened before it. Reloading then shows the
 * prerendered page; if the script still fails, that page simply stays readable.
 */
export function lazyPage(load: () => Promise<{ default: ComponentType }>) {
  return lazy(() => load().catch(() => {
    const path = window.location.pathname;
    try {
      const last = JSON.parse(sessionStorage.getItem("page-reload") ?? "{}");
      if (last.path !== path || Date.now() - last.time > 30_000) {
        sessionStorage.setItem("page-reload", JSON.stringify({ path, time: Date.now() }));
        window.location.reload();
      }
    } catch {
      // Without session storage a reload could repeat forever, so stay put.
    }
    return new Promise<never>(() => {});
  }));
}
