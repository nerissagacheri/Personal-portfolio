"use client";

import { useEffect, useRef } from "react";

const SOURCE =
  "update quotas set held = held + qty where capacity - sold - held >= qty returning id; insert into outbox; for update skip locked; sign(payload, key); ";

/** The portrait redrawn from lines of code: brighter skin and cloth make heavier characters. */
export default function CodePortrait() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const img = new window.Image();
    let cancelled = false;
    img.onload = () => {
      if (cancelled) return;
      const cell = 7;
      const cols = Math.floor(canvas.width / cell);
      const rows = Math.floor(canvas.height / cell);
      const small = document.createElement("canvas");
      small.width = cols;
      small.height = rows;
      const s = small.getContext("2d", { willReadFrequently: true });
      if (!s) return;
      s.drawImage(img, 0, 0, cols, rows);
      const data = s.getImageData(0, 0, cols, rows).data;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      // A faint print of the photograph keeps the face readable behind the characters.
      ctx.filter = "grayscale(1) contrast(1.4)";
      ctx.globalAlpha = 0.42;
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      ctx.filter = "none";
      ctx.globalAlpha = 1;
      ctx.font = `700 ${cell + 2}px monospace`;
      ctx.textBaseline = "top";
      const lum = (x: number, y: number) => {
        const i = (Math.min(rows - 1, Math.max(0, y)) * cols + Math.min(cols - 1, Math.max(0, x))) * 4;
        return ((data[i] * 0.3 + data[i + 1] * 0.59 + data[i + 2] * 0.11) / 255) * (data[i + 3] / 255);
      };
      let n = 0;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          if (data[(y * cols + x) * 4 + 3] < 120) continue;
          // Tone gives the volume, the change between neighbours draws eyes, smile and seams.
          const edge = Math.abs(lum(x + 1, y) - lum(x - 1, y)) + Math.abs(lum(x, y + 1) - lum(x, y - 1));
          const alpha = Math.min(1, 0.06 + Math.pow(lum(x, y), 1.6) * 0.75 + edge * 1.8);
          ctx.fillStyle = `rgba(204,255,77,${alpha.toFixed(2)})`;
          ctx.fillText(SOURCE[n++ % SOURCE.length], x * cell, y * cell);
        }
      }
    };
    img.src = "/images/nega-cutout.webp";
    return () => {
      cancelled = true;
    };
  }, []);

  return <canvas ref={ref} width={840} height={1250} />;
}
