import type { CSSProperties, ReactNode } from "react";

type MarqueeProps = {
  children: ReactNode;
  reverse?: boolean;
  /** full-loop duration in seconds */
  durationSec?: number;
  className?: string;
  ariaHidden?: boolean;
};

/**
 * Pure-CSS horizontal marquee. Children are rendered twice so the
 * translateX(-50%) keyframe loops seamlessly. Pauses on hover; respects
 * reduced motion (animation disabled globally via the design system).
 */
export function Marquee({ children, reverse = false, durationSec = 38, className = "", ariaHidden = true }: MarqueeProps) {
  return (
    <div className={`marquee ${reverse ? "rev" : ""} ${className}`.trim()} aria-hidden={ariaHidden}>
      <div className="marquee__track" style={{ "--dur": `${durationSec}s` } as CSSProperties}>
        {children}
        {children}
      </div>
    </div>
  );
}
