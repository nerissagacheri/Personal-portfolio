"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const NAMES: Record<string, string> = {
  "/": "Home",
  "/about": "About",
  "/work": "Work",
  "/engineering": "Engineering",
  "/vision": "Vision",
  "/contact": "Contact",
};
const COVER_MS = 480;

/**
 * Page changes: three bands cover the old page, the route changes behind them, then they lift.
 * Modified clicks, new tabs, anchors and reduced motion are left to the browser.
 */
export default function Transitions() {
  const router = useRouter();
  const pathname = usePathname();
  const [state, setState] = useState<{ phase: "idle" | "cover" | "lift"; to: string }>({ phase: "idle", to: "" });
  const busy = useRef(false);
  const [seen, setSeen] = useState(pathname);

  // The new route has rendered: lift the bands.
  if (seen !== pathname) {
    setSeen(pathname);
    if (state.phase === "cover") setState({ phase: "lift", to: state.to });
  }

  useEffect(() => {
    let timer = 0;
    let rescue = 0;
    const click = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element).closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target === "_blank" || a.hasAttribute("download")) return;
      const url = new URL(a.href);
      if (url.origin !== location.origin || url.pathname === location.pathname) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      e.preventDefault();
      if (busy.current) return;
      busy.current = true;
      const name = NAMES[url.pathname] ?? a.dataset.title ?? "Case study";
      setState({ phase: "cover", to: name });
      timer = window.setTimeout(() => router.push(url.pathname + url.search + url.hash), COVER_MS);
      // Never leave the page covered, whatever happens to the navigation.
      rescue = window.setTimeout(() => setState((s) => (s.phase === "cover" ? { ...s, phase: "lift" } : s)), 5000);
    };
    // Capture phase: this runs before the framework's own link handler.
    document.addEventListener("click", click, true);
    return () => {
      document.removeEventListener("click", click, true);
      window.clearTimeout(timer);
      window.clearTimeout(rescue);
    };
  }, [router]);

  useEffect(() => {
    if (state.phase !== "lift") return;
    const timer = window.setTimeout(() => {
      busy.current = false;
      setState({ phase: "idle", to: "" });
    }, 750);
    return () => window.clearTimeout(timer);
  }, [state.phase]);

  return (
    <div className="bands" data-phase={state.phase} aria-hidden="true">
      <i />
      <i />
      <i>
        <span>{state.to}</span>
      </i>
    </div>
  );
}
