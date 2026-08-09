"use client";

import { useEffect, useRef } from "react";

/**
 * Desktop-only lagging cursor ring + dot (mix-blend difference). Grows over
 * interactive elements. Skipped on touch devices and under reduced motion.
 */
export function CustomCursor() {
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer:fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !ring.current || !dot.current) return;

    const r = ring.current;
    const d = dot.current;
    document.body.classList.add("has-cursor");

    let cx = window.innerWidth / 2;
    let cy = window.innerHeight / 2;
    let tx = cx;
    let ty = cy;
    let raf = 0;

    const move = (e: MouseEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      d.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`;
      r.classList.add("on");
      d.classList.add("on");
    };
    const isInteractive = (t: EventTarget | null) => t instanceof Element && t.closest("a,button,[data-cursor],input");
    const over = (e: MouseEvent) => { if (isInteractive(e.target)) r.classList.add("grow"); };
    const out = (e: MouseEvent) => { if (isInteractive(e.target)) r.classList.remove("grow"); };

    const loop = () => {
      cx += (tx - cx) * 0.16;
      cy += (ty - cy) * 0.16;
      r.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%)`;
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
      document.body.classList.remove("has-cursor");
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor" aria-hidden="true" />
      <div ref={dot} className="cursor-dot" aria-hidden="true" />
    </>
  );
}
