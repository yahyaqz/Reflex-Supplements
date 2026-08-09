import { Reveal } from "./ui/Reveal";
import { Marquee } from "./ui/Marquee";
import { SITE } from "@/lib/content";

const phrases = ["Live Your Passion", "Own A Reflex", "Canada’s No.1 Franchise", "Got The Drive?"];

export function FranchiseCTA() {
  return (
    <section className="section franchise" id="franchise" aria-labelledby="fr-h">
      <div className="wrap">
        <Reveal as="span" className="eyebrow">Franchising · Partner With Us</Reveal>
        <Reveal>
          <h2 className="franchise__head" id="fr-h">Live Your<br /><span className="white">Passion.</span></h2>
        </Reveal>
        <div className="franchise__row">
          <Reveal className="lead">
            We’re Canada’s No. 1 Sports Nutrition Franchise, and we’re always looking for people to join our fast-growing
            team. Ready to turn your passion for fitness and athletics into owning your own successful business? Own a Reflex.
          </Reveal>
          <Reveal>
            <a className="btn btn--dark btn--lg" href={`${SITE}/about/franchising/`} target="_blank" rel="noopener">
              <span>Become A Reflex Owner <span className="arw">→</span></span>
            </a>
          </Reveal>
        </div>
      </div>

      <div className="franchise__marquee">
        <Marquee durationSec={30}>
          {phrases.map((p, i) => (
            <span className={`fr-mk ${i % 2 ? "fr-mk--out" : ""}`.trim()} key={i}>{p}</span>
          ))}
        </Marquee>
      </div>
    </section>
  );
}
