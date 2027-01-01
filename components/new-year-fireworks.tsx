'use client';

import React, { useEffect, useRef, useState } from 'react';

type SpriteKey = 'gold' | 'champagne' | 'red' | 'green';

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  radius: number;
  sprite: SpriteKey;
}

interface Rocket {
  launchAt: number;
  burstAt: number;
  sx: number;
  sy: number;
  tx: number;
  ty: number;
  sprite: SpriteKey;
  exploded: boolean;
  isFinale?: boolean;
}

interface DigitDot {
  ox: number;
  oy: number;
  tx: number;
  ty: number;
  sprite: SpriteKey;
  radius: number;
  phase: number;
}

// Pre-render tiny 20x20 radial glow sprites ONCE so frames never use expensive ctx.shadowBlur
function createGlowSprite(coreHex: string, midRgba: string): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = 20;
  c.height = 20;
  const gCtx = c.getContext('2d');
  if (gCtx) {
    const grad = gCtx.createRadialGradient(10, 10, 0.5, 10, 10, 10);
    grad.addColorStop(0, '#ffffff');
    grad.addColorStop(0.28, coreHex);
    grad.addColorStop(0.65, midRgba);
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    gCtx.fillStyle = grad;
    gCtx.fillRect(0, 0, 20, 20);
  }
  return c;
}

function sample2027Points(
  cx: number,
  cy: number,
  vw: number,
  vh: number
): { x: number; y: number }[] {
  const off = document.createElement('canvas');
  const fontSize = Math.max(52, Math.min(124, Math.round(vw * 0.115)));
  const w = Math.ceil(fontSize * 3.6);
  const h = Math.ceil(fontSize * 1.4);
  off.width = w;
  off.height = h;

  const oCtx = off.getContext('2d');
  if (!oCtx) return [];

  oCtx.fillStyle = '#fff';
  oCtx.textAlign = 'center';
  oCtx.textBaseline = 'middle';
  oCtx.font = `900 ${fontSize}px ui-sans-serif, system-ui, -apple-system, sans-serif`;
  oCtx.fillText('2027', w / 2, h / 2);

  const data = oCtx.getImageData(0, 0, w, h).data;
  const step = Math.max(5, Math.round(fontSize / 15));
  const raw: { x: number; y: number }[] = [];

  for (let py = 0; py < h; py += step) {
    for (let px = 0; px < w; px += step) {
      if (data[(py * w + px) * 4 + 3] > 150) {
        const mx = cx + (px - w / 2);
        const my = cy + (py - h / 2);
        if (mx > 12 && mx < vw - 12 && my > 12 && my < vh - 12) {
          raw.push({ x: mx, y: my });
        }
      }
    }
  }

  // Keep super lean (~145 points max) for <0.1ms per frame
  const maxPts = 145;
  if (raw.length <= maxPts) return raw;
  const stride = raw.length / maxPts;
  const out: { x: number; y: number }[] = [];
  for (let i = 0; i < maxPts; i++) {
    out.push(raw[Math.floor(i * stride)]);
  }
  return out;
}

export default function NewYearFireworks() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [runId, setRunId] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    setIsDone(false);
  }, [runId]);

  useEffect(() => {
    if (isDone) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    // 1x CSS pixel resolution (no Retina 4x fill-rate overhead)
    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    canvas.width = width;
    canvas.height = height;

    const sprites: Record<SpriteKey, HTMLCanvasElement> = {
      gold: createGlowSprite('#fbbf24', 'rgba(245, 158, 11, 0.28)'),
      champagne: createGlowSprite('#fef08a', 'rgba(253, 224, 71, 0.26)'),
      red: createGlowSprite('#f87171', 'rgba(239, 68, 68, 0.26)'),
      green: createGlowSprite('#4ade80', 'rgba(0, 255, 65, 0.26)'),
    };

    const finaleX = width * 0.5;
    const finaleY = Math.max(85, height * 0.21);

    // Lightweight 3-rocket 4.0s choreography
    const rockets: Rocket[] = [
      {
        launchAt: 0.08,
        burstAt: 0.72,
        sx: width * 0.24,
        sy: height * 0.92,
        tx: width * 0.26,
        ty: height * 0.25,
        sprite: 'gold',
        exploded: false,
      },
      {
        launchAt: 0.42,
        burstAt: 1.08,
        sx: width * 0.76,
        sy: height * 0.92,
        tx: width * 0.74,
        ty: height * 0.24,
        sprite: 'red',
        exploded: false,
      },
      {
        launchAt: 1.15,
        burstAt: 1.85,
        sx: finaleX,
        sy: height * 0.94,
        tx: finaleX,
        ty: finaleY,
        sprite: 'champagne',
        exploded: false,
        isFinale: true,
      },
    ];

    const sparks: Spark[] = [];
    let digitDots: DigitDot[] = [];
    let finaleStart = -1;

    const spawnLightBurst = (cx: number, cy: number, main: SpriteKey, count: number) => {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + (i % 3) * 0.08;
        const spd = 1.8 + (i % 5) * 0.75;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * spd,
          vy: Math.sin(ang) * spd - 0.3,
          alpha: 1,
          decay: 0.018 + (i % 4) * 0.004,
          radius: i % 3 === 0 ? 7.5 : 5.5,
          sprite: i % 6 === 0 ? 'champagne' : main,
        });
      }
    };

    const spawn2027 = (cx: number, cy: number, nowSec: number) => {
      finaleStart = nowSec;
      spawnLightBurst(cx, cy, 'gold', 30);
      const pts = sample2027Points(cx, cy, width, height);
      digitDots = pts.map((p, idx) => ({
        ox: cx,
        oy: cy,
        tx: p.x,
        ty: p.y,
        sprite: idx % 10 === 0 ? 'green' : idx % 2 === 0 ? 'gold' : 'champagne',
        radius: idx % 4 === 0 ? 7.5 : 6.0,
        phase: (idx * 0.7) % (Math.PI * 2),
      }));
    };

    let animId = 0;
    let disposed = false;
    const t0 = performance.now();
    const durationSec = 4.0;

    const tick = (now: number) => {
      if (disposed) return;
      const t = (now - t0) / 1000;

      if (t >= durationSec) {
        ctx.clearRect(0, 0, width, height);
        setIsDone(true);
        return;
      }

      animId = requestAnimationFrame(tick);

      // Fast hardware clear + additive sprite blit (ZERO shadowBlur)
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const endFade = t < 3.45 ? 1.0 : Math.max(0, 1.0 - (t - 3.45) / 0.55);

      // 1. Rockets
      for (let i = 0; i < rockets.length; i++) {
        const r = rockets[i];
        if (t < r.launchAt || r.exploded) continue;

        if (t >= r.burstAt) {
          r.exploded = true;
          if (r.isFinale) {
            spawn2027(r.tx, r.ty, t);
          } else {
            spawnLightBurst(r.tx, r.ty, r.sprite, 28);
          }
          continue;
        }

        const u = (t - r.launchAt) / (r.burstAt - r.launchAt);
        const ease = 1 - (1 - u) * (1 - u);
        const rx = r.sx + (r.tx - r.sx) * ease;
        const ry = r.sy + (r.ty - r.sy) * ease;

        // Simple light streak line + pre-baked head sprite
        ctx.globalAlpha = 0.65 * endFade;
        ctx.strokeStyle = '#fde68a';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - (r.tx - r.sx) * 0.06, ry + 22);
        ctx.stroke();

        ctx.globalAlpha = endFade;
        const spr = sprites[r.sprite];
        ctx.drawImage(spr, rx - 8, ry - 8, 16, 16);
      }

      // 2. Sparks (compact swap-pop removal, zero splice overhead)
      let activeCount = sparks.length;
      for (let i = activeCount - 1; i >= 0; i--) {
        const s = sparks[i];
        s.vx *= 0.965;
        s.vy = s.vy * 0.965 + 0.048;
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;

        if (s.alpha <= 0.03) {
          sparks[i] = sparks[activeCount - 1];
          activeCount--;
          continue;
        }

        ctx.globalAlpha = s.alpha * endFade;
        const d = s.radius * 2;
        ctx.drawImage(sprites[s.sprite], s.x - s.radius, s.y - s.radius, d, d);
      }
      sparks.length = activeCount;

      // 3. "2027" Formation (1.85s -> 4.00s)
      if (finaleStart >= 0 && digitDots.length > 0) {
        const dt = t - finaleStart;
        const u = Math.min(1, dt / 0.48);
        const ease = 1 - (1 - u) * (1 - u) * (1 - u);
        const sag = dt > 1.5 ? (dt - 1.5) * 8 : 0;

        for (let i = 0; i < digitDots.length; i++) {
          const d = digitDots[i];
          const px = d.ox + (d.tx - d.ox) * ease;
          const py = d.oy + (d.ty - d.oy) * ease + sag;
          const twinkle = 0.78 + 0.22 * Math.sin(t * 16 + d.phase);
          ctx.globalAlpha = twinkle * endFade;
          const size = d.radius * 2;
          ctx.drawImage(sprites[d.sprite], px - d.radius, py - d.radius, size, size);
        }
      }

      ctx.globalAlpha = 1;
    };

    animId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(animId);
    };
  }, [runId, isDone]);

  // Completely unmount the <canvas> after the 4s animation finishes = 0% CPU/GPU & 0 VRAM
  if (isDone) {
    return (
      <button
        type="button"
        onClick={() => setRunId((prev) => prev + 1)}
        className="absolute bottom-6 right-5 sm:bottom-8 sm:right-8 z-20 inline-flex items-center gap-2 rounded-full bg-black/65 hover:bg-amber-400/20 backdrop-blur-md border border-amber-400/40 px-3.5 py-2 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-amber-300 hover:text-amber-200 transition-all shadow-lg"
      >
        <span className="text-[#00ff41]">✦</span>
        Replay 2027
      </button>
    );
  }

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-[15] w-full h-full"
      aria-hidden="true"
    />
  );
}
