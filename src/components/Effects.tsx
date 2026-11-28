"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/** Adds `is-in` to revealable elements as they enter the viewport. */
export function RevealObserver() {
  const pathname = usePathname();
  useEffect(() => {
    // Tells the fail-safe in the document head that reveals are being handled.
    document.documentElement.dataset.ready = "true";
    document.documentElement.classList.add("js");
    const pending = ".reveal:not(.is-in), .signature:not(.is-in)";
    const seen = new WeakSet<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          // Anything already scrolled past is shown too, so jumps never leave gaps.
          if (e.isIntersecting || e.boundingClientRect.bottom < 0) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const scan = () => {
      document.querySelectorAll(pending).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    const mo = new MutationObserver(scan);
    mo.observe(document.body, { childList: true, subtree: true });
    // A fast jump can pass an element between two observations, so sweep after scrolling too.
    let frame = 0;
    const sweep = () => {
      frame = 0;
      document.querySelectorAll(pending).forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.92) el.classList.add("is-in");
      });
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
      mo.disconnect();
    };
  }, [pathname]);
  return null;
}

/** A ring that follows the mouse. The system cursor stays, so nothing is lost without it. */
export function Cursor() {
  const ring = useRef<HTMLDivElement>(null);
  const text = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ring.current;
    if (!el || !window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)").matches) return;
    let x = 0;
    let y = 0;
    let cx = 0;
    let cy = 0;
    let frame = 0;
    const tick = () => {
      cx += (x - cx) * 0.22;
      cy += (y - cy) * 0.22;
      el.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
      frame = Math.abs(x - cx) + Math.abs(y - cy) > 0.1 ? requestAnimationFrame(tick) : 0;
    };
    /** Matches the ring to whatever is under the pointer. */
    const inspect = (target: Element | null) => {
      const labelled = target?.closest<HTMLElement>("[data-cursor]");
      const interactive = target?.closest("a, button, input, select, textarea, label");
      el.dataset.mode = labelled ? "label" : interactive ? "link" : "";
      if (text.current) text.current.textContent = labelled?.dataset.cursor ?? "";
    };
    const move = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (el.dataset.on !== "true") [cx, cy] = [x, y];
      el.dataset.on = "true";
      inspect(e.target as Element);
      if (!frame) frame = requestAnimationFrame(tick);
    };
    // The page can move under a still pointer.
    const scroll = () => {
      if (el.dataset.on === "true") inspect(document.elementFromPoint(x, y));
    };
    const leave = () => {
      el.dataset.on = "false";
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("scroll", scroll, { passive: true });
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("scroll", scroll);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div ref={ring} className="cursor" aria-hidden="true">
      <span ref={text} />
    </div>
  );
}
