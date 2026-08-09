import { Reveal } from "./ui/Reveal";
import { Marquee } from "./ui/Marquee";
import { brandsRowA, brandsRowB } from "@/lib/content";

function BrandWords({ items }: { items: string[] }) {
  return (
    <>
      {items.map((b, i) => (
        <span className="brand-mk" key={i}>{b}</span>
      ))}
    </>
  );
}

export function BrandMarquee() {
  return (
    <section className="section brands" id="brands" aria-labelledby="brands-h">
      <div className="wrap">
        <Reveal className="sec-head">
          <div className="sec-head__l">
            <span className="eyebrow">Stocked In-Store &amp; Online</span>
            <h2 className="headline" id="brands-h">The Brands<br />You <span className="red">Trust.</span></h2>
          </div>
          <p className="sec-intro">
            We carry the sports nutrition brands athletes rely on — carefully researched, quality-tested, and always the
            real deal.
          </p>
        </Reveal>
      </div>

      <div className="brands__marquees">
        <Marquee durationSec={42}><BrandWords items={brandsRowA} /></Marquee>
        <Marquee durationSec={42} reverse><BrandWords items={brandsRowB} /></Marquee>
      </div>
    </section>
  );
}
