'use client';

import { useEffect, type ReactNode } from 'react';
import { initPortfolioAnimations } from '@/animations/portfolio';

interface MotionProviderProps {
  children: ReactNode;
}

export default function MotionProvider({ children }: MotionProviderProps) {
  useEffect(() => {
    return initPortfolioAnimations();
  }, []);

  return <>{children}</>;
}
