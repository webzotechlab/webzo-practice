import { useEffect } from 'react';
import { animate, useMotionValue, useReducedMotion } from 'framer-motion';

const MAX_PULL = 110; // max stretch in px
const SPRING = { type: 'spring', stiffness: 220, damping: 22, mass: 0.9 };

const atTop = () => window.scrollY <= 0;
const atBottom = () =>
  window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 1;

// Rubber-band curve: moves easily at first, gets harder the further you pull
const rubber = (distance) =>
  Math.sign(distance) * MAX_PULL * (1 - Math.exp(-Math.abs(distance) / 220));

/**
 * Elastic (rubber-band) overscroll at the top and bottom of the page.
 * Returns a motion value (y) to apply to the page content wrapper.
 */
export function useElasticOverscroll() {
  const y = useMotionValue(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return undefined;

    let controls;
    let releaseTimer;

    const release = () => {
      controls?.stop();
      controls = animate(y, 0, SPRING);
    };

    // ---- Mouse wheel / trackpad ----
    const onWheel = (e) => {
      const dy = e.deltaY;
      const current = y.get();
      const pullingTop = dy < 0 && atTop();
      const pullingBottom = dy > 0 && atBottom();
      const unwinding = (current > 0 && dy > 0) || (current < 0 && dy < 0);

      if (!pullingTop && !pullingBottom && !unwinding) return;

      controls?.stop();
      const delta = -dy;
      const stretching = current === 0 || Math.sign(delta) === Math.sign(current);
      const factor = stretching ? 0.4 * (1 - Math.abs(current) / MAX_PULL) : 0.6;
      const next = Math.max(-MAX_PULL, Math.min(MAX_PULL, current + delta * factor));
      y.set(next);

      window.clearTimeout(releaseTimer);
      releaseTimer = window.setTimeout(release, 90);
    };

    // ---- Touch ----
    let lastY = 0;
    let base = 0;
    let edge = null; // 'top' | 'bottom' | null

    const onTouchStart = (e) => {
      controls?.stop();
      lastY = e.touches[0].clientY;
      edge = null;
    };

    const onTouchMove = (e) => {
      const cy = e.touches[0].clientY;
      const step = cy - lastY;
      lastY = cy;

      if (!edge) {
        if (step > 0 && atTop()) edge = 'top';
        else if (step < 0 && atBottom()) edge = 'bottom';
        if (edge) base = cy;
      }
      if (!edge) return;

      const d = cy - base;
      if ((edge === 'top' && d <= 0) || (edge === 'bottom' && d >= 0)) {
        edge = null;
        y.set(0);
        return;
      }
      if (e.cancelable) e.preventDefault();
      y.set(rubber(d));
    };

    const onTouchEnd = () => {
      if (edge) {
        edge = null;
        release();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('touchcancel', onTouchEnd, { passive: true });

    return () => {
      window.clearTimeout(releaseTimer);
      controls?.stop();
      y.set(0);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('touchcancel', onTouchEnd);
    };
  }, [prefersReducedMotion, y]);

  return y;
}
