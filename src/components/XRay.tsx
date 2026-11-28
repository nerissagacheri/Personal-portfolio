"use client";

import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

type Stats = { fps: number; nodes: number; kb: number; requests: number };

/**
 * "Underneath" for the whole site: outlines each component with the file that draws it
 * and reports live figures read from the browser. Alt + X.
 */
export default function XRay() {
  const [on, setOn] = useState(false);
  const [stats, setStats] = useState<Stats>({ fps: 0, nodes: 0, kb: 0, requests: 0 });
  const pathname = usePathname();

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as Element).closest("input, textarea, select, [contenteditable]");
      if (typing || !e.altKey || e.ctrlKey || e.metaKey || e.code !== "KeyX") return;
      e.preventDefault();
      setOn((v) => !v);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, []);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-xray", on);
    if (!on) return;
    let frames = 0;
    let since = performance.now();
    let frame = requestAnimationFrame(function tick(now) {
      frames++;
      if (now - since >= 500) {
        const entries = [
          ...performance.getEntriesByType("navigation"),
          ...performance.getEntriesByType("resource"),
        ] as PerformanceResourceTiming[];
        setStats({
          fps: Math.round((frames * 1000) / (now - since)),
          nodes: document.getElementsByTagName("*").length,
          kb: Math.round(entries.reduce((sum, e) => sum + (e.transferSize || 0), 0) / 1024),
          requests: entries.length,
        });
        frames = 0;
        since = now;
      }
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [on]);

  return (
    <div className="xray">
      {on && (
        <dl className="xray-panel" aria-label="Live page figures">
          {[
            ["route", pathname],
            ["frames per second", stats.fps],
            ["elements", stats.nodes],
            ["requests", stats.requests],
            ["downloaded this visit", `${stats.kb} KB`],
            ["built with", "Next.js, three.js, canvas, AI assistance"],
          ].map(([k, v]) => (
            <div key={k}>
              <dt>{k}</dt>
              <dd>{v}</dd>
            </div>
          ))}
        </dl>
      )}
      <button type="button" className="xray-toggle" aria-pressed={on} onClick={() => setOn(!on)}>
        <span aria-hidden="true">◎</span> X-ray <kbd>Alt X</kbd>
      </button>
    </div>
  );
}
