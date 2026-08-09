"use client";

import { useState } from "react";
import { Reveal } from "./ui/Reveal";
import { provinces, stores, SITE } from "@/lib/content";

export function LocationFinder() {
  const [prov, setProv] = useState<"BC" | "AB" | "YT">("BC");

  return (
    <section className="section loc" id="locations" aria-labelledby="loc-h">
      <div className="wrap">
        <Reveal className="loc__head">
          <div>
            <span className="eyebrow">Store Locator</span>
            <h2 className="headline" id="loc-h">Find Your<br /><span className="red">Reflex.</span></h2>
          </div>
          <div className="loc__intro">
            <p className="lead">
              Find local Reflex experts who can help you reach your goals and get the most from every product — across
              British Columbia, Alberta and the Yukon.
            </p>
            <a className="btn btn--red btn--lg" href={`${SITE}/contact-reflex/`} target="_blank" rel="noopener">
              <span>Find A Location <span className="arw">→</span></span>
            </a>
          </div>
        </Reveal>

        <Reveal className="loc__panel">
          <div className="loc__tabs" role="tablist" aria-label="Filter stores by province">
            {provinces.map((p) => (
              <button
                key={p.code}
                className={`loc__tab ${prov === p.code ? "active" : ""}`.trim()}
                role="tab"
                aria-selected={prov === p.code}
                onClick={() => setProv(p.code)}
              >
                {p.label} <span>{p.count}</span>
              </button>
            ))}
          </div>

          <div className="loc__list">
            {stores
              .filter((s) => s.prov === prov)
              .map((s) => (
                <div className="storecard" key={s.city + s.address}>
                  <div className="storecard__top">
                    <h3 className="storecard__city">{s.city}</h3>
                    <span className="storecard__pin">{s.prov}</span>
                  </div>
                  <p className="storecard__addr">{s.address}</p>
                  <div className="storecard__meta">
                    <a className="storecard__phone" href={`tel:${s.tel}`}>{s.phone}</a>
                    <a className="storecard__dir" href={s.maps} target="_blank" rel="noopener">Directions →</a>
                  </div>
                </div>
              ))}
          </div>

          <p className="loc__soon">New stores coming soon across Western Canada.</p>
        </Reveal>
      </div>
    </section>
  );
}
