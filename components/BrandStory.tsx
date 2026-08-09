"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { img, SITE } from "@/lib/content";

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
  const reduce = useReducedMotion();
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduce) { setVal(to); return; }
    let raf = 0;
    const start = performance.now();
    const dur = 1500;
    const ease = (t: number) => 1 - Math.pow(1 - t, 3);
    const step = (now: number) => {
      const p = Math.min((now - start) / dur, 1);
      setVal(Math.floor(ease(p) * to));
      if (p < 1) raf = requestAnimationFrame(step);
      else setVal(to);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduce, to]);

  return <b ref={ref}>{val}{val >= to ? suffix : ""}</b>;
}

export function BrandStory() {
  return (
    <section className="section story" id="about" aria-labelledby="story-h">
      <div className="wrap">
        <div className="story__grid">
          <Reveal className="story__media">
            <img src={img("1534438327276-14e5300c3a48", 1000)} alt="Inside a Reflex Supplements training environment" loading="lazy" />
            <span className="story__tag">Reflex Supplements · Since 1994</span>
          </Reveal>

          <div className="story__body">
            <Reveal as="span" className="eyebrow">Our Story</Reveal>
            <Reveal>
              <h2 className="headline" id="story-h" style={{ margin: 0 }}>Since <span className="red">1994.</span></h2>
            </Reveal>
            <Reveal className="lead">
              Since 1994, Reflex Supplements has been a trusted leader in sports nutrition — providing expert advice to
              those looking to fuel their fitness, athletic, or active lifestyle goals.
            </Reveal>
            <Reveal className="muted" style={{ maxWidth: "52ch", lineHeight: 1.6 }}>
              What began as a revolutionary idea — connecting people who wanted a more active, balanced lifestyle with
              qualified, experienced staff who share their passion — has grown into one of Canada’s fastest-growing sports
              nutrition retailers, with locations across Western Canada, and thousands helped along the way.
            </Reveal>
            <Reveal className="story__stats">
              <div className="stat"><CountUp to={1994} /><span>Established</span></div>
              <div className="stat"><CountUp to={20} suffix="+" /><span>Locations</span></div>
              <div className="stat"><b>Thousands</b><span>Transformed</span></div>
            </Reveal>
            <Reveal>
              <a className="btn btn--ghost btn--lg" href={`${SITE}/about/`} target="_blank" rel="noopener">
                <span>Our Story <span className="arw">→</span></span>
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
