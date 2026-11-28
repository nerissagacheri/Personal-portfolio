"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import CodePortrait from "./CodePortrait";

/** Facts that live under the surface. Each comes from a repository this site describes. */
const UNDER = [
  { text: "where capacity - sold - held >= qty", x: "6%", y: "30%" },
  { text: "for update skip locked", x: "66%", y: "27%" },
  { text: "status in ('pending', 'needs_review')", x: "58%", y: "52%" },
  { text: "insert into outbox …", x: "9%", y: "55%" },
  { text: "sign(payload, ed25519)", x: "71%", y: "69%" },
  { text: "jobId = ob-<row>-<name>", x: "24%", y: "42%" },
];

/**
 * The first screen has two layers: what you see, and what is underneath it.
 * A lens follows the pointer (or drifts on its own) and shows the second through the first.
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [full, setFull] = useState(false);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let visible = true;
    let touched = -1e9;
    const target = { x: 0.7, y: 0.42 };
    const now = { x: 0.7, y: 0.42, r: 0 };
    const paint = () => {
      el.style.setProperty("--x", `${(now.x * 100).toFixed(2)}%`);
      el.style.setProperty("--y", `${(now.y * 100).toFixed(2)}%`);
      el.style.setProperty("--r", `${now.r.toFixed(1)}px`);
    };
    const started = performance.now();
    const radius = () => Math.min(190, Math.max(80, el.clientWidth * 0.12));
    if (reduced) {
      now.r = radius();
      paint();
    }
    const tick = (time: number) => {
      const idle = time - touched;
      // Left alone, the lens wanders for a few seconds and then rests.
      if (idle > 1500 && time - started < 4800) {
        target.x = 0.5 + 0.24 * Math.cos(time / 1700);
        target.y = 0.45 + 0.2 * Math.sin(time / 1150);
      }
      now.x += (target.x - now.x) * 0.12;
      now.y += (target.y - now.y) * 0.12;
      now.r += ((time > 700 ? radius() : 0) - now.r) * 0.08;
      paint();
      const moving = Math.abs(target.x - now.x) + Math.abs(target.y - now.y) > 0.001 || Math.abs(radius() - now.r) > 0.5;
      frame = visible && (moving || time - started < 4800 || idle < 1000) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (!frame && visible && !reduced) frame = requestAnimationFrame(tick);
    };
    const move = (e: PointerEvent) => {
      const box = el.getBoundingClientRect();
      target.x = (e.clientX - box.left) / box.width;
      target.y = (e.clientY - box.top) / box.height;
      touched = performance.now();
      if (reduced) {
        now.x = target.x;
        now.y = target.y;
        paint();
      } else wake();
    };
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      wake();
    });
    io.observe(el);
    el.addEventListener("pointermove", move, { passive: true });
    el.addEventListener("pointerdown", move, { passive: true });
    wake();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerdown", move);
    };
  }, []);

  return (
    <section ref={root} className="hero" data-full={full} data-src="components/hero/Hero.tsx" aria-labelledby="hero-title">
      {/* Surface */}
      <div className="hero-layer hero-surface">
        <Name />
        <div className="hero-portrait">
          <Image
            src="/images/nega-cutout.webp"
            alt="Nerissa Gacheri, laughing, in a denim jacket"
            width={840}
            height={1250}
            preload
            sizes="(min-width: 900px) 42vw, 90vw"
          />
        </div>
      </div>

      {/* Underneath */}
      <div className="hero-layer hero-under" aria-hidden="true">
        <Name />
        <div className="hero-portrait">
          <CodePortrait />
        </div>
        {UNDER.map((u) => (
          <code key={u.text} style={{ left: u.x, top: u.y }}>
            {u.text}
          </code>
        ))}
      </div>

      <div className="hero-copy">
        <div>
          <h1 id="hero-title">
            <span className="sr-only">Nerissa Gacheri, software developer in Nairobi. </span>
            <span className="rise">I build what you see.</span>
            <span className="rise em" style={{ animationDelay: "120ms" }}>
              Then I look underneath.
            </span>
          </h1>
          <p className="hero-role">Software developer and Computer Science student in Nairobi</p>
        </div>
        <div className="hero-proof">
          <Link href="/work/allset" className="hero-ticket">
            <span>AllSet ticketing · in development</span>
            <strong>Primary contributor</strong>
            <span>187 of 232 commits</span>
          </Link>
          <div className="hero-actions">
            <a href="#break" className="btn btn-solid">
              Break my payment system ↓
            </a>
            <button type="button" className="btn" aria-pressed={full} onClick={() => setFull(!full)}>
              {full ? "Back to the surface" : "Look underneath"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Her first name, set to run exactly from edge to edge. */
function Name() {
  return (
    <svg className="hero-name" viewBox="0 0 1000 262" aria-hidden="true" focusable="false">
      <text x="0" y="252" textLength="1000" lengthAdjust="spacingAndGlyphs">
        NERISSA
      </text>
    </svg>
  );
}
