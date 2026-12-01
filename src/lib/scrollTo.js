'use client';

import { prefersReducedMotionNow } from './usePrefersReducedMotion';

/**
 * `scroll-behavior: auto` in CSS does not apply to `window.scrollTo({ behavior: 'smooth' })`
 * — the explicit option wins. So the behaviour has to be chosen in JS.
 */
export const scrollBehavior = () => (prefersReducedMotionNow() ? 'auto' : 'smooth');

const behavior = scrollBehavior;

/**
 * Scrolls a section into view below the fixed header.
 *
 * @param {string} id      Target element id.
 * @param {number} offset  Pixels of headroom to leave above the section.
 */
export function scrollToElement(id, offset = 80) {
  const element = document.getElementById(id);
  if (!element) return;

  const top = element.getBoundingClientRect().top + window.pageYOffset - offset;
  window.scrollTo({ top, behavior: behavior() });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: behavior() });
}
