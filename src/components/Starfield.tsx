"use client";

import { useEffect, useRef } from "react";

type Star = { x: number; y: number; size: number; base: number; twinkle: number; speed: number };
type Meteor = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  len: number;
  life: number;
  maxLife: number;
  size: number;
};

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let w = 0;
    let h = 0;
    let dpr = 1;
    let raf = 0;
    let stars: Star[] = [];
    let meteors: Meteor[] = [];
    let last = 0;
    let spawnTimer = 0;
    let meteorTimeout: number | null = null;

    // Pixel scale: render at lower resolution for a pixelated look
    const SCALE = 3;

    const rand = (min: number, max: number) => Math.random() * (max - min) + min;

    const resize = () => {
      dpr = window.devicePixelRatio || 1;
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = Math.floor((w * dpr) / SCALE);
      canvas.height = Math.floor((h * dpr) / SCALE);
      canvas.style.width = w + "px";
      canvas.style.height = h + "px";
      ctx.imageSmoothingEnabled = false;

      const count = Math.floor((canvas.width * canvas.height) / 220);
      stars = Array.from({ length: Math.max(120, Math.min(count, 420)) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() < 0.82 ? 1 : 2,
        base: rand(0.25, 0.85),
        twinkle: rand(0.4, 1.6),
        speed: rand(0.002, 0.012),
      }));
    };

    const spawnMeteor = () => {
      const fromTop = Math.random() < 0.6;
      const x = fromTop ? rand(canvas.width * 0.15, canvas.width * 1.05) : canvas.width + 10;
      const y = fromTop ? -10 : rand(-10, canvas.height * 0.45);
      const speed = rand(3.2, 5.6);
      const angle = rand(Math.PI * 0.72, Math.PI * 0.82);
      meteors.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        len: rand(18, 42),
        life: 0,
        maxLife: rand(55, 95),
        size: Math.random() < 0.5 ? 1 : 2,
      });
    };

    const renderFrame = (t: number, animate: boolean) => {
      const dt = Math.min(32, t - last || 16);
      last = t;

      ctx.fillStyle = "#070a12";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const haze = ctx.createRadialGradient(
        canvas.width * 0.75,
        canvas.height * 0.25,
        10,
        canvas.width * 0.75,
        canvas.height * 0.25,
        canvas.width * 0.5
      );
      haze.addColorStop(0, "rgba(70, 90, 160, 0.07)");
      haze.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = haze;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const s of stars) {
        const tw = animate ? (Math.sin(t * 0.001 * s.twinkle + s.x * 0.1) + 1) / 2 : 0.5;
        const a = s.base * (0.55 + tw * 0.45);
        if (animate) {
          s.y += s.speed * (dt * 0.05);
          if (s.y > canvas.height + 2) {
            s.y = -2;
            s.x = Math.random() * canvas.width;
          }
        }
        ctx.fillStyle = `rgba(210, 225, 255, ${a.toFixed(3)})`;
        ctx.fillRect(Math.floor(s.x), Math.floor(s.y), s.size, s.size);
      }

      if (!animate) return;

      spawnTimer -= dt;
      if (spawnTimer <= 0) {
        spawnMeteor();
        if (Math.random() < 0.35) {
          meteorTimeout = window.setTimeout(() => {
            if (meteors.length < 8) spawnMeteor();
          }, rand(120, 420));
        }
        spawnTimer = rand(900, 2200);
      }

      meteors = meteors.filter((m) => m.life < m.maxLife && m.x > -80 && m.y < canvas.height + 80);
      for (const m of meteors) {
        m.x += m.vx * (dt * 0.06) * 2.2;
        m.y += m.vy * (dt * 0.06) * 2.2;
        m.life += dt * 0.06;

        const progress = m.life / m.maxLife;
        const fade = progress < 0.15 ? progress / 0.15 : 1 - (progress - 0.15) / 0.85;
        const alpha = Math.max(0, Math.min(1, fade));

        const mag = Math.sqrt(m.vx * m.vx + m.vy * m.vy) || 1;
        const dx = (m.vx / mag) * m.len;
        const dy = (m.vy / mag) * m.len;
        const steps = Math.floor(m.len);
        for (let i = 0; i < steps; i++) {
          const p = i / steps;
          const tx = Math.floor(m.x - dx * p);
          const ty = Math.floor(m.y - dy * p);
          const px = tx - (tx % m.size);
          const py = ty - (ty % m.size);
          const tailAlpha = alpha * (1 - p) * 0.9;
          if (tailAlpha <= 0.01) continue;
          const r = Math.floor(200 + 55 * (1 - p));
          const g = Math.floor(220 + 35 * (1 - p));
          const b = 255;
          ctx.fillStyle = `rgba(${r},${g},${b},${tailAlpha.toFixed(3)})`;
          ctx.fillRect(px, py, m.size, m.size);
        }

        ctx.fillStyle = `rgba(255,255,255,${(alpha * 0.95).toFixed(3)})`;
        const hx = Math.floor(m.x);
        const hy = Math.floor(m.y);
        ctx.fillRect(hx, hy, m.size, m.size);
        ctx.fillStyle = `rgba(180, 220, 255, ${(alpha * 0.35).toFixed(3)})`;
        ctx.fillRect(hx - m.size, hy, m.size, m.size);
        ctx.fillRect(hx + m.size, hy, m.size, m.size);
        ctx.fillRect(hx, hy - m.size, m.size, m.size);
        ctx.fillRect(hx, hy + m.size, m.size, m.size);
      }
    };

    const draw = (t: number) => {
      renderFrame(t, !reduceMotion);
      if (!reduceMotion) raf = window.requestAnimationFrame(draw);
    };

    resize();
    spawnTimer = 600;
    renderFrame(0, false);
    if (!reduceMotion) raf = window.requestAnimationFrame(draw);
    window.addEventListener("resize", resize);

    return () => {
      window.removeEventListener("resize", resize);
      window.cancelAnimationFrame(raf);
      if (meteorTimeout) window.clearTimeout(meteorTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
      style={{ imageRendering: "pixelated" }}
    />
  );
}
