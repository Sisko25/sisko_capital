'use client';

import React, { useEffect, useRef, useState } from 'react';

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  alpha: number;
  decay: number;
  drag: number;
  gravity: number;
  twinklePhase: number;
}

interface LaunchRocket {
  launchTime: number;
  explodeTime: number;
  startX: number;
  startY: number;
  targetX: number;
  targetY: number;
  color: string;
  exploded: boolean;
  isFinale?: boolean;
  burstCount: number;
}

interface TextEmberParticle {
  x: number;
  y: number;
  originX: number;
  originY: number;
  targetX: number;
  targetY: number;
  color: string;
  size: number;
  phase: number;
  driftVx: number;
  driftVy: number;
}

function sampleTextPoints(
  text: string,
  centerX: number,
  centerY: number,
  viewportW: number,
  viewportH: number
): { x: number; y: number }[] {
  const off = document.createElement('canvas');
  const fontSize = Math.max(54, Math.min(138, Math.round(viewportW * 0.125)));
  const offW = Math.ceil(fontSize * 3.8);
  const offH = Math.ceil(fontSize * 1.5);
  off.width = offW;
  off.height = offH;

  const ctx = off.getContext('2d');
  if (!ctx) return [];

  ctx.clearRect(0, 0, offW, offH);
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = `900 ${fontSize}px ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Inter", sans-serif`;
  ctx.fillText(text, offW / 2, offH / 2);

  const imgData = ctx.getImageData(0, 0, offW, offH).data;
  const step = Math.max(4, Math.round(fontSize / 20));
  const rawPts: { x: number; y: number }[] = [];

  for (let py = 0; py < offH; py += step) {
    for (let px = 0; px < offW; px += step) {
      const alpha = imgData[(py * offW + px) * 4 + 3];
      if (alpha > 150) {
        const mappedX = centerX + (px - offW / 2);
        const mappedY = centerY + (py - offH / 2);
        if (mappedX > 16 && mappedX < viewportW - 16 && mappedY > 16 && mappedY < viewportH - 16) {
          rawPts.push({ x: mappedX, y: mappedY });
        }
      }
    }
  }

  // Cap density cleanly for smooth 60fps glow rendering
  const maxPts = 420;
  if (rawPts.length <= maxPts) return rawPts;
  const stride = rawPts.length / maxPts;
  const sampled: { x: number; y: number }[] = [];
  for (let i = 0; i < maxPts; i++) {
    sampled.push(rawPts[Math.floor(i * stride)]);
  }
  return sampled;
}

export default function NewYearFireworks() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [runId, setRunId] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    setIsDone(false);

    let width = canvas.parentElement?.clientWidth || window.innerWidth;
    let height = canvas.parentElement?.clientHeight || window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.parentElement?.clientWidth || window.innerWidth;
      height = canvas.parentElement?.clientHeight || window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const palette = ['#fbbf24', '#fef08a', '#f59e0b', '#ffffff', '#ef4444', '#00ff41'];

    // Center sky position cleanly above the Happy New Year center card
    const finaleX = width * 0.5;
    const finaleY = Math.max(88, height * 0.21);

    // Choreographed 4-second launch timeline:
    // 0.00s -> 1.85s: Opening multi-burst salvo across the Marina Bay sky
    // 1.55s -> 2.15s: Grand Finale center mortar rocket climbs to upper sky
    // 2.15s -> 4.00s: Explosive "2027" firework formation + flanking celebratory bursts
    const rockets: LaunchRocket[] = [
      {
        launchTime: 0.05,
        explodeTime: 0.62,
        startX: width * 0.2,
        startY: height * 0.96,
        targetX: width * 0.22,
        targetY: height * 0.26,
        color: '#fbbf24',
        exploded: false,
        burstCount: 72,
      },
      {
        launchTime: 0.28,
        explodeTime: 0.88,
        startX: width * 0.8,
        startY: height * 0.96,
        targetX: width * 0.78,
        targetY: height * 0.24,
        color: '#ef4444',
        exploded: false,
        burstCount: 76,
      },
      {
        launchTime: 0.62,
        explodeTime: 1.24,
        startX: width * 0.36,
        startY: height * 0.96,
        targetX: width * 0.34,
        targetY: height * 0.19,
        color: '#fef08a',
        exploded: false,
        burstCount: 80,
      },
      {
        launchTime: 0.95,
        explodeTime: 1.55,
        startX: width * 0.66,
        startY: height * 0.96,
        targetX: width * 0.68,
        targetY: height * 0.21,
        color: '#00ff41',
        exploded: false,
        burstCount: 76,
      },
      // Centerpiece "2027" Grand Finale Mortar
      {
        launchTime: 1.5,
        explodeTime: 2.15,
        startX: finaleX,
        startY: height * 0.96,
        targetX: finaleX,
        targetY: finaleY,
        color: '#fef08a',
        exploded: false,
        isFinale: true,
        burstCount: 95,
      },
      // Flanking gold/crimson bursts framing "2027"
      {
        launchTime: 2.15,
        explodeTime: 2.7,
        startX: width * 0.14,
        startY: height * 0.96,
        targetX: width * 0.15,
        targetY: height * 0.32,
        color: '#f59e0b',
        exploded: false,
        burstCount: 68,
      },
      {
        launchTime: 2.3,
        explodeTime: 2.86,
        startX: width * 0.86,
        startY: height * 0.96,
        targetX: width * 0.85,
        targetY: height * 0.32,
        color: '#ef4444',
        exploded: false,
        burstCount: 68,
      },
    ];

    const sparks: SparkParticle[] = [];
    let textEmbers: TextEmberParticle[] = [];
    let finaleBurstAt = -1;

    const spawnBurst = (cx: number, cy: number, mainColor: string, count: number) => {
      for (let i = 0; i < count; i++) {
        const ang = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.16;
        const speed = 1.6 + Math.random() * 4.8;
        const isCore = i % 4 === 0;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - 0.35,
          color: isCore ? '#ffffff' : i % 3 === 0 ? palette[i % palette.length] : mainColor,
          size: isCore ? 2.6 : 1.5 + Math.random() * 1.8,
          alpha: 1.0,
          decay: 0.012 + Math.random() * 0.014,
          drag: 0.965,
          gravity: 0.055,
          twinklePhase: Math.random() * Math.PI * 2,
        });
      }
    };

    const spawn2027Formation = (cx: number, cy: number, tSec: number) => {
      finaleBurstAt = tSec;
      // Outer celebratory halo ring burst
      spawnBurst(cx, cy, '#fbbf24', 86);

      const pts = sampleTextPoints('2027', cx, cy, width, height);
      textEmbers = pts.map((pt, idx) => {
        const color =
          idx % 7 === 0
            ? '#ffffff'
            : idx % 9 === 0
            ? '#00ff41'
            : idx % 2 === 0
            ? '#fbbf24'
            : '#fef08a';
        return {
          x: cx,
          y: cy,
          originX: cx + (Math.random() - 0.5) * 14,
          originY: cy + (Math.random() - 0.5) * 14,
          targetX: pt.x,
          targetY: pt.y,
          color,
          size: idx % 5 === 0 ? 2.9 : 2.1,
          phase: Math.random() * Math.PI * 2,
          driftVx: (Math.random() - 0.5) * 0.55,
          driftVy: 0.35 + Math.random() * 0.75,
        };
      });
    };

    let animId = 0;
    let isDisposed = false;
    const startTs = performance.now();
    // 4.0s main choreographed firework show + gentle 0.75s ember fade-out
    const showEndSec = 4.0;
    const totalDurationSec = 4.75;

    const frame = (now: number) => {
      if (isDisposed) return;

      const t = (now - startTs) / 1000;
      if (t >= totalDurationSec) {
        ctx.clearRect(0, 0, width, height);
        setIsDone(true);
        return;
      }

      animId = requestAnimationFrame(frame);

      // Clear canvas cleanly with slight trail persistence via transparent fade
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0, 0, 0, 0.24)';
      ctx.fillRect(0, 0, width, height);

      ctx.globalCompositeOperation = 'lighter';

      // Global fade-out after 4.0s so the animation ends cleanly at 4 seconds
      const endFade = t <= showEndSec ? 1.0 : Math.max(0, 1.0 - (t - showEndSec) / (totalDurationSec - showEndSec));

      // 1. Update & draw ascending mortar rockets
      for (let i = 0; i < rockets.length; i++) {
        const r = rockets[i];
        if (t < r.launchTime) continue;

        if (!r.exploded && t >= r.explodeTime) {
          r.exploded = true;
          if (r.isFinale) {
            spawn2027Formation(r.targetX, r.targetY, t);
          } else {
            spawnBurst(r.targetX, r.targetY, r.color, r.burstCount);
          }
          continue;
        }

        if (!r.exploded) {
          const frac = Math.min(1, (t - r.launchTime) / (r.explodeTime - r.launchTime));
          // Ease-out upward climb
          const ease = 1 - Math.pow(1 - frac, 2.2);
          const rx = r.startX + (r.targetX - r.startX) * ease;
          const ry = r.startY + (r.targetY - r.startY) * ease;

          // Bright rocket head
          ctx.beginPath();
          ctx.arc(rx, ry, r.isFinale ? 3.8 : 2.6, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowBlur = r.isFinale ? 18 : 12;
          ctx.shadowColor = r.color;
          ctx.fill();

          // Rocket tail sparks
          for (let s = 0; s < (r.isFinale ? 3 : 2); s++) {
            sparks.push({
              x: rx + (Math.random() - 0.5) * 3,
              y: ry + Math.random() * 4,
              vx: (Math.random() - 0.5) * 0.8,
              vy: 0.7 + Math.random() * 1.4,
              color: s === 0 ? '#fef08a' : r.color,
              size: 1.4 + Math.random() * 1.1,
              alpha: 0.9,
              decay: 0.05,
              drag: 0.95,
              gravity: 0.04,
              twinklePhase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      // 2. Update & draw burst sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.vx *= sp.drag;
        sp.vy = sp.vy * sp.drag + sp.gravity;
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.alpha -= sp.decay;

        if (sp.alpha <= 0.02) {
          sparks.splice(i, 1);
          continue;
        }

        const twinkle = 0.72 + 0.28 * Math.sin(t * 22 + sp.twinklePhase);
        ctx.globalAlpha = Math.max(0, sp.alpha * twinkle * endFade);
        ctx.shadowBlur = 10;
        ctx.shadowColor = sp.color;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size, 0, Math.PI * 2);
        ctx.fill();
      }

      // 3. Update & draw explosive "2027" Firework Formation (2.15s -> 4.0s+)
      if (finaleBurstAt >= 0 && textEmbers.length > 0) {
        const dt = t - finaleBurstAt;

        // Initial detonation shockwave flash ring
        if (dt < 0.55) {
          const ringFrac = dt / 0.55;
          ctx.globalAlpha = (1 - ringFrac) * 0.65 * endFade;
          ctx.strokeStyle = '#fef08a';
          ctx.lineWidth = 2.5 * (1 - ringFrac);
          ctx.shadowBlur = 22;
          ctx.shadowColor = '#fbbf24';
          ctx.beginPath();
          ctx.arc(finaleX, finaleY, 16 + ringFrac * Math.min(width * 0.24, 210), 0, Math.PI * 2);
          ctx.stroke();
        }

        // Smooth cubic-out expansion from explosion center into crisp "2027" digits
        const expandT = Math.min(1, dt / 0.52);
        const easeOut = 1 - Math.pow(1 - expandT, 3);

        // Subtle gravity sag near the very end (> 3.7s) like real falling firework embers
        const sagT = Math.max(0, t - 3.65);

        for (let i = 0; i < textEmbers.length; i++) {
          const p = textEmbers[i];
          const px = p.originX + (p.targetX - p.originX) * easeOut + p.driftVx * sagT * 18;
          const py =
            p.originY +
            (p.targetY - p.originY) * easeOut +
            p.driftVy * sagT * 24 +
            sagT * sagT * 16;

          const shimmer = 0.72 + 0.28 * Math.sin(t * 24 + p.phase);
          ctx.globalAlpha = Math.max(0, shimmer * endFade);
          ctx.shadowBlur = 14;
          ctx.shadowColor = p.color;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(px, py, p.size * (0.9 + 0.2 * shimmer), 0, Math.PI * 2);
          ctx.fill();

          // Occasional crackling mini-sparks cascading off the "2027" digits
          if (expandT > 0.75 && t < showEndSec && Math.random() < 0.018) {
            sparks.push({
              x: px,
              y: py,
              vx: (Math.random() - 0.5) * 0.9,
              vy: 0.4 + Math.random() * 1.1,
              color: '#fef08a',
              size: 1.2,
              alpha: 0.85,
              decay: 0.035,
              drag: 0.97,
              gravity: 0.05,
              twinklePhase: Math.random() * Math.PI * 2,
            });
          }
        }
      }

      ctx.globalAlpha = 1;
      ctx.shadowBlur = 0;
    };

    animId = requestAnimationFrame(frame);
    window.addEventListener('resize', resize);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, [runId]);

  return (
    <>
      <canvas
        ref={canvasRef}
        className="pointer-events-none absolute inset-0 z-[15] w-full h-full"
        aria-hidden="true"
      />
      {isDone && (
        <button
          type="button"
          onClick={() => setRunId((prev) => prev + 1)}
          className="absolute bottom-6 right-5 sm:bottom-8 sm:right-8 z-20 inline-flex items-center gap-2 rounded-full bg-black/65 hover:bg-amber-400/20 backdrop-blur-md border border-amber-400/40 px-3.5 py-2 text-[10px] sm:text-xs font-mono uppercase tracking-wider text-amber-300 hover:text-amber-200 transition-all shadow-lg"
        >
          <span className="text-[#00ff41]">✦</span>
          Replay 2027 Fireworks
        </button>
      )}
    </>
  );
}
