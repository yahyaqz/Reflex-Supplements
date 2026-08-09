import { Marquee } from "./ui/Marquee";
import { tickerMessages } from "@/lib/content";

export function AnnouncementTicker() {
  return (
    <div className="ticker" role="region" aria-label="Announcements">
      <p className="sr-only">{tickerMessages.join(". ")}.</p>
      <Marquee durationSec={34}>
        {tickerMessages.map((m, i) => (
          <span className="item" key={i}>
            <b>{m}</b>
            <span className="dot" />
          </span>
        ))}
      </Marquee>
    </div>
  );
}
