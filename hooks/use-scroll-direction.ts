"use client";

import { useEffect, useState } from "react";

export type ScrollDirection = "up" | "down";

export function useScrollDirection(threshold = 12) {
  const [direction, setDirection] = useState<ScrollDirection>("up");

  useEffect(() => {
    let previous = window.scrollY;

    const handleScroll = () => {
      const current = window.scrollY;

      if (Math.abs(current - previous) >= threshold) {
        setDirection(current > previous && current > 96 ? "down" : "up");
        previous = current;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  return direction;
}
