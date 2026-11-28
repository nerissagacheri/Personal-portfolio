"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { ALL_OFF, ALL_ON, simulate, type Buyer, type Defences, type Outcome } from "./sim";

const BUYERS = 600;
const SEATS = 420;
const STATIONS = ["Hold seat", "Queue", "Payment", "Confirm", "Gate"];

const COLOURS: Record<Outcome, string> = {
  ok: "#ccff4d",
  soldOut: "#6f66a8",
  oversold: "#ff5a1f",
  stranded: "#ff3d71",
  promptedTwice: "#ffb3d1",
  ticketedTwice: "#ffd23f",
};

const SWITCHES: { key: keyof Defences; name: string; stops: Outcome; failure: string }[] = [
  { key: "atomicHold", name: "Atomic seat hold", stops: "oversold", failure: "Seats oversold" },
  { key: "outbox", name: "Transactional outbox", stops: "stranded", failure: "Orders never asked to pay" },
  { key: "jobIds", name: "Idempotent job ids", stops: "promptedTwice", failure: "Buyers prompted twice" },
  { key: "guardedConfirm", name: "Guarded confirm", stops: "ticketedTwice", failure: "Duplicate tickets" },
];

/** Seconds for one buyer to cross the pipeline, and over how long they arrive. */
const CROSSING = 1.8;
const ARRIVALS = 2.1;

function draw(ctx: CanvasRenderingContext2D, w: number, h: number, buyers: Buyer[], time: number) {
  ctx.clearRect(0, 0, w, h);
  const lane = h * 0.36;
  const floor = h - 6;
  const x = (station: number) => w * (0.08 + station * 0.21);
  const size = w < 600 ? 2.5 : 5;

  ctx.lineWidth = 1;
  ctx.strokeStyle = "rgba(255,245,233,0.22)";
  ctx.beginPath();
  ctx.moveTo(0, lane);
  ctx.lineTo(w, lane);
  for (let s = 0; s < STATIONS.length; s++) {
    ctx.moveTo(x(s), lane - h * 0.24);
    ctx.lineTo(x(s), lane + h * 0.1);
  }
  ctx.stroke();

  const piles = new Array<number>(STATIONS.length).fill(0);
  const perRow = Math.max(6, Math.floor((w * 0.16) / (size + 1)));
  buyers.forEach((b, i) => {
    const t = (time - (i / buyers.length) * ARRIVALS) / CROSSING;
    const stop = x(b.station) / w;
    // The pile position is counted for every buyer, arrived or not, so it never jumps.
    const slot = piles[b.station]++;
    if (t <= 0) return;
    const spread = ((i * 37) % 23) / 23 - 0.5;
    const along = Math.min(t, stop);
    let px = along * w;
    let py = lane + spread * h * 0.16 + Math.sin(t * 14 + i) * 1.5;
    ctx.globalAlpha = 1;
    if (t > stop) {
      // Leave the line and stack under the station where this buyer's night ended.
      const fall = Math.min(1, (t - stop) * 2.4);
      const tx = x(b.station) - (perRow * (size + 1)) / 2 + (slot % perRow) * (size + 1);
      const ty = floor - Math.floor(slot / perRow) * (size + 1);
      px += (tx - px) * fall;
      py += (ty - py) * fall * fall;
    }
    // Colour appears at the moment of failure; until then every buyer looks the same.
    ctx.fillStyle = b.outcome !== "ok" && t < stop ? "#fff5e9" : COLOURS[b.outcome];
    ctx.fillRect(px - size / 2, py - size / 2, size, size);
  });
}

export default function ChaosMachine() {
  const [defences, setDefences] = useState<Defences>(ALL_ON);
  const [hostility, setHostility] = useState(0.8);
  const [seed, setSeed] = useState(11);
  const [settled, setSettled] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);

  const result = useMemo(
    () => simulate({ buyers: BUYERS, seats: SEATS, hostility, seed, defences }),
    [defences, hostility, seed],
  );

  useEffect(() => {
    const el = canvas.current;
    const ctx = el?.getContext("2d");
    if (!el || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const end = ARRIVALS + CROSSING * 1.6;
    let frame = 0;
    let time = reduced ? end : 0;
    let last = 0;
    let visible = false;
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      el.width = Math.round(el.clientWidth * dpr);
      el.height = Math.round(el.clientHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw(ctx, el.clientWidth, el.clientHeight, result.buyers, time);
    };
    const tick = (now: number) => {
      time += Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      draw(ctx, el.clientWidth, el.clientHeight, result.buyers, time);
      if (time < end && visible) frame = requestAnimationFrame(tick);
      else {
        frame = 0;
        if (time >= end) setSettled(true);
      }
    };
    // The night only plays while somebody can see it.
    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      last = 0;
      if (visible && !frame && time < end) frame = requestAnimationFrame(tick);
    }, { threshold: 0.25 });
    io.observe(el);
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      ro.disconnect();
    };
  }, [result]);

  const change = (next: () => void) => {
    setSettled(false);
    next();
  };
  const verdict =
    result.broken === 0
      ? `${result.counts.ok} tickets sold, ${result.counts.soldOut} politely refused. Nobody let down.`
      : `${result.broken} of ${BUYERS} buyers let down.`;
  const allOff = SWITCHES.every((s) => !defences[s.key]);

  return (
    <div className="chaos" data-src="components/chaos/ChaosMachine.tsx" data-broken={result.broken}>
      <p className="chaos-verdict" role="status" data-bad={result.broken > 0}>
        {verdict}
      </p>

      <div className="chaos-stage">
        <canvas ref={canvas} aria-hidden="true" />
        <ol className="chaos-stations" aria-hidden="true">
          {STATIONS.map((s, i) => (
            <li key={s} style={{ left: `${8 + i * 21}%` }}>
              {s}
            </li>
          ))}
        </ol>
      </div>

      <fieldset className="chaos-switches">
        <legend className="sr-only">Defences. Switch one off to see what it was preventing.</legend>
        {SWITCHES.map((s) => (
          <button
            key={s.key}
            type="button"
            role="switch"
            aria-checked={defences[s.key]}
            className="switch"
            onClick={() => change(() => setDefences({ ...defences, [s.key]: !defences[s.key] }))}
          >
            <span className="switch-track" aria-hidden="true" />
            <span className="switch-name">{s.name}</span>
            <span className="switch-count" style={{ color: result.counts[s.stops] ? COLOURS[s.stops] : undefined }}>
              <b>{result.counts[s.stops]}</b>{" "}
              {s.key === "jobIds" && !defences.outbox ? "needs the outbox: with no retries, nothing repeats" : s.failure.toLowerCase()}
            </span>
          </button>
        ))}
      </fieldset>

      <div className="chaos-controls">
        <button type="button" className="btn btn-solid" onClick={() => change(() => setDefences(allOff ? ALL_ON : ALL_OFF))}>
          {allOff ? "Restore the defences" : "Remove every defence"}
        </button>
        <button type="button" className="btn" onClick={() => change(() => setSeed(seed + 1))}>
          Run another night
        </button>
        <label className="chaos-range">
          <span>How hostile is the night? {Math.round(hostility * 100)}%</span>
          <input
            type="range"
            min={0}
            max={100}
            step={5}
            value={Math.round(hostility * 100)}
            onChange={(e) => change(() => setHostility(Number(e.target.value) / 100))}
          />
        </label>
      </div>
      <p className="chaos-note" data-settled={settled}>
        {BUYERS} simulated buyers, {SEATS} seats. A teaching model written for this site, with tests; not AllSet&apos;s code
        or live traffic.
      </p>
    </div>
  );
}
