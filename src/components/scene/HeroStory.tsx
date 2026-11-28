"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { Component, useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { FORMS } from "./shapes";
import StaticField from "./StaticField";

const MorphField = dynamic(() => import("./MorphField"), { ssr: false });

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

let webgl: boolean | undefined;
function supportsWebGL() {
  if (webgl === undefined) {
    try {
      const gl = document.createElement("canvas").getContext("webgl2");
      webgl = Boolean(gl);
      gl?.getExtension("WEBGL_lose_context")?.loseContext();
    } catch {
      webgl = false;
    }
  }
  return webgl;
}

const REDUCED = "(prefers-reduced-motion: reduce)";
const subscribe = (change: () => void) => {
  const query = window.matchMedia(REDUCED);
  query.addEventListener("change", change);
  return () => query.removeEventListener("change", change);
};
const sceneMode = () => (!window.matchMedia(REDUCED).matches && supportsWebGL() ? "webgl" : "static");

const chapters = [
  {
    label: "00 / An evolving mind",
    title: "Watch how my thinking changes.",
    body: "From the things on a screen, to the systems behind them, to the people they serve. Keep scrolling.",
    link: { href: "/about", text: "My story" },
  },
  {
    label: "01 / Interface",
    title: "It starts with something you can touch.",
    body: "Websites that schools, a summit, a forex bureau and a health organisation put in front of real people. Made to be clear on a small phone and honest in their forms.",
    link: { href: "/work", text: "Open the work" },
  },
  {
    label: "02 / System",
    title: "Behind every button, a conversation.",
    body: "APIs, databases, queues and payment callbacks. I want to know who is asking, who answers, and what is written down in between.",
    link: { href: "/engineering#ticket", text: "Follow one ticket" },
  },
  {
    label: "03 / Architecture",
    title: "Then the question changes. What if it fails?",
    body: "A confirmation arrives twice. A worker dies halfway. A gate loses signal. Architecture is deciding, in advance, what stays true.",
    link: { href: "/engineering", text: "How I think" },
  },
  {
    label: "04 / Impact",
    title: "Close to home is a very big place.",
    body: "I build from Nairobi, and I want my engineering to answer problems here: money that moves by phone, patchy networks, a living environment.",
    link: { href: "/vision", text: "Beyond code" },
  },
];

export default function HeroStory() {
  const section = useRef<HTMLElement>(null);
  const target = useRef(0);
  const wake = useRef<(() => void) | null>(null);
  const preferred = useSyncExternalStore(subscribe, sceneMode, () => "pending");
  const [lost, setLost] = useState(false);
  const [active, setActive] = useState(0);
  const mode = lost ? "static" : preferred;

  useEffect(() => {
    const onScroll = () => {
      const el = section.current;
      const stage = el?.firstElementChild as HTMLElement | null;
      if (!el || !stage) return;
      const x = Math.min(FORMS - 1, Math.max(0, -el.getBoundingClientRect().top / stage.offsetHeight));
      // Each form holds for a while, then hands over to the next.
      const base = Math.floor(x);
      target.current = base + Math.min(1, Math.max(0, (x - base - 0.15) / 0.7));
      setActive(Math.round(x));
      wake.current?.();
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  const still = <StaticField form={active} />;

  return (
    <section ref={section} className="story t-ink" aria-label="How my thinking evolves" data-src="components/scene/HeroStory.tsx + MorphField.tsx (GLSL)">
      <div className="story-stage">
        <div className="story-scene" data-scene={mode}>
          {mode === "static" && still}
          {mode === "webgl" && (
            <SceneBoundary fallback={still}>
              <MorphField target={target} wake={wake} onLost={() => setLost(true)} />
            </SceneBoundary>
          )}
        </div>
        <div className="story-index" aria-hidden="true">
          {Array.from({ length: FORMS }, (_, i) => (
            <i key={i} data-on={i === active} />
          ))}
        </div>
      </div>

      <div className="story-chapters">
        {chapters.map((c) => (
          <div className="chapter" key={c.label}>
            <div className="wrap">
              <div className="chapter-body">
                <p className="label mb-4 !text-accent">{c.label}</p>
                <h2 className="h2">{c.title}</h2>
                <p className="mt-5 text-muted">{c.body}</p>
                <p className="mt-6">
                  <Link href={c.link.href} className="link label !text-fg">
                    {c.link.text} →
                  </Link>
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
