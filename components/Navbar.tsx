"use client";

import { useEffect, useState } from "react";
import { AnnouncementTicker } from "./AnnouncementTicker";
import { nav, SITE, storeHref } from "@/lib/content";

function SearchIcon() {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>);
}
function CartIcon() {
  return (<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6h15l-1.5 9h-12z" /><path d="M6 6 5 3H2" /><circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" /></svg>);
}
function CloseIcon() {
  return (<svg width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><path d="M6 6l12 12M18 6 6 18" /></svg>);
}

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div id="topbar" className={scrolled ? "scrolled" : ""}>
        <AnnouncementTicker />
        <header className="nav">
          <div className="nav__inner">
            <a className="brand" href="#top" aria-label="Reflex Supplements home">REFLEX<span className="mk">.</span></a>
            <nav aria-label="Primary">
              <ul className="nav__links">
                {nav.map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}
              </ul>
            </nav>
            <div className="nav__actions">
              <a className="iconbtn" href={SITE} target="_blank" rel="noopener" aria-label="Search reflexsupplements.com"><SearchIcon /></a>
              <a className="iconbtn" href={storeHref("/cart")} target="_blank" rel="noopener" aria-label="Cart — open the Reflex store"><CartIcon /></a>
              <a className="btn btn--red nav__cta" href="#shop"><span>Shop Now</span></a>
              <button className="burger" aria-label="Open menu" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(true)}>
                <span /><span /><span />
              </button>
            </div>
          </div>
        </header>
      </div>

      <div className={`menu ${open ? "open" : ""}`} id="menu" role="dialog" aria-modal="true" aria-label="Menu" aria-hidden={!open}>
        <div className="menu__top">
          <a className="brand" href="#top" onClick={close}>REFLEX<span className="mk">.</span></a>
          <button className="menu__close" aria-label="Close menu" onClick={close}>Close <CloseIcon /></button>
        </div>
        <ul className="menu__links">
          {nav.map((l, i) => (
            <li key={l.href}>
              <a href={l.href} onClick={close}><span className="menu__idx">{String(i + 1).padStart(2, "0")}</span> {l.label}</a>
            </li>
          ))}
        </ul>
        <div className="menu__foot">
          <a href="#newsletter" onClick={close}>Newsletter</a>
          <a href="#franchise" onClick={close}>Franchising</a>
          <a href="#footer" onClick={close}>Contact</a>
        </div>
      </div>
    </>
  );
}
