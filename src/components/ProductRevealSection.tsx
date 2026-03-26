"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface RevealCaption {
  text: string;
  subtitle?: string;
  startAt: number;
  endAt: number;
}

const CAPTIONS: RevealCaption[] = [
  {
    text: "THE INTELLIGENCE INSIDE",
    subtitle: "12 pressure sensors. 4 thermal zones. 1 mission.",
    startAt: 0.0,
    endAt: 0.18,
  },
  {
    text: "MEDICAL-GRADE PRECISION",
    subtitle: "Every sensor validated by orthopedic specialists.",
    startAt: 0.22,
    endAt: 0.40,
  },
  {
    text: "AI THAT LEARNS YOU",
    subtitle: "7+ years of gait data training. 94% anomaly detection.",
    startAt: 0.44,
    endAt: 0.62,
  },
  {
    text: "REAL-TIME FEEDBACK",
    subtitle: "12ms vibration response. No screen required.",
    startAt: 0.66,
    endAt: 0.84,
  },
  {
    text: "WALK WITH INTELLIGENCE",
    subtitle: "Feel every step. Trust every mile.",
    startAt: 0.88,
    endAt: 1.0,
  },
];

interface ProductRevealSectionProps {
  frameCount?: number;
  framePath?: string;
  frameExtension?: string;
  scrollHeight?: string;
}

export default function ProductRevealSection({
  frameCount = 120,
  framePath = "/frames/",
  frameExtension = "png",
  scrollHeight = "500vh",
}: ProductRevealSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [progress, setProgress] = useState(0);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const currentFrameRef = useRef(0);
  const targetFrameRef = useRef(0);
  const lerpFrameRef = useRef(0);
  const rafRef = useRef<number>(0);
  const animatingRef = useRef(false);

  // Build frame URL: "001.png", "002.png", etc.
  const getFrameUrl = useCallback(
    (index: number) => {
      const padded = String(index + 1).padStart(3, "0");
      return `${framePath}${padded}.${frameExtension}`;
    },
    [framePath, frameExtension]
  );

  // Preload all frames
  useEffect(() => {
    let loadedCount = 0;
    const images: HTMLImageElement[] = new Array(frameCount);

    const onLoad = () => {
      loadedCount++;
      setLoadProgress(Math.round((loadedCount / frameCount) * 100));
      if (loadedCount === frameCount) {
        imagesRef.current = images;
        setIsLoaded(true);
      }
    };

    for (let i = 0; i < frameCount; i++) {
      const img = new Image();
      img.onload = onLoad;
      img.onerror = onLoad;
      img.src = getFrameUrl(i);
      images[i] = img;
    }

    return () => {
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [frameCount, getFrameUrl]);

  // Draw frame on canvas — implements "object-cover" manually
  const drawFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    const ctx = canvas?.getContext("2d");
    const img = imagesRef.current[frameIndex];
    if (!canvas || !container || !ctx || !img?.complete || !img.naturalWidth) return;

    // Size canvas to the sticky viewport
    const dpr = window.devicePixelRatio || 1;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    if (canvas.width !== vw * dpr || canvas.height !== vh * dpr) {
      canvas.width = vw * dpr;
      canvas.height = vh * dpr;
      canvas.style.width = `${vw}px`;
      canvas.style.height = `${vh}px`;
      ctx.scale(dpr, dpr);
    }

    ctx.clearRect(0, 0, vw, vh);

    // "cover" logic: scale image to fill viewport, crop overflow
    const imgRatio = img.naturalWidth / img.naturalHeight;
    const vpRatio = vw / vh;

    let drawW: number, drawH: number, drawX: number, drawY: number;

    if (imgRatio > vpRatio) {
      // image is wider — fill height, crop sides
      drawH = vh;
      drawW = vh * imgRatio;
      drawX = (vw - drawW) / 2;
      drawY = 0;
    } else {
      // image is taller — fill width, crop top/bottom
      drawW = vw;
      drawH = vw / imgRatio;
      drawX = 0;
      drawY = (vh - drawH) / 2;
    }

    ctx.drawImage(img, drawX, drawY, drawW, drawH);
  }, []);

  // Lerp animation loop — smoothly interpolates between current and target frame
  const startLerpLoop = useCallback(() => {
    if (animatingRef.current) return;
    animatingRef.current = true;

    const LERP_SPEED = 0.12; // lower = smoother but slower (0.08-0.15 sweet spot)

    const tick = () => {
      const target = targetFrameRef.current;
      const current = lerpFrameRef.current;
      const diff = target - current;

      // Lerp toward target
      if (Math.abs(diff) > 0.3) {
        lerpFrameRef.current += diff * LERP_SPEED;
      } else {
        lerpFrameRef.current = target;
      }

      const displayFrame = Math.round(lerpFrameRef.current);

      if (displayFrame !== currentFrameRef.current) {
        currentFrameRef.current = displayFrame;
        drawFrame(displayFrame);
      }

      // Keep looping if not settled
      if (Math.abs(target - lerpFrameRef.current) > 0.3) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        animatingRef.current = false;
      }
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [drawFrame]);

  // Scroll handler — sets target frame, lerp loop does the rest
  useEffect(() => {
    if (!isLoaded) return;

    drawFrame(0);

    const handleScroll = () => {
      const container = containerRef.current;
      if (!container) return;

      const rect = container.getBoundingClientRect();
      const scrollableDistance = rect.height - window.innerHeight;
      const scrolled = -rect.top;
      const p = Math.min(Math.max(scrolled / scrollableDistance, 0), 1);

      setProgress(p);

      const frameIndex = Math.min(
        Math.floor(p * (frameCount - 1)),
        frameCount - 1
      );

      targetFrameRef.current = frameIndex;
      startLerpLoop();
    };

    const handleResize = () => {
      const canvas = canvasRef.current;
      if (canvas) {
        canvas.width = 0;
        canvas.height = 0;
      }
      drawFrame(currentFrameRef.current);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);
    handleScroll();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(rafRef.current);
      animatingRef.current = false;
    };
  }, [isLoaded, frameCount, drawFrame, startLerpLoop]);

  // Caption opacity
  const getCaptionOpacity = (caption: RevealCaption) => {
    const fadeIn = caption.startAt + 0.04;
    const fadeOut = caption.endAt - 0.04;
    if (progress < caption.startAt || progress > caption.endAt) return 0;
    if (progress < fadeIn) return (progress - caption.startAt) / (fadeIn - caption.startAt);
    if (progress > fadeOut) return (caption.endAt - progress) / (caption.endAt - fadeOut);
    return 1;
  };

  return (
    <section ref={containerRef} className="relative" style={{ height: scrollHeight }}>
      <div className="sticky top-0 h-screen overflow-hidden bg-gray-50">
        {/* Loading */}
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-20">
            <div className="w-48 h-0.5 bg-gray-200 rounded-full overflow-hidden">
              <div
                className="h-full bg-accent rounded-full transition-all duration-300"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="text-text-muted text-xs mt-4 uppercase tracking-[0.2em]">
              Loading {loadProgress}%
            </p>
          </div>
        )}

        {/* Canvas — fills viewport via manual cover drawing */}
        <canvas
          ref={canvasRef}
          className={`absolute top-0 left-0 transition-opacity duration-700 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Captions overlay */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          {CAPTIONS.map((caption) => {
            const opacity = getCaptionOpacity(caption);
            return (
              <div
                key={caption.text}
                className="absolute text-center px-6"
                style={{
                  opacity,
                  transform: `translateY(${(1 - opacity) * 30}px)`,
                }}
              >
                <h2 className="font-[family-name:var(--font-display)] text-4xl md:text-6xl lg:text-7xl text-black font-bold drop-shadow-[0_2px_10px_rgba(255,255,255,0.9)]">
                  {caption.text}
                </h2>
                {caption.subtitle && (
                  <p className="text-black/80 font-medium text-base md:text-lg mt-4 max-w-xl mx-auto drop-shadow-[0_1px_6px_rgba(255,255,255,0.8)]">
                    {caption.subtitle}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        {/* Progress bar */}
        <div className="absolute right-6 top-1/2 -translate-y-1/2 h-32 w-px bg-gray-200 rounded-full overflow-hidden">
          <div
            className="w-full bg-accent rounded-full"
            style={{ height: `${progress * 100}%` }}
          />
        </div>

        {/* Scroll hint */}
        {progress < 0.03 && isLoaded && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <p className="text-text-muted text-[10px] uppercase tracking-[0.2em]">
              Scroll to explore
            </p>
            <div className="w-px h-6 bg-gradient-to-b from-text-muted to-transparent" />
          </div>
        )}
      </div>
    </section>
  );
}
