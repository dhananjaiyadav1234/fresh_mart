'use client';

import { useState, useCallback } from 'react';

export function useCartAnimation() {
  const [isAnimating, setIsAnimating] = useState(false);

  const triggerAnimation = useCallback(() => {
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 400);
  }, []);

  return { isAnimating, triggerAnimation };
}
