"use client";

import { useMemo } from "react";
import { buildForm, TINTS } from "./shapes";

/** Still, vector version of the 3D scene for reduced motion and for devices without WebGL. */
export default function StaticField({ form }: { form: number }) {
  const points = useMemo(() => buildForm(form, 2600), [form]);
  return (
    <svg
      viewBox="-3 -2.8 6 5.6"
      preserveAspectRatio="xMidYMid meet"
      aria-hidden="true"
      className="absolute left-0 top-[8%] h-[40%] w-full min-[900px]:left-[48%] min-[900px]:top-[10%] min-[900px]:h-[80%] min-[900px]:w-[50%]"
    >
      {points.map(({ p, t }, i) => (
        <circle
          key={i}
          cx={p[0].toFixed(3)}
          cy={(-p[1]).toFixed(3)}
          r={0.022}
          fill={TINTS[t]}
          opacity={Math.max(0.2, Math.min(1, 0.8 + p[2] * 0.25)).toFixed(2)}
        />
      ))}
    </svg>
  );
}
