import React, { useEffect, useRef } from 'react';

interface KineticFluidCanvasProps {
  theme: 'dark' | 'light';
}

/**
 * Lusion-inspired real-time 3D-projected organic silk ribbon canvas.
 * Reacts fluidly to pointer position, velocity, touch, and scroll depth at 60fps.
 * Automatically pauses when scrolled out of viewport to keep CPU near zero.
 */
const KineticFluidCanvas: React.FC<KineticFluidCanvasProps> = ({ theme }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const themeRef = useRef(theme);
  themeRef.current = theme;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let rafId = 0;
    let isVisible = true;
    let time = 0;

    // Spring-damped pointer physics state
    const pointer = {
      x: 0.65,
      y: 0.42,
      tx: 0.65,
      ty: 0.42,
      vx: 0,
      vy: 0,
      energy: 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      const dx = nx - pointer.tx;
      const dy = ny - pointer.ty;
      pointer.vx = Math.max(-0.08, Math.min(0.08, dx));
      pointer.vy = Math.max(-0.08, Math.min(0.08, dy));
      pointer.tx = Math.max(-0.2, Math.min(1.2, nx));
      pointer.ty = Math.max(-0.2, Math.min(1.2, ny));
      pointer.energy = Math.min(1.4, pointer.energy + Math.hypot(dx, dy) * 5.5);
    };

    const ribbonConfigs = [
      { amp: 56, freq: 1.55, speed: 0.52, phase: 0.0, yRatio: 0.28, width: 1.9, gold: true, alpha: 0.34 },
      { amp: 74, freq: 1.2, speed: 0.38, phase: 1.1, yRatio: 0.38, width: 1.25, gold: false, alpha: 0.14 },
      { amp: 64, freq: 1.85, speed: 0.62, phase: 2.3, yRatio: 0.48, width: 2.2, gold: true, alpha: 0.42 },
      { amp: 88, freq: 1.05, speed: 0.34, phase: 3.5, yRatio: 0.56, width: 1.1, gold: false, alpha: 0.12 },
      { amp: 52, freq: 2.1, speed: 0.72, phase: 4.4, yRatio: 0.64, width: 1.6, gold: true, alpha: 0.28 },
      { amp: 70, freq: 1.4, speed: 0.44, phase: 5.2, yRatio: 0.74, width: 1.0, gold: false, alpha: 0.1 },
    ];

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      const isDark = themeRef.current === 'dark';
      const scrollY = window.scrollY || 0;
      const scrollFactor = Math.min(1.2, scrollY / Math.max(1, height));

      // Smooth spring integration for pointer
      pointer.x += (pointer.tx - pointer.x) * 0.065;
      pointer.y += (pointer.ty - pointer.y) * 0.065;
      pointer.energy *= 0.94;

      const px = pointer.x * width;
      const py = pointer.y * height;

      // Ambient sculptural orb glow centered near pointer-influenced zone
      const orbX = width * 0.62 + (pointer.x - 0.5) * 140;
      const orbY = height * 0.44 + (pointer.y - 0.5) * 100 - scrollFactor * 55;
      const orbGrad = ctx.createRadialGradient(
        orbX,
        orbY,
        10,
        orbX,
        orbY,
        Math.max(width, height) * 0.44
      );
      if (isDark) {
        orbGrad.addColorStop(0, `rgba(212, 168, 83, ${0.13 + pointer.energy * 0.04})`);
        orbGrad.addColorStop(0.45, 'rgba(212, 168, 83, 0.03)');
        orbGrad.addColorStop(1, 'rgba(10, 11, 13, 0)');
      } else {
        orbGrad.addColorStop(0, `rgba(154, 111, 31, ${0.11 + pointer.energy * 0.03})`);
        orbGrad.addColorStop(0.45, 'rgba(154, 111, 31, 0.025)');
        orbGrad.addColorStop(1, 'rgba(247, 245, 240, 0)');
      }
      ctx.fillStyle = orbGrad;
      ctx.fillRect(0, 0, width, height);

      // Draw fluid sculptural ribbons
      const segments = Math.max(36, Math.min(72, Math.floor(width / 22)));

      for (let r = 0; r < ribbonConfigs.length; r++) {
        const cfg = ribbonConfigs[r];
        const baseY = height * cfg.yRatio - scrollFactor * (35 + r * 14);
        const points: Array<{ x: number; y: number }> = [];

        for (let i = 0; i <= segments; i++) {
          const u = i / segments;
          const x = -40 + u * (width + 80);

          // Multi-harmonic wave + 3D perspective envelope
          const envelope = Math.sin(u * Math.PI);
          const wave1 = Math.sin(u * Math.PI * cfg.freq * 2 + time * cfg.speed + cfg.phase);
          const wave2 = Math.cos(u * Math.PI * (cfg.freq * 1.3) - time * cfg.speed * 0.7 + r);
          let y = baseY + (wave1 * cfg.amp + wave2 * (cfg.amp * 0.38)) * (0.45 + envelope * 0.75);

          // Organic magnetic repulsion / fluid bend near pointer
          const distX = x - px;
          const distY = y - py;
          const dist = Math.hypot(distX, distY);
          const influenceRadius = 260;
          if (dist < influenceRadius) {
            const pull = Math.pow(1 - dist / influenceRadius, 2);
            const dir = distY >= 0 ? 1 : -1;
            y += dir * pull * (54 + pointer.energy * 34);
          }

          points.push({ x, y });
        }

        // Stroke smooth quadratic curve through midpoints
        const strokeGrad = ctx.createLinearGradient(0, 0, width, 0);
        const baseAlpha = isDark ? cfg.alpha : cfg.alpha * 0.92;
        if (cfg.gold) {
          const rgb = isDark ? '212, 168, 83' : '154, 111, 31';
          strokeGrad.addColorStop(0, `rgba(${rgb}, 0)`);
          strokeGrad.addColorStop(0.22, `rgba(${rgb}, ${baseAlpha * 0.7})`);
          strokeGrad.addColorStop(0.55, `rgba(${rgb}, ${baseAlpha})`);
          strokeGrad.addColorStop(0.85, `rgba(${rgb}, ${baseAlpha * 0.55})`);
          strokeGrad.addColorStop(1, `rgba(${rgb}, 0)`);
        } else {
          const rgb = isDark ? '243, 242, 238' : '17, 19, 24';
          strokeGrad.addColorStop(0, `rgba(${rgb}, 0)`);
          strokeGrad.addColorStop(0.3, `rgba(${rgb}, ${baseAlpha})`);
          strokeGrad.addColorStop(0.75, `rgba(${rgb}, ${baseAlpha * 0.7})`);
          strokeGrad.addColorStop(1, `rgba(${rgb}, 0)`);
        }

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let i = 1; i < points.length - 1; i++) {
          const xc = (points[i].x + points[i + 1].x) * 0.5;
          const yc = (points[i].y + points[i + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[i].x, points[i].y, xc, yc);
        }
        ctx.strokeStyle = strokeGrad;
        ctx.lineWidth = cfg.width;
        ctx.stroke();

        // Subtle luminous ribbon fill on hero accent ribbons
        if (cfg.gold && r === 2) {
          ctx.lineTo(width + 40, baseY + 140);
          ctx.lineTo(-40, baseY + 140);
          ctx.closePath();
          const fillGrad = ctx.createLinearGradient(0, baseY - 60, 0, baseY + 130);
          const rgb = isDark ? '212, 168, 83' : '154, 111, 31';
          fillGrad.addColorStop(0, `rgba(${rgb}, ${isDark ? 0.065 : 0.05})`);
          fillGrad.addColorStop(1, `rgba(${rgb}, 0)`);
          ctx.fillStyle = fillGrad;
          ctx.fill();
        }
      }
    };

    const loop = () => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      time += 0.015;
      drawFrame();
      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    resize();
    drawFrame();

    const observer = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !reducedMotion && !rafId) {
          rafId = window.requestAnimationFrame(loop);
        }
      },
      { threshold: 0.01 }
    );
    observer.observe(canvas);

    if (!reducedMotion) {
      rafId = window.requestAnimationFrame(loop);
    }

    window.addEventListener('resize', resize, { passive: true });
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="kinetic-fluid-canvas"
      aria-hidden="true"
    />
  );
};

export default KineticFluidCanvas;
