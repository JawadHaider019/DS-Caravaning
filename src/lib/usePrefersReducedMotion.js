'use client';

import { useEffect, useState } from 'react';

const QUERY = '(prefers-reduced-motion: reduce)';

/**
 * Tracks the user's `prefers-reduced-motion` setting.
 *
 * Starts as `false` so the first server-rendered paint matches the markup,
 * then corrects itself on mount and on every change of the OS setting.
 *
 * Framer Motion's own `<MotionConfig reducedMotion="user">` already covers
 * declarative `animate`/`whileInView` props. This hook is for the motion that
 * config cannot reach: motion values driven from pointer input, decorative
 * followers, and imperative `window.scrollTo` calls.
 */
export function usePrefersReducedMotion() {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia(QUERY);
    setPrefersReducedMotion(mediaQuery.matches);

    const handleChange = (event) => setPrefersReducedMotion(event.matches);

    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, []);

  return prefersReducedMotion;
}

/**
 * Reads the preference imperatively, for use inside event handlers where
 * hook state would be stale or unavailable.
 */
export function prefersReducedMotionNow() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return window.matchMedia(QUERY).matches;
}
