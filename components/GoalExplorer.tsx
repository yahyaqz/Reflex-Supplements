"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { goals, img } from "@/lib/content";

const EASE = [0.19, 1, 0.22, 1] as const;

export function GoalExplorer() {
  const reduce = useReducedMotion();

  return (
    <section className="section goals" id="goals" aria-labelledby="goals-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-head__l">
            <span className="eyebrow">Shop By Goal</span>
            <h2 className="headline" id="goals-h">What’s Your <span className="red">Goal?</span></h2>
          </div>
          <p className="sec-intro">
            Whatever you’re training for, it starts with the right fuel. Explore supplements built around what you want to achieve.
          </p>
        </Reveal>

        <div className="goals__grid">
          {goals.map((g, i) => (
            <motion.a
              key={g.title}
              className={`tile ${g.featured ? "tile--feat" : ""}`.trim()}
              href={g.href}
              target="_blank"
              rel="noopener"
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "0px 0px -8% 0px" }}
              transition={{ duration: 0.9, delay: i * 0.08, ease: EASE }}
            >
              <img src={img(g.photo, g.featured ? 1100 : 900)} alt={g.alt} loading="lazy" />
              <div className="tile__body">
                <span className="tile__num">{g.featured ? `${g.n} — ${g.title}` : g.n}</span>
                <div className="tile__foot">
                  <div>
                    <span className="tile__name">{g.title}</span>
                    <span className="tile__sub">{g.sub}</span>
                  </div>
                  <span className="tile__arw" aria-hidden="true">↗</span>
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
