"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { useInView } from "motion/react";

type Easing = "easeOut" | "linear" | "expo";

interface CountUpProps {
  to: number;
  from?: number;
  duration?: number;
  className?: string;
  style?: CSSProperties;
  separator?: string;
  prefix?: string;
  suffix?: string;
  easing?: Easing;
}

const EASINGS: Record<Easing, (t: number) => number> = {
  linear: (t) => t,
  easeOut: (t) => 1 - Math.pow(1 - t, 3),
  expo: (t) =>
    t >= 1 ? 1 : (1 - Math.pow(2, -10 * t)) / (1 - Math.pow(2, -10)),
};

function formatNumber(
  value: number,
  separator: string,
  prefix: string,
  suffix: string
) {
  const rounded = Math.round(value).toString();
  const grouped = separator
    ? rounded.replace(/\B(?=(\d{3})+(?!\d))/g, separator)
    : rounded;
  return `${prefix}${grouped}${suffix}`;
}

export default function CountUp({
  to,
  from = 0,
  duration = 1.3,
  className = "",
  style,
  separator = "",
  prefix = "",
  suffix = "",
  easing = "expo",
}: CountUpProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "0px 0px -40px 0px" });

  useEffect(() => {
    const el = ref.current;
    if (!el || !isInView) return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = formatNumber(to, separator, prefix, suffix);
      return;
    }

    const ease = EASINGS[easing];
    const totalMs = Math.max(100, duration * 1000);
    let rafId = 0;
    const startTime = performance.now();

    const tick = (now: number) => {
      const progress = Math.min(1, (now - startTime) / totalMs);
      const current = from + (to - from) * ease(progress);
      el.textContent = formatNumber(current, separator, prefix, suffix);
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        el.textContent = formatNumber(to, separator, prefix, suffix);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, from, to, duration, easing, separator, prefix, suffix]);

  return (
    <span ref={ref} style={style} className={`tabular-nums ${className}`}>
      {formatNumber(to, separator, prefix, suffix)}
    </span>
  );
}
