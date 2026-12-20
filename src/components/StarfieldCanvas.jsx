import React, { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

const StarfieldCanvas = forwardRef(function StarfieldCanvas({ activeChapter }, ref) {
  const canvasRef = useRef(null);
  const burstParticlesRef = useRef([]);
  const pointerRef = useRef({ x: 0, y: 0, targetX: 0, targetY: 0 });
  const chapterRef = useRef(activeChapter);

  useEffect(() => {
    chapterRef.current = activeChapter;
  }, [activeChapter]);

  useImperativeHandle(ref, () => ({
    triggerCelestialBurst() {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const cx = canvas.width / (window.devicePixelRatio || 1) / 2;
      const cy = canvas.height / (window.devicePixelRatio || 1) * 0.44;
      const count = 88;
      const spawned = [];

      // Parametric refined heart-aura + ambient radial stardust
      for (let i = 0; i < count; i++) {
        const t = (i / count) * Math.PI * 2;
        const isHeartPoint = i < 56;
        let vx;
        let vy;

        if (isHeartPoint) {
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t));
          const speed = 0.14 + Math.random() * 0.06;
          vx = hx * speed;
          vy = hy * speed;
        } else {
          const angle = Math.random() * Math.PI * 2;
          const speed = 0.8 + Math.random() * 2.6;
          vx = Math.cos(angle) * speed;
          vy = Math.sin(angle) * speed;
        }

        spawned.push({
          x: cx,
          y: cy,
          vx,
          vy,
          size: 1.2 + Math.random() * 2.4,
          alpha: 0.95,
          decay: 0.0045 + Math.random() * 0.004,
          hue: Math.random() > 0.35 ? '235, 210, 167' : '209, 160, 167',
        });
      }

      burstParticlesRef.current.push(...spawned);
    },
  }));

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isSmallScreen = window.innerWidth < 768;
    const starCount = prefersReducedMotion ? 28 : isSmallScreen ? 46 : 82;
    const dustCount = prefersReducedMotion ? 10 : isSmallScreen ? 18 : 34;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const stars = Array.from({ length: starCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.5 + Math.random() * 1.4,
      depth: 0.2 + Math.random() * 0.8,
      phase: Math.random() * Math.PI * 2,
      speed: 0.006 + Math.random() * 0.015,
      isGold: Math.random() > 0.38,
    }));

    const dust = Array.from({ length: dustCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.16,
      vy: -0.08 - Math.random() * 0.18,
      alpha: 0.12 + Math.random() * 0.25,
    }));

    const handlePointerMove = (e) => {
      pointerRef.current.targetX = (e.clientX / width - 0.5) * 2;
      pointerRef.current.targetY = (e.clientY / height - 0.5) * 2;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', handlePointerMove, { passive: true });

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      pointerRef.current.x += (pointerRef.current.targetX - pointerRef.current.x) * 0.03;
      pointerRef.current.y += (pointerRef.current.targetY - pointerRef.current.y) * 0.03;

      const chFactor = chapterRef.current === 6 ? 1.35 : chapterRef.current === 1 ? 1.15 : 0.85;

      // Distant twinkling stars with subtle pointer parallax
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        if (!prefersReducedMotion) {
          s.phase += s.speed;
        }
        const px = s.x + pointerRef.current.x * 16 * s.depth;
        const py = s.y + pointerRef.current.y * 12 * s.depth;
        const twinkle = 0.22 + ((Math.sin(s.phase) + 1) * 0.5) * 0.65;
        const alpha = Math.min(0.9, twinkle * chFactor);

        ctx.beginPath();
        ctx.arc((px + width) % width, (py + height) % height, s.r, 0, Math.PI * 2);
        ctx.fillStyle = s.isGold
          ? `rgba(235, 210, 167, ${alpha})`
          : `rgba(244, 237, 226, ${alpha * 0.72})`;
        ctx.fill();
      }

      // Floating warm dust motes
      for (let i = 0; i < dust.length; i++) {
        const d = dust[i];
        if (!prefersReducedMotion) {
          d.x += d.vx;
          d.y += d.vy;
          if (d.y < -10) d.y = height + 10;
          if (d.x < -10) d.x = width + 10;
          if (d.x > width + 10) d.x = -10;
        }
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(215, 184, 133, ${d.alpha * chFactor})`;
        ctx.fill();
      }

      // Active celestial burst particles (Chapter 6 reveal)
      const bursts = burstParticlesRef.current;
      for (let i = bursts.length - 1; i >= 0; i--) {
        const p = bursts[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.985;
        p.vy *= 0.985;
        p.alpha -= p.decay;

        if (p.alpha <= 0.01) {
          bursts.splice(i, 1);
          continue;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, ${p.alpha})`;
        ctx.fill();
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 1,
        pointerEvents: 'none',
      }}
    />
  );
});

export default StarfieldCanvas;
