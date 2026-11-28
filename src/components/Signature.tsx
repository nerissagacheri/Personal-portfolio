import type { CSSProperties } from "react";

/** A hand-drawn "nega" that writes itself when it scrolls into view. */
const STROKES = [
  "M16 92C24 78 32 60 36 52C38 64 36 80 34 92C42 70 58 50 68 54C78 59 62 88 74 91C82 93 92 84 100 74",
  "M100 74C116 76 136 66 132 57C126 47 108 58 106 74C104 94 128 98 150 80",
  "M192 60C182 48 160 60 156 76C153 94 174 94 188 66L194 54C188 82 180 108 164 122C148 134 140 118 162 104C176 95 192 90 206 78",
  "M250 62C240 48 216 62 212 78C209 96 232 94 246 70L252 56C246 72 238 90 250 91C262 92 280 74 306 58",
];

export default function Signature({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 320 140" className={`signature ${className ?? ""}`} role="img" aria-label="Signed, Nega">
      {STROKES.map((d, i) => (
        <path
          key={d}
          d={d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="3.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          style={{ "--delay": `${i * 350}ms` } as CSSProperties}
        />
      ))}
    </svg>
  );
}
