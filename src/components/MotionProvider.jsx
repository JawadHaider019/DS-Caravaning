'use client';

import React from 'react';
import { MotionConfig } from 'motion/react';

/**
 * Makes every Framer Motion animation on the site honour the visitor's
 * `prefers-reduced-motion` setting.
 *
 * `reducedMotion="user"` drops transform-, layout- and physics-based
 * animations while keeping opacity and colour transitions, so content still
 * fades in gently instead of appearing with no transition at all.
 *
 * The CSS block in globals.css covers CSS animations and transitions; this
 * covers the JS-driven ones, which CSS cannot touch.
 */
export const MotionProvider = ({ children }) => (
  <MotionConfig reducedMotion="user">{children}</MotionConfig>
);
