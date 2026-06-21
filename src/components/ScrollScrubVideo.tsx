"use client";

import { useEffect, useRef, useState } from "react";

interface ScrollScrubVideoProps {
  frameCount: number;
  framePathPrefix: string; // e.g. "/frames/hero/frame_"
  framePadding?: number; // digits in filename, e.g. 3 -> frame_001.jpg
  durationLabel?: string;
}

export default function ScrollScrubVideo({
  frameCount,
  framePathPrefix,
  framePadding = 3,
  durationLabel = "0:10",
}: ScrollScrubVideoProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const [loadedCount, setLoadedCount] = useState(0);
  const [progressPct, setProgressPct] = useState(0);
  const [hintVisible, setHintVisible] = useState(true);
  const [pinHeightVh, setPinHeightVh] = useState(160);

  useEffect(() => {
    const setHeight = () => setPinHeightVh(window.innerWidth < 768 ? 130 : 160);
    setHeight();
    window.addEventListener("resize", setHeight);
    return () => window.removeEventListener("resize", setHeight);
  }, []);

  const frameSrc = (i: number) =>
    `${framePathPrefix}${String(i + 1).padStart(framePadding, "0")}.jpg`;

  // Preload all frames
  useEffect(() => {
    let cancelled = false;
    const imgs: HTMLImageElement[] = [];

    for (let i = 0; i < frameCount; i++) {
      const img = new window.Image();
      img.src = frameSrc(i);
      img.onload = () => {
        if (!cancelled) setLoadedCount((c) => c + 1);
      };
      imgs.push(img);
    }
    imagesRef.current = imgs;

    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [frameCount]);

  // Draw a given frame index to canvas, cover-fit
  const drawFrame = (index: number) => {
    const canvas = canvasRef.current;
    const img = imagesRef.current[index];
    if (!canvas || !img || !img.complete || img.naturalWidth === 0) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    const targetW = Math.round(rect.width * dpr);
    const targetH = Math.round(rect.height * dpr);

    if (canvas.width !== targetW || canvas.height !== targetH) {
      canvas.width = targetW;
      canvas.height = targetH;
    }

    // cover-fit math
    const canvasRatio = targetW / targetH;
    const imgRatio = img.naturalWidth / img.naturalHeight;
    let drawW = targetW;
    let drawH = targetH;
    let offsetX = 0;
    let offsetY = 0;

    if (imgRatio > canvasRatio) {
      drawH = targetH;
      drawW = drawH * imgRatio;
      offsetX = (targetW - drawW) / 2;
    } else {
      drawW = targetW;
      drawH = drawW / imgRatio;
      offsetY = (targetH - drawH) / 2;
    }

    ctx.clearRect(0, 0, targetW, targetH);
    ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
  };

  // Draw first frame once it's loaded, and on resize
  useEffect(() => {
    if (loadedCount > 0) drawFrame(currentFrameRef.current);
  }, [loadedCount]);

  useEffect(() => {
    const onResize = () => drawFrame(currentFrameRef.current);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Scroll-scrub logic: map scroll progress through the pinned wrapper to a frame index
  useEffect(() => {
    let rafId = 0;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;

      rafId = requestAnimationFrame(() => {
        const wrap = wrapRef.current;
        if (!wrap) {
          ticking = false;
          return;
        }

        const rect = wrap.getBoundingClientRect();
        const total = rect.height - window.innerHeight;
        // Progress is 0 when the top of the pin wrapper hits the top of viewport,
        // and 1 when wrap's bottom (minus one viewport) reaches the top.
        const raw = total > 0 ? -rect.top / total : 0;
        const progress = Math.min(1, Math.max(0, raw));

        const frameIdx = Math.min(
          frameCount - 1,
          Math.floor(progress * (frameCount - 1))
        );

        if (frameIdx !== currentFrameRef.current) {
          currentFrameRef.current = frameIdx;
          drawFrame(frameIdx);
        }

        setProgressPct(progress * 100);
        if (progress > 0.04) setHintVisible(false);

        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafId);
    };
  }, [frameCount, loadedCount]);

  const loadProgress = Math.round((loadedCount / frameCount) * 100);

  return (
    <div className="scrub-pin-wrap" ref={wrapRef} style={{ height: `${pinHeightVh}vh` }}>
      <div className="scrub-sticky">
        <div className="scrub-canvas-wrap">
          <canvas ref={canvasRef} />

          {loadProgress < 100 && (
            <div
              style={{
                position: "absolute",
                inset: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "var(--grey-200)",
                fontFamily: "var(--ff-alt)",
                fontSize: ".75rem",
                letterSpacing: ".1em",
                color: "var(--grey-500)",
              }}
            >
              Loading {loadProgress}%
            </div>
          )}

          <div
            className="scrub-hint"
            style={{ opacity: hintVisible ? 1 : 0 }}
          >
            Scroll to play
          </div>

          <div className="scrub-caption">
            <span>Assembly &amp; integration sequence</span>
            <span className="scrub-duration">{durationLabel}</span>
          </div>

          <div className="scrub-progress-track">
            <div
              className="scrub-progress-fill"
              style={{ width: `${progressPct}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
