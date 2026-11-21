'use client';

import React from 'react';
import { motion } from 'motion/react';

export const ScrollReveal = ({
  children,
  delay = 0,
  duration = 0.65,
  direction = 'up',
  distance = 28,
  className = '',
  amount = 0.12,
  once = true,
}) => {
  const getInitialPosition = () => {
    switch (direction) {
      case 'up':
        return { y: distance, x: 0 };
      case 'down':
        return { y: -distance, x: 0 };
      case 'left':
        return { x: distance, y: 0 };
      case 'right':
        return { x: -distance, y: 0 };
      default:
        return { x: 0, y: 0 };
    }
  };

  const initialOffset = getInitialPosition();

  return (
    <motion.div
      initial={{ opacity: 0, ...initialOffset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={`w-full max-w-full ${className}`}
    >
      {children}
    </motion.div>
  );
};
