"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { pillars, type Pillar } from "@/lib/content";

function PillarBlock({ p, onActive }: { p: Pillar; onActive: (idx: string) => void }) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { margin: "-45% 0px -45% 0px" });

  useEffect(() => {
    if (inView) onActive(p.idx);
  }, [inView, p.idx, onActive]);

  return (
    <article ref={ref} className={`diff__item ${inView ? "active" : ""}`.trim()}>
      <span className="diff__num">{p.kicker}</span>
      <h3>{p.title}</h3>
      <p>{p.body}</p>
      <span className="tag">{p.tag}</span>
    </article>
  );
}

export function ReflexDifference() {
  const [active, setActive] = useState("01");

  return (
    <section className="section diff" id="difference" aria-labelledby="diff-h">
      <div className="wrap">
        <Reveal className="diff__head">
          <span className="eyebrow on-dark">The Reflex Difference</span>
          <h2 className="headline" id="diff-h">More Than<br /><span className="stroke">Supplements.</span></h2>
        </Reveal>

        <div className="diff__grid">
          <div className="diff__sticky">
            <div className="diff__counter" aria-hidden="true">
              <span className="diff__big">{active}</span>
              <span className="diff__of">/ 04</span>
            </div>
            <p className="diff__hint">Four reasons athletes have trusted Reflex since 1994.</p>
          </div>

          <div className="diff__list">
            {pillars.map((p) => (
              <PillarBlock key={p.idx} p={p} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
