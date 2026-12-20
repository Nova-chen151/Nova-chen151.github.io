import React from 'react';

/**
 * Updates CSS custom properties (--shine-x, --shine-y) on mouse move
 * to drive the liquid-glass pointer rim reflection inspired by w-r-s.github.io.
 */
export function handleGlassPointerMove(e: React.MouseEvent<HTMLElement>) {
  const rect = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty('--shine-x', `${e.clientX - rect.left}px`);
  e.currentTarget.style.setProperty('--shine-y', `${e.clientY - rect.top}px`);
}
