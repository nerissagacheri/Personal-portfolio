"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useMemo, useRef, type RefObject } from "react";
import * as THREE from "three";
import { buildField, TINTS } from "./shapes";

const vertex = /* glsl */ `
  uniform float uProgress;
  uniform float uIntro;
  uniform float uTime;
  uniform float uSize;
  uniform vec2 uPointer;
  uniform float uPointerForce;
  uniform vec3 uColors[5];

  attribute vec3 aForm1;
  attribute vec3 aForm2;
  attribute vec3 aForm3;
  attribute vec3 aForm4;
  attribute vec4 aTintA;
  attribute float aTintB;
  attribute float aSeed;

  varying vec3 vColor;
  varying float vAlpha;

  // Each point leaves for the next form at a slightly different moment.
  float stage(float index) {
    float t = clamp((uProgress - index) * 1.45 - aSeed * 0.45, 0.0, 1.0);
    return t * t * (3.0 - 2.0 * t);
  }

  vec3 tint(float code) { return uColors[int(code + 0.5)]; }

  void main() {
    float s0 = stage(0.0), s1 = stage(1.0), s2 = stage(2.0), s3 = stage(3.0);

    vec3 p = position;
    p = mix(p, aForm1, s0);
    p = mix(p, aForm2, s1);
    p = mix(p, aForm3, s2);
    p = mix(p, aForm4, s3);

    vec3 c = tint(aTintA.x);
    c = mix(c, tint(aTintA.y), s0);
    c = mix(c, tint(aTintA.z), s1);
    c = mix(c, tint(aTintA.w), s2);
    c = mix(c, tint(aTintB), s3);

    // Turbulence only while a point is in flight.
    float flight = sin(s0 * 3.14159) + sin(s1 * 3.14159) + sin(s2 * 3.14159) + sin(s3 * 3.14159);
    float phase = aSeed * 31.4;
    p += flight * 0.45 * vec3(sin(phase + p.y * 2.0), cos(phase * 1.3 + p.z * 2.0), sin(phase * 0.7 + p.x * 2.0));

    // Quiet drift.
    p += 0.018 * vec3(sin(uTime * 0.8 + phase), cos(uTime * 0.65 + phase * 2.0), sin(uTime * 0.5 + phase * 3.0));

    // Gathering on arrival.
    float gather = 1.0 - uIntro;
    p += gather * gather * 5.0 * vec3(sin(phase * 3.1), cos(phase * 5.7), sin(phase * 7.3));

    // The pointer parts the field.
    vec2 away = p.xy - uPointer;
    float push = uPointerForce * (1.0 - smoothstep(0.0, 0.85, length(away)));
    p.xy += normalize(away + 0.0001) * push * 0.32;
    p.z += push * 0.25;
    c = mix(c, uColors[1], push * 0.7);

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    gl_PointSize = uSize * (0.55 + aSeed * 0.9) / -mv.z;

    vColor = c;
    // Points on the far side recede.
    vAlpha = uIntro * clamp(0.85 + p.z * 0.2, 0.22, 1.0);
  }
`;

const fragment = /* glsl */ `
  varying vec3 vColor;
  varying float vAlpha;
  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = (1.0 - smoothstep(0.18, 0.5, d)) * vAlpha;
    if (a < 0.02) discard;
    gl_FragColor = vec4(vColor, a);
  }
`;

type Shared = {
  /** Target position along the story, 0..4. Written by the scroll handler. */
  target: RefObject<number>;
  /** Wakes the render loop. */
  wake: RefObject<(() => void) | null>;
};

/** Seconds of drift after the last interaction before rendering stops. */
const IDLE_AFTER = 4.5;

function Points({ target, wake, count }: Shared & { count: number }) {
  const group = useRef<THREE.Group>(null);
  const material = useRef<THREE.ShaderMaterial>(null);
  const { invalidate, viewport, size, gl } = useThree();
  const live = useRef({ lastActive: 0, visible: true, px: 0, py: 0, force: 0, time: 0 });

  const geometry = useMemo(() => {
    const field = buildField(count);
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.BufferAttribute(field.positions[0], 3));
    for (let f = 1; f < 5; f++) g.setAttribute(`aForm${f}`, new THREE.BufferAttribute(field.positions[f], 3));
    const a = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) for (let f = 0; f < 4; f++) a[i * 4 + f] = field.tints[f][i];
    g.setAttribute("aTintA", new THREE.BufferAttribute(a, 4));
    g.setAttribute("aTintB", new THREE.BufferAttribute(field.tints[4], 1));
    g.setAttribute("aSeed", new THREE.BufferAttribute(field.seeds, 1));
    return g;
  }, [count]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const uniforms = useMemo(
    () => ({
      uProgress: { value: 0 },
      uIntro: { value: 0 },
      uTime: { value: 0 },
      uSize: { value: 30 },
      uPointer: { value: new THREE.Vector2(99, 99) },
      uPointerForce: { value: 0 },
      // Colours are written straight to the screen, so skip colour-space conversion.
      uColors: { value: TINTS.map((hex) => new THREE.Color().setStyle(hex, THREE.LinearSRGBColorSpace)) },
    }),
    [],
  );

  useEffect(() => {
    const state = live.current;
    const stir = () => {
      state.lastActive = performance.now();
      if (state.visible && !document.hidden) invalidate();
    };
    const move = (e: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      state.px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      state.py = -(((e.clientY - rect.top) / rect.height) * 2 - 1);
      state.force = 1;
      stir();
    };
    const leave = () => {
      state.force = 0;
      stir();
    };
    const touchEnd = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") leave();
    };
    const observer = new IntersectionObserver(([entry]) => {
      state.visible = entry.isIntersecting;
      if (entry.isIntersecting) stir();
    });
    observer.observe(gl.domElement);
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", move, { passive: true });
    window.addEventListener("pointerup", touchEnd);
    window.addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("scroll", stir, { passive: true });
    document.addEventListener("visibilitychange", stir);
    wake.current = stir;
    stir();
    return () => {
      observer.disconnect();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", move);
      window.removeEventListener("pointerup", touchEnd);
      window.removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("scroll", stir);
      document.removeEventListener("visibilitychange", stir);
      wake.current = null;
    };
  }, [gl, invalidate, wake]);

  const wide = size.width >= 900;
  const scale = wide
    ? Math.min(1, (viewport.width * 0.48) / 5.2, (viewport.height * 0.8) / 4.4)
    : Math.min(1, (viewport.width * 0.96) / 4.9, (viewport.height * 0.42) / 4.2);
  const offsetX = wide ? viewport.width * 0.22 : 0;
  const offsetY = wide ? 0 : viewport.height * 0.22;

  useFrame((_, rawDelta) => {
    const m = material.current;
    const g = group.current;
    if (!m || !g) return;
    const state = live.current;
    const delta = Math.min(rawDelta, 1 / 30);
    const u = m.uniforms;

    state.time += delta;
    u.uTime.value = state.time;
    u.uIntro.value = Math.min(1, u.uIntro.value + delta / 1.8);
    u.uProgress.value = THREE.MathUtils.damp(u.uProgress.value, target.current, 5, delta);
    u.uSize.value = (wide ? 34 : 24) * gl.getPixelRatio() * Math.max(0.7, scale);

    // Pointer position converted into the field's local plane.
    const localX = (state.px * viewport.width * 0.5 - offsetX) / scale;
    const localY = (state.py * viewport.height * 0.5 - offsetY) / scale;
    const pointer = u.uPointer.value as THREE.Vector2;
    if (state.force > 0 && pointer.x > 90) pointer.set(localX, localY);
    else if (pointer.x < 90) {
      pointer.set(THREE.MathUtils.damp(pointer.x, localX, 10, delta), THREE.MathUtils.damp(pointer.y, localY, 10, delta));
    }
    u.uPointerForce.value = THREE.MathUtils.damp(u.uPointerForce.value, state.force, 4, delta);

    // The first form turns freely; later forms settle to face the reader.
    const free = Math.max(0, 1 - u.uProgress.value);
    const turnY = state.px * 0.22 + Math.sin(state.time * 0.25) * 0.12 + free * Math.sin(state.time * 0.13) * 0.6;
    g.rotation.y = THREE.MathUtils.damp(g.rotation.y, turnY, 3, delta);
    g.rotation.x = THREE.MathUtils.damp(g.rotation.x, -state.py * 0.12, 3, delta);

    const settling = u.uIntro.value < 1 || Math.abs(u.uProgress.value - target.current) > 0.001;
    const idle = (performance.now() - state.lastActive) / 1000;
    if (state.visible && !document.hidden && (settling || idle < IDLE_AFTER)) invalidate();
  });

  return (
    <group ref={group} position={[offsetX, offsetY, 0]} scale={scale}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={material}
          uniforms={uniforms}
          vertexShader={vertex}
          fragmentShader={fragment}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

export default function MorphField({ target, wake, onLost }: Shared & { onLost: () => void }) {
  // This component only ever renders in the browser.
  const small = window.innerWidth < 900 || (navigator.hardwareConcurrency ?? 8) <= 4;
  return (
    <Canvas
      frameloop="demand"
      dpr={[1, small ? 1.5 : 1.75]}
      camera={{ position: [0, 0, 7], fov: 42 }}
      gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
      onCreated={({ gl }) => gl.domElement.addEventListener("webglcontextlost", onLost, { once: true })}
      aria-hidden="true"
    >
      <Points target={target} wake={wake} count={small ? 7000 : 18000} />
    </Canvas>
  );
}
