"use client";

import { useEffect, useRef } from "react";
import { useScroll, useMotionValueEvent } from "framer-motion";
import type { RefObject } from "react";

const TOTAL_FRAMES = 76;
const FRAME_PATH = (i: number) =>
  `/sequence/frame_${String(i).padStart(2, "0")}_delay-0.066s.png`;

function drawCover(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  cw: number,
  ch: number
) {
  const ir = img.naturalWidth / img.naturalHeight;
  const cr = cw / ch;
  let dw: number, dh: number, ox: number, oy: number;
  if (cr > ir) {
    dw = cw; dh = cw / ir; ox = 0; oy = (ch - dh) / 2;
  } else {
    dh = ch; dw = ch * ir; ox = (cw - dw) / 2; oy = 0;
  }
  ctx.drawImage(img, ox, oy, dw, dh);
}

interface Props {
  sectionRef: RefObject<HTMLElement | null>;
}

export default function ScrollyCanvas({ sectionRef }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const framesRef = useRef<HTMLImageElement[]>([]);
  const currentFrameRef = useRef(0);
  const rafRef = useRef<number | null>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end end"],
  });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const setSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const frame = framesRef.current[currentFrameRef.current];
      if (frame?.complete && frame.naturalWidth > 0) {
        const ctx = canvas.getContext("2d");
        if (ctx) drawCover(ctx, frame, canvas.width, canvas.height);
      }
    };

    setSize();
    window.addEventListener("resize", setSize);

    // Preload all frames
    const images: HTMLImageElement[] = new Array(TOTAL_FRAMES);
    for (let i = 0; i < TOTAL_FRAMES; i++) {
      const img = new Image();
      img.src = FRAME_PATH(i);
      img.onload = () => {
        if (i === 0) {
          const ctx = canvas.getContext("2d");
          if (ctx) drawCover(ctx, img, canvas.width, canvas.height);
        }
      };
      images[i] = img;
    }
    framesRef.current = images;

    return () => window.removeEventListener("resize", setSize);
  }, []);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const index = Math.min(
      TOTAL_FRAMES - 1,
      Math.round(latest * (TOTAL_FRAMES - 1))
    );
    if (index === currentFrameRef.current) return;
    currentFrameRef.current = index;

    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(() => {
      const canvas = canvasRef.current;
      const frame = framesRef.current[index];
      if (!canvas || !frame?.complete || frame.naturalWidth === 0) return;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      drawCover(ctx, frame, canvas.width, canvas.height);
    });
  });

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full"
      style={{ display: "block" }}
    />
  );
}
