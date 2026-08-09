"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Reveal } from "./ui/Reveal";
import { featureArticle, articles, img, SITE } from "@/lib/content";

const EASE = [0.19, 1, 0.22, 1] as const;

export function ExpertAdvice() {
  const reduce = useReducedMotion();
  const rise = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 30 },
    whileInView: reduce ? undefined : { opacity: 1, y: 0 },
    viewport: { once: true, margin: "0px 0px -8% 0px" },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="section advice" id="advice" aria-labelledby="advice-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-head__l">
            <span className="eyebrow">Expert Advice · The Journal</span>
            <h2 className="headline" id="advice-h">Get In<br />The <span className="red">Know.</span></h2>
          </div>
          <p className="sec-intro">
            Real guidance from the Reflex team — supplements, training, nutrition and everyday health, written by people
            who live it.
          </p>
        </Reveal>

        <div className="advice__grid">
          <motion.a className="feature" href={featureArticle.href} target="_blank" rel="noopener" {...rise(0)}>
            <img src={img(featureArticle.photo, 1200)} alt="" loading="lazy" />
            <div className="feature__body">
              <div className="artmeta"><span className="cat">{featureArticle.category}</span><time>{featureArticle.date}</time></div>
              <h3>{featureArticle.title}</h3>
            </div>
          </motion.a>

          <motion.div className="advice__side" {...rise(0.1)}>
            {articles.map((a) => (
              <a className="artcard" key={a.title} href={a.href} target="_blank" rel="noopener">
                <span className="artcard__thumb"><img src={img(a.photo, 300)} alt="" loading="lazy" /></span>
                <span>
                  <span className="cat">{a.category}</span>
                  <h4>{a.title}</h4>
                  <time>{a.date}</time>
                </span>
              </a>
            ))}
          </motion.div>
        </div>

        <div className="advice__foot">
          <a className="btn btn--ghost btn--lg" href={`${SITE}/expert-advice/`} target="_blank" rel="noopener">
            <span>Explore Expert Advice <span className="arw">→</span></span>
          </a>
        </div>
      </div>
    </section>
  );
}
