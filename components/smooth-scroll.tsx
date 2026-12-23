"use client";

import { ReactLenis } from "lenis/react";

// Eased, inertial page scrolling; honours reduced-motion and smooths in-page anchors such as Back to top.
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{ lerp: 0.1, anchors: true, respectReducedMotion: true }}
    />
  );
}
