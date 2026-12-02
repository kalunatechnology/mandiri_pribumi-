"use client";

import { useEffect, useRef, useState } from "react";

export default function AnimatedStat({
  value,
  suffix = "",
  prefix = "",
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const startVal = value > 1000 ? value - 24 : 0;
  const [display, setDisplay] = useState(value);
  const wasVisible = useRef(false);
  const rafId = useRef<number | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const runAnimation = () => {
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
      const duration = 900;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplay(Math.round(startVal + (value - startVal) * eased));
        if (progress < 1) {
          rafId.current = requestAnimationFrame(step);
        } else {
          rafId.current = null;
        }
      };

      rafId.current = requestAnimationFrame(step);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const isVisible = Boolean(entries[0]?.isIntersecting);
        if (isVisible && !wasVisible.current) {
          wasVisible.current = true;
          runAnimation();
        } else if (!isVisible && wasVisible.current) {
          wasVisible.current = false;
          if (rafId.current !== null) {
            cancelAnimationFrame(rafId.current);
            rafId.current = null;
          }
          setDisplay(startVal);
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (rafId.current !== null) {
        cancelAnimationFrame(rafId.current);
      }
    };
  }, [value, startVal]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix && <span className="text-[#FE4445]">{suffix}</span>}
    </span>
  );
}
