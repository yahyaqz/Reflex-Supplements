"use client";

import { useRef, type ReactNode } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { img } from "@/lib/content";

const EASE = [0.19, 1, 0.22, 1] as const;

/** One masked headline line: overflow-hidden wrapper + rising inner span. */
function Line({ children, index, reduce }: { children: ReactNode; index: number; reduce: boolean | null }) {
  return (
    <span style={{ display: "block", overflow: "hidden", paddingBlock: "0.02em" }}>
      <motion.span
        style={{ display: "block" }}
        initial={{ y: reduce ? 0 : "110%" }}
        whileInView={{ y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: reduce ? 0 : 1.05, delay: reduce ? 0 : 0.12 + index * 0.12, ease: EASE }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  // Image overflows its frame (height:116% in CSS); drift it up as we scroll.
  const imgY = useTransform(scrollYProgress, [0, 1], ["0%", "-12%"]);

  return (
    <section className="hero section" id="hero" aria-label="Intro" ref={ref}>
      <div className="wrap">
        <div className="hero__grid">
          <div className="hero__copy">
            <Reveal><span className="eyebrow">Sports Nutrition · Since 1994</span></Reveal>
            <h1 className="hero__headline" aria-label="Your best starts here.">
              <span aria-hidden="true">
                <Line index={0} reduce={reduce}>Your <span className="red">Best</span></Line>
                <Line index={1} reduce={reduce}>Starts Here.</Line>
              </span>
            </h1>
            <Reveal delay={0.15} className="lead">
              Reflex Supplements helps you reach your fitness and athletic goals with premium sports nutrition and real
              expert advice — from protein and pre-workout to everyday health.
            </Reveal>
            <Reveal delay={0.27} className="hero__cta">
              <a className="btn btn--red btn--lg" href="#shop"><span>Shop Supplements <span className="arw">→</span></span></a>
              <a className="btn btn--ghost btn--lg" href="#locations"><span>Find Your Reflex <span className="arw">→</span></span></a>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="hero__media" aria-hidden="true">
            <span className="hero__badge">Est. 1994</span>
            <motion.img
              src={img("1594381898411-846e7d193883", 1100)}
              alt=""
              style={{ y: reduce ? 0 : imgY }}
            />
            <div className="hero__mediacap"><span>Fuel Your Goals</span><span>BC · AB · YT</span></div>
          </Reveal>
        </div>

        <Reveal delay={0.35} className="hero__foot">
          <div className="hero__stats">
            <div className="hero__stat"><b>1994</b><span>Established</span></div>
            <div className="hero__stat"><b>20+</b><span>Locations</span></div>
            <div className="hero__stat"><b>Western</b><span>Canada</span></div>
          </div>
          <span className="scrollcue">Scroll <span className="bar" /></span>
        </Reveal>
      </div>
    </section>
  );
}
