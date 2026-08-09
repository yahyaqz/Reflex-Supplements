"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "./ui/Reveal";

export function Newsletter() {
  const [email, setEmail] = useState("");
  const [note, setNote] = useState("No spam, just the good stuff. Unsubscribe anytime.");
  const [error, setError] = useState(false);

  // Client-only demo — no data leaves the page. Wire to your ESP on submit.
  const submit = (e: FormEvent) => {
    e.preventDefault();
    if (!/.+@.+\..+/.test(email)) {
      setNote("Please enter a valid email address.");
      setError(true);
      return;
    }
    setNote("You’re in — welcome to Reflex. Watch your inbox to confirm.");
    setError(false);
    setEmail("");
  };

  return (
    <section className="section news" id="newsletter" aria-labelledby="news-h">
      <div className="wrap news__inner">
        <Reveal className="news__head">
          <span className="eyebrow">Newsletter</span>
          <h2 className="headline" id="news-h">Get The<br />Inside <span className="red">Scoop.</span></h2>
        </Reveal>
        <Reveal className="news__copy">
          Your inside scoop on new products, contests, exclusive content and expert advice — straight to your inbox.
        </Reveal>
        <Reveal>
          <form className="news__form" onSubmit={submit} noValidate>
            <input
              type="email"
              className="news__input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              aria-label="Email address"
              autoComplete="email"
              required
            />
            <button className="btn btn--red btn--lg" type="submit"><span>Sign Me Up <span className="arw">→</span></span></button>
          </form>
        </Reveal>
        <p className="news__fine" style={error ? { color: "var(--red)" } : undefined} role="status" aria-live="polite">{note}</p>
      </div>
    </section>
  );
}
