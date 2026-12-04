import { useEffect, useRef } from 'react';
import type { Theme } from '../hooks/useTheme';

interface CursorBackgroundProps {
  theme: Theme;
}

/**
 * Lightweight, GPU-friendly interactive background:
 * 1. Smooth cursor-following ambient spotlight gradient.
 * 2. Sparse vector-field ticks on a 64px grid that smoothly rotate to point
 *    toward the user's cursor and brighten near the pointer.
 * Stops its animation loop automatically when idle and respects reduced motion.
 */
export function CursorBackground({ theme }: CursorBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      scheduleDraw();
    };

    const pointer = {
      targetX: width * 0.65,
      targetY: height * 0.35,
      x: width * 0.65,
      y: height * 0.35,
      targetActive: 0,
      active: 0,
    };

    let rafId: number | null = null;
    const spacing = 64;
    const influenceRadius = 260;

    const drawFrame = () => {
      rafId = null;

      // Smoothly interpolate toward target cursor position
      pointer.x += (pointer.targetX - pointer.x) * 0.14;
      pointer.y += (pointer.targetY - pointer.y) * 0.14;
      pointer.active += (pointer.targetActive - pointer.active) * 0.1;

      ctx.clearRect(0, 0, width, height);

      const isDark = theme === 'dark';

      // 1. Cursor-tracking ambient spotlight
      const glowAlpha = (isDark ? 0.13 : 0.1) * (0.35 + 0.65 * pointer.active);
      const secondaryAlpha = (isDark ? 0.08 : 0.06) * (0.35 + 0.65 * pointer.active);

      const gradient = ctx.createRadialGradient(
        pointer.x,
        pointer.y,
        0,
        pointer.x,
        pointer.y,
        420
      );
      gradient.addColorStop(
        0,
        isDark
          ? `rgba(245, 166, 35, ${glowAlpha})`
          : `rgba(217, 119, 6, ${glowAlpha})`
      );
      gradient.addColorStop(
        0.45,
        isDark
          ? `rgba(56, 189, 248, ${secondaryAlpha})`
          : `rgba(2, 132, 199, ${secondaryAlpha})`
      );
      gradient.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // 2. Directional vector field pointing toward the cursor
      if (!prefersReducedMotion) {
        const offsetX = (width % spacing) / 2;
        const offsetY = (height % spacing) / 2;

        ctx.lineCap = 'round';

        for (let gx = offsetX; gx <= width; gx += spacing) {
          for (let gy = offsetY; gy <= height; gy += spacing) {
            const dx = pointer.x - gx;
            const dy = pointer.y - gy;
            const dist = Math.hypot(dx, dy);

            const proximity = Math.max(0, 1 - dist / influenceRadius);
            const eased = proximity * proximity;
            const angle = Math.atan2(dy, dx);

            const halfLen = 4 + eased * 6;
            const cos = Math.cos(angle);
            const sin = Math.sin(angle);

            const baseAlpha = isDark ? 0.09 : 0.08;
            const activeAlpha = (isDark ? 0.55 : 0.45) * eased * pointer.active;
            const alpha = baseAlpha + activeAlpha;

            ctx.strokeStyle =
              eased > 0.25 && pointer.active > 0.1
                ? isDark
                  ? `rgba(245, 166, 35, ${alpha})`
                  : `rgba(217, 119, 6, ${alpha})`
                : isDark
                  ? `rgba(148, 163, 184, ${alpha})`
                  : `rgba(100, 116, 139, ${alpha})`;

            ctx.lineWidth = 1 + eased * 0.9;

            ctx.beginPath();
            ctx.moveTo(gx - cos * halfLen, gy - sin * halfLen);
            ctx.lineTo(gx + cos * halfLen, gy + sin * halfLen);
            ctx.stroke();

            // Subtle directional tip dot near cursor
            if (eased > 0.2 && pointer.active > 0.1) {
              ctx.fillStyle = isDark
                ? `rgba(251, 191, 36, ${0.65 * eased * pointer.active})`
                : `rgba(217, 119, 6, ${0.55 * eased * pointer.active})`;
              ctx.beginPath();
              ctx.arc(
                gx + cos * halfLen,
                gy + sin * halfLen,
                1.35,
                0,
                Math.PI * 2
              );
              ctx.fill();
            }
          }
        }
      }

      const settled =
        Math.abs(pointer.targetX - pointer.x) < 0.3 &&
        Math.abs(pointer.targetY - pointer.y) < 0.3 &&
        Math.abs(pointer.targetActive - pointer.active) < 0.01;

      if (!settled && !prefersReducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const scheduleDraw = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (isCoarsePointer || prefersReducedMotion) return;
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.targetActive = 1;
      scheduleDraw();
    };

    const handlePointerLeave = () => {
      pointer.targetActive = 0;
      scheduleDraw();
    };

    resize();
    window.addEventListener('resize', resize, { passive: true });
    if (!isCoarsePointer && !prefersReducedMotion) {
      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      document.addEventListener('mouseleave', handlePointerLeave);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}
