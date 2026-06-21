"use client";

import { useEffect, useRef, useState } from "react";

interface AnimatedStatProps {
  target: number;
  suffix?: string;
  duration?: number;
}

export default function AnimatedStat({
  target,
  suffix = "",
  duration = 1400,
}: AnimatedStatProps) {
  const [value, setValue] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started.current) {
            started.current = true;
            const startTime = performance.now();

            const tick = (now: number) => {
              const elapsed = now - startTime;
              const progress = Math.min(1, elapsed / duration);
              // ease-out cubic
              const eased = 1 - Math.pow(1 - progress, 3);
              setValue(Math.round(eased * target));
              if (progress < 1) requestAnimationFrame(tick);
            };
            requestAnimationFrame(tick);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.4 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return (
    <>
      <span className="stat-num" ref={ref}>
        {value}
      </span>
      {suffix && <span className="stat-suf">{suffix}</span>}
    </>
  );
}
