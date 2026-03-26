"use client";

import { useEffect, useRef, useState, useCallback } from "react";

interface ScrollRevealProps {
  frameCount: number;
  framePath: string; // e.g. "/frames/frame-" — will append "0001.webp"
  height?: string; // scroll height, e.g. "300vh"
}

export default function ScrollReveal({
  frameCount,
  framePath,
  height = "300vh",
}: ScrollRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<HTMLImageElement[]>([]);
  const [loadProgress, setLoadProgress] = useState(0);
  const [isLoaded, setIsLoaded] = useState(false);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number>(0);

  // Build frame URL from index (1-based, zero-padded to 4 digits)
  const getFrameUrl = useCallback(
    (index: number) => {
      const padded = String(index + 1).padStart(4, "0");
      return `${framePath}${padded}.webp`;
    },
    [framePath]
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
      img.onerror = onLoad; // count errors too so we don't block
      img.src = getFrameUrl(i);
      images[i] = img;
    }

    return () => {
      // cleanup: clear image references
      images.forEach((img) => {
        img.onload = null;
        img.onerror = null;
      });
    };
  }, [frameCount, getFrameUrl]);

  // Draw frame on canvas
  const drawFrame = useCallback(
    (frameIndex: number) => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      const img = imagesRef.current[frameIndex];

      if (!canvas || !ctx || !img || !img.complete) return;

      // Set canvas size to match image on first draw
      if (canvas.width !== img.naturalWidth) {
        canvas.width = img.naturalWidth;
        canvas.height = img.naturalHeight;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
    },
    []
  );

  // Scroll handler — maps scroll position to frame index
  useEffect(() => {
    if (!isLoaded) return;

    // Draw first frame immediately
    drawFrame(0);

    const handleScroll = () => {
      cancelAnimationFrame(rafRef.current);

      rafRef.current = requestAnimationFrame(() => {
        const container = containerRef.current;
        if (!container) return;

        const rect = container.getBoundingClientRect();
        const containerTop = rect.top;
        const containerHeight = rect.height;
        const viewportHeight = window.innerHeight;

        // Calculate scroll progress through the container (0 to 1)
        // Starts when container top hits viewport bottom
        // Ends when container bottom hits viewport top
        const scrollableDistance = containerHeight - viewportHeight;
        const scrolled = -containerTop;
        const progress = Math.min(
          Math.max(scrolled / scrollableDistance, 0),
          1
        );

        const frameIndex = Math.min(
          Math.floor(progress * (frameCount - 1)),
          frameCount - 1
        );

        if (frameIndex !== currentFrameRef.current) {
          currentFrameRef.current = frameIndex;
          drawFrame(frameIndex);
        }
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll(); // initial position

    return () => {
      window.removeEventListener("scroll", handleScroll);
      cancelAnimationFrame(rafRef.current);
    };
  }, [isLoaded, frameCount, drawFrame]);

  return (
    <section
      ref={containerRef}
      className="relative"
      style={{ height }}
    >
      {/* Sticky canvas that stays in viewport while container scrolls */}
      <div className="sticky top-0 h-screen flex items-center justify-center overflow-hidden bg-bg">
        {/* Loading state */}
        {!isLoaded && (
          <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
            <div className="w-48 h-1 bg-surface rounded-full overflow-hidden">
              <div
                className="h-full bg-primary rounded-full transition-all duration-300"
                style={{ width: `${loadProgress}%` }}
              />
            </div>
            <p className="text-text-muted text-sm mt-3">
              Loading experience... {loadProgress}%
            </p>
          </div>
        )}

        {/* Canvas */}
        <canvas
          ref={canvasRef}
          className={`max-w-full max-h-full object-contain transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Scroll indicator at bottom */}
        {isLoaded && (
          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
            <p className="text-text-muted text-xs tracking-widest uppercase">
              Scroll to explore
            </p>
            <svg
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              className="text-text-muted"
            >
              <path
                d="M10 4v12m0 0l-4-4m4 4l4-4"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        )}
      </div>
    </section>
  );
}
