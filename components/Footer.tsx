import { nav, social, SITE, storeHref } from "@/lib/content";

function SocialIcon({ name }: { name: string }) {
  if (name === "Instagram")
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}>
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1.2" fill="currentColor" stroke="none" />
      </svg>
    );
  if (name === "Facebook")
    return (
      <svg viewBox="0 0 24 24" fill="currentColor">
        <path d="M14 9h3V5.5h-3C11.8 5.5 10 7.3 10 9.5V11H7.5v3.5H10V21h3.5v-6.5H16l.7-3.5h-3.2V9.5c0-.3.2-.5.5-.5z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" fill="currentColor">
      <path d="M17.5 3h3l-6.6 7.6L22 21h-6.2l-4.3-5.6L6.5 21H3.5l7.1-8.1L2.5 3h6.3l3.9 5.2L17.5 3zm-1.1 16h1.7L7.7 4.8H5.9L16.4 19z" />
    </svg>
  );
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="footer" id="footer">
      <div className="wrap">
        <div className="footer__top">
          <div className="footer__brand">
            <a className="brand" href="#top" aria-label="Reflex Supplements home">REFLEX<span className="mk">.</span></a>
            <p>Canadian sports nutrition since 1994 — premium supplements, expert advice and honest pricing to help you reach your goals.</p>
            <div className="footer__social">
              {social.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noopener" aria-label={`Reflex Supplements on ${s.name}`}>
                  <SocialIcon name={s.name} />
                </a>
              ))}
            </div>
          </div>

          <nav className="footer__cols" aria-label="Footer">
            <div>
              <h4>Explore</h4>
              <ul>{nav.map((l) => (<li key={l.href}><a href={l.href}>{l.label}</a></li>))}</ul>
            </div>
            <div>
              <h4>Company</h4>
              <ul>
                <li><a href={`${SITE}/about/`} target="_blank" rel="noopener">Our Story</a></li>
                <li><a href="#franchise">Franchising</a></li>
                <li><a href={`${SITE}/about/`} target="_blank" rel="noopener">Best Price Promise</a></li>
                <li><a href="#newsletter">Newsletter</a></li>
                <li><a href={storeHref("/")} target="_blank" rel="noopener">Online Store</a></li>
              </ul>
            </div>
            <div>
              <h4>Get In Touch</h4>
              <ul>
                <li><a href="#locations">Find A Store</a></li>
                <li><a href={`${SITE}/contact-reflex/`} target="_blank" rel="noopener">Contact Us</a></li>
                <li className="note">Every Reflex store has its own local experts &amp; phone — find your nearest above.</li>
              </ul>
            </div>
          </nav>
        </div>

        <a className="footer__big" href="#top" aria-label="Back to top">Your Best <span className="red">Starts</span> Here.</a>

        <div className="footer__bottom">
          <span>© {year} Reflex Supplements. Sports nutrition since 1994.</span>
          <nav aria-label="Legal">
            <a href={SITE} target="_blank" rel="noopener">Privacy</a>
            <a href={SITE} target="_blank" rel="noopener">Terms</a>
            <a href={SITE} target="_blank" rel="noopener">Accessibility</a>
          </nav>
          <a className="footer__totop" href="#top">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
