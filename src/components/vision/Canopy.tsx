"use client";

import { useState } from "react";

type Branch = { d: string; depth: number };

/** A deterministic branching tree: the same simple rule, applied again each season. */
function grow(seasons: number) {
  const branches: Branch[] = [];
  const leaves: [string, string][] = [];
  const walk = (x: number, y: number, angle: number, length: number, depth: number) => {
    const x2 = x + Math.cos(angle) * length;
    const y2 = y + Math.sin(angle) * length;
    const bend = angle + 0.18 * Math.sin(depth * 2.3 + angle * 4);
    const mx = x + Math.cos(bend) * length * 0.55;
    const my = y + Math.sin(bend) * length * 0.55;
    branches.push({ d: `M${x.toFixed(1)} ${y.toFixed(1)}Q${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`, depth });
    if (depth >= seasons) {
      leaves.push([x2.toFixed(1), y2.toFixed(1)]);
      return;
    }
    const spread = 0.42 + 0.14 * Math.sin(depth + angle * 3);
    walk(x2, y2, angle - spread, length * 0.79, depth + 1);
    walk(x2, y2, angle + spread * 0.9, length * 0.74, depth + 1);
  };
  walk(300, 560, -Math.PI / 2, 130, 1);
  return { branches, leaves };
}

export default function Canopy() {
  const [seasons, setSeasons] = useState(6);
  const { branches, leaves } = grow(seasons);
  return (
    <figure className="rounded-2xl border border-line p-4 md:p-8">
      <svg
        viewBox="0 0 600 580"
        className="mx-auto w-full max-w-[36rem]"
        role="img"
        aria-label={`A drawing of a tree after ${seasons} seasons of growth`}
      >
        {branches.map((b, i) => (
          <path key={i} d={b.d} fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth={Math.max(0.7, 14 * Math.pow(0.67, b.depth - 1)).toFixed(2)} />
        ))}
        {leaves.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r={Math.max(2.6, 12 - seasons)} fill={i % 7 === 0 ? "var(--accent-2)" : "var(--accent-3)"} opacity="0.85" />
        ))}
        <path d="M120 562H480" stroke="var(--accent)" strokeWidth="2" />
      </svg>
      <figcaption className="mt-4">
        <label className="field">
          <span className="label">Seasons of growth: {seasons}</span>
          <input type="range" min={1} max={9} value={seasons} onChange={(e) => setSeasons(Number(e.target.value))} className="min-h-11 !border-0 accent-[var(--accent)]" />
        </label>
        <p className="label mt-3">
          An illustration: one rule, repeated, grows {leaves.length} {leaves.length === 1 ? "leaf" : "leaves"}.
        </p>
      </figcaption>
    </figure>
  );
}
