"use client";

import { useEffect, useRef, useState } from "react";

type SkinRevealProps = {
  before: string;
  after: string;
  alt: string;
  className?: string;
};

type Point = { x: number; y: number };

const SPACING = 0.3;
const GLOW = 900;
const COMPLETE_AT = 0.8;
const COMPLETE_DURATION = 900;
const HINT_DURATION = 1800;

function drawCover(ctx: CanvasRenderingContext2D, img: HTMLImageElement, width: number, height: number) {
  const scale = Math.max(width / img.naturalWidth, height / img.naturalHeight);
  const w = img.naturalWidth * scale;
  const h = img.naturalHeight * scale;
  ctx.drawImage(img, (width - w) / 2, (height - h) / 2, w, h);
}

export function SkinReveal({ before, after, alt, className = "" }: SkinRevealProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const resetRef = useRef<() => void>(() => {});
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const wrap = wrapRef.current;
    const canvas = canvasRef.current;
    const cursor = cursorRef.current;
    if (!wrap || !canvas || !cursor) return;

    const ctx = canvas.getContext("2d");
    const mask = document.createElement("canvas");
    const mctx = mask.getContext("2d", { willReadFrequently: true });
    if (!ctx || !mctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const img = new Image();
    img.src = after;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let last: Point | null = null;
    let head: (Point & { born: number }) | null = null;
    let frame = 0;
    let dirty = true;
    let lastMeasure = 0;
    let completeFrom = 0;
    let hintFrom = reduceMotion ? -1 : 0;

    const radius = () => Math.min(width, height) * 0.14;

    const resize = () => {
      const rect = wrap.getBoundingClientRect();
      let snapshot: HTMLCanvasElement | null = null;
      if (mask.width) {
        snapshot = document.createElement("canvas");
        snapshot.width = mask.width;
        snapshot.height = mask.height;
        snapshot.getContext("2d")?.drawImage(mask, 0, 0);
      }
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      for (const c of [canvas, mask]) {
        c.width = Math.round(width * dpr);
        c.height = Math.round(height * dpr);
      }
      if (snapshot) mctx.drawImage(snapshot, 0, 0, mask.width, mask.height);
      dirty = true;
    };

    const brush = ({ x, y }: Point) => {
      const r = radius();
      for (let i = 0; i < 3; i++) {
        const bx = (x + (Math.random() - 0.5) * r * 0.6) * dpr;
        const by = (y + (Math.random() - 0.5) * r * 0.6) * dpr;
        const br = r * (0.7 + Math.random() * 0.5) * dpr;
        const g = mctx.createRadialGradient(bx, by, 0, bx, by, br);
        g.addColorStop(0, "rgba(0,0,0,0.85)");
        g.addColorStop(0.6, "rgba(0,0,0,0.5)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        mctx.fillStyle = g;
        mctx.beginPath();
        mctx.arc(bx, by, br, 0, Math.PI * 2);
        mctx.fill();
      }
    };

    const paint = (p: Point) => {
      if (completeFrom) return;
      if (last) {
        const dx = p.x - last.x;
        const dy = p.y - last.y;
        const gap = radius() * SPACING;
        const dist = Math.hypot(dx, dy);
        if (dist < gap) return;
        const steps = Math.floor(dist / gap);
        for (let i = 1; i <= steps; i++) brush({ x: last.x + (dx * i) / steps, y: last.y + (dy * i) / steps });
      } else {
        brush(p);
      }
      last = p;
      head = { ...p, born: performance.now() };
      dirty = true;
    };

    const measure = () => {
      const data = mctx.getImageData(0, 0, mask.width, mask.height).data;
      const cx = mask.width / 2;
      const cy = mask.height / 2;
      const rx = cx * 0.85;
      const ry = cy * 0.85;
      let inside = 0;
      let covered = 0;
      for (let y = 0; y < mask.height; y += 4) {
        for (let x = 0; x < mask.width; x += 4) {
          const nx = (x - cx) / rx;
          const ny = (y - cy) / ry;
          if (nx * nx + ny * ny > 1) continue;
          inside++;
          if (data[(y * mask.width + x) * 4 + 3] > 150) covered++;
        }
      }
      const ratio = inside ? covered / inside : 0;
      if (ratio >= COMPLETE_AT) {
        completeFrom = performance.now();
        cursor.style.opacity = "0";
        setProgress(1);
      } else {
        setProgress(ratio);
      }
    };

    const moveCursor = ({ x, y }: Point) => {
      cursor.style.transform = `translate(${x}px, ${y}px)`;
    };

    const runHint = (now: number) => {
      const t = (now - hintFrom) / HINT_DURATION;
      if (t < 0) return;
      if (t >= 1) {
        hintFrom = -1;
        last = null;
        cursor.style.opacity = "0";
        return;
      }
      const e = 1 - Math.pow(1 - t, 3);
      const p = { x: width * (0.42 + 0.16 * e), y: height * (0.5 + 0.05 * Math.sin(e * Math.PI * 2)) };
      cursor.style.opacity = "1";
      moveCursor(p);
      paint(p);
    };

    const runCompletion = (now: number) => {
      const t = Math.min(1, (now - completeFrom) / COMPLETE_DURATION);
      mctx.fillStyle = `rgba(0,0,0,${t < 1 ? 0.06 + t * 0.1 : 1})`;
      mctx.fillRect(0, 0, mask.width, mask.height);
      dirty = true;
      return t >= 1;
    };

    let completed = false;

    const render = (now: number) => {
      frame = requestAnimationFrame(render);

      if (hintFrom > 0) runHint(now);
      if (completeFrom && !completed) completed = runCompletion(now);

      const glowing = head !== null && now - head.born < GLOW;
      if (!dirty && !glowing) return;

      if (dirty && !completeFrom && now - lastMeasure > 200) {
        lastMeasure = now;
        measure();
      }

      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      if (!img.complete || !img.naturalWidth) return;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      drawCover(ctx, img, width, height);
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.globalCompositeOperation = "destination-in";
      ctx.drawImage(mask, 0, 0);

      if (head && glowing) {
        const age = (now - head.born) / GLOW;
        const r = radius() * 1.3 * dpr;
        const gx = head.x * dpr;
        const gy = head.y * dpr;
        const g = ctx.createRadialGradient(gx, gy, 0, gx, gy, r);
        g.addColorStop(0, `rgba(255,246,236,${0.14 * (1 - age)})`);
        g.addColorStop(1, "rgba(255,246,236,0)");
        ctx.globalCompositeOperation = "source-atop";
        ctx.fillStyle = g;
        ctx.fillRect(gx - r, gy - r, r * 2, r * 2);
      }
      ctx.globalCompositeOperation = "source-over";
      dirty = false;
    };

    const onMove = (e: PointerEvent) => {
      if (hintFrom > 0 || completeFrom) return;
      const rect = wrap.getBoundingClientRect();
      const p = { x: e.clientX - rect.left, y: e.clientY - rect.top };
      paint(p);
      if (e.pointerType === "mouse") {
        moveCursor(p);
        cursor.style.opacity = "1";
      }
    };

    const onLeave = () => {
      last = null;
      if (hintFrom <= 0) cursor.style.opacity = "0";
    };

    resetRef.current = () => {
      mctx.clearRect(0, 0, mask.width, mask.height);
      completeFrom = 0;
      completed = false;
      last = null;
      head = null;
      dirty = true;
      setProgress(0);
      if (!reduceMotion) hintFrom = performance.now() + 200;
    };

    img.onload = () => {
      dirty = true;
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(wrap);

    const visibility = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (hintFrom === 0) hintFrom = performance.now() + 400;
          if (!frame) frame = requestAnimationFrame(render);
        } else {
          cancelAnimationFrame(frame);
          frame = 0;
        }
      },
      { threshold: 0.5 },
    );
    visibility.observe(wrap);

    wrap.addEventListener("pointermove", onMove);
    wrap.addEventListener("pointerleave", onLeave);

    return () => {
      cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      wrap.removeEventListener("pointermove", onMove);
      wrap.removeEventListener("pointerleave", onLeave);
    };
  }, [after]);

  const percent = Math.round(progress * 100);
  const done = progress >= 1;

  return (
    <figure className="flex flex-col items-center gap-6">
      <div ref={wrapRef} className={`relative cursor-none touch-pan-y overflow-hidden select-none ${className}`}>
        <img src={before} alt={`${alt}, antes do tratamento`} className="absolute inset-0 h-full w-full object-cover" draggable={false} />
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <img src={after} alt={`${alt}, depois do tratamento`} className="sr-only" />
        <div
          ref={cursorRef}
          aria-hidden
          className="pointer-events-none absolute top-0 left-0 opacity-0 transition-opacity duration-300"
        >
          <div className="flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-cream/90 text-micro uppercase tracking-eyebrow text-cream backdrop-blur-xs">
            Tratar
          </div>
        </div>
      </div>

      <figcaption className="flex w-full max-w-xs flex-col items-center gap-3">
        <div className="flex w-full items-baseline justify-between text-micro uppercase tracking-eyebrow text-muted">
          <span>{done ? "Tratamento concluído" : "Pele tratada"}</span>
          <span className="font-serif text-sm tracking-normal text-caramel normal-case italic">{percent}%</span>
        </div>
        <div className="h-px w-full bg-line">
          <div className="h-px bg-caramel transition-all duration-500 ease-luxe" style={{ width: `${percent}%` }} />
        </div>
        <button
          type="button"
          onClick={() => resetRef.current()}
          className={`text-micro uppercase tracking-eyebrow text-caramel transition-opacity duration-500 hover:text-caramel-dark ${
            percent > 0 ? "opacity-100" : "pointer-events-none opacity-0"
          }`}
        >
          Recomeçar
        </button>
      </figcaption>
    </figure>
  );
}
