"use client";

import { useEffect, useRef } from "react";
import { Reveal } from "./ui/Reveal";
import { categories, img, storeHref } from "@/lib/content";

export function ProductCategories() {
  const floatRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer:fine)").matches;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduce || !floatRef.current || !imgRef.current) return;

    const fi = floatRef.current;
    const fimg = imgRef.current;
    const rows = Array.from(document.querySelectorAll<HTMLElement>("#shop .catrow[data-img]"));

    let fx = window.innerWidth / 2;
    let fy = window.innerHeight / 2;
    let cx = fx;
    let cy = fy;
    let sc = 0.9;
    let active = false;
    let raf = 0;

    const cleanups: Array<() => void> = [];
    rows.forEach((r) => {
      const onEnter = () => { fimg.src = r.dataset.img || ""; fi.classList.add("show"); active = true; };
      const onLeave = () => { fi.classList.remove("show"); active = false; };
      r.addEventListener("mouseenter", onEnter);
      r.addEventListener("mouseleave", onLeave);
      cleanups.push(() => { r.removeEventListener("mouseenter", onEnter); r.removeEventListener("mouseleave", onLeave); });
    });

    const move = (e: MouseEvent) => { fx = e.clientX; fy = e.clientY; };
    window.addEventListener("mousemove", move, { passive: true });

    const loop = () => {
      cx += (fx - cx) * 0.12;
      cy += (fy - cy) * 0.12;
      sc += ((active ? 1 : 0.9) - sc) * 0.15;
      fi.style.transform = `translate(${cx}px,${cy}px) translate(-50%,-50%) scale(${sc})`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", move);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section className="section shop" id="shop" aria-labelledby="shop-h">
      <div className="wrap">
        <div className="shop__top">
          <Reveal>
            <span className="eyebrow">Online Store</span>
            <h2 className="headline" id="shop-h">Fuel Your Next<br /><span className="red">Workout.</span></h2>
          </Reveal>
          <Reveal className="shop__intro" delay={0.1}>
            From protein powders and pre-workouts to creatine, vitamins and everyday health — Reflex carries the sports
            nutrition that gets results, backed by real advice.
          </Reveal>
        </div>

        <Reveal className="catlist">
          {categories.map((c) => (
            <a className="catrow" key={c.name} data-img={img(c.photo, 600)} href={c.href} target="_blank" rel="noopener">
              <span className="catrow__l">
                <span className="catrow__num">{c.n}</span>
                <span className="catrow__name">{c.name}</span>
              </span>
              <span className="catrow__meta">
                <span className="catrow__count">{c.meta}</span>
                <img className="catrow__thumb" src={img(c.photo, 200)} alt="" loading="lazy" />
                <span className="catrow__arw" aria-hidden="true">→</span>
              </span>
            </a>
          ))}
        </Reveal>

        <div className="shop__foot">
          <span className="ship-badge"><span className="dot" /> Free Canada-Wide Shipping Over $99</span>
          <a className="btn btn--light btn--lg" href={storeHref("/collections/our-products")} target="_blank" rel="noopener">
            <span>Shop All <span className="arw">→</span></span>
          </a>
        </div>
      </div>

      <div className="floatimg" ref={floatRef} aria-hidden="true"><img ref={imgRef} src="" alt="" /></div>
    </section>
  );
}
