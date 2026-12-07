'use client';

import { useEffect, useRef, type PointerEvent, type ReactNode } from 'react';
import styles from './MagneticButton.module.scss';

interface MagneticButtonProps {
  children: ReactNode;
  variant?: 'primary' | 'outline';
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  onClick?: () => void;
  disabled?: boolean;
  magnetic?: boolean;
  ariaLabel?: string;
}

const MAGNET_STRENGTH = 0.28;

export default function MagneticButton({
  children,
  variant = 'primary',
  href,
  target,
  rel,
  type = 'button',
  className,
  onClick,
  disabled = false,
  magnetic = true,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLElement | null>(null);
  const canMagnet = useRef(false);

  useEffect(() => {
    const pointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');

    const sync = () => {
      canMagnet.current = magnetic && pointerQuery.matches && !motionQuery.matches;
    };

    sync();
    pointerQuery.addEventListener('change', sync);
    motionQuery.addEventListener('change', sync);

    return () => {
      pointerQuery.removeEventListener('change', sync);
      motionQuery.removeEventListener('change', sync);
    };
  }, [magnetic]);

  const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
    if (!canMagnet.current || !ref.current) {
      return;
    }

    const rect = ref.current.getBoundingClientRect();
    const offsetX = event.clientX - (rect.left + rect.width / 2);
    const offsetY = event.clientY - (rect.top + rect.height / 2);

    ref.current.style.transform = `translate3d(${offsetX * MAGNET_STRENGTH}px, ${
      offsetY * MAGNET_STRENGTH
    }px, 0)`;
  };

  const handlePointerLeave = () => {
    if (ref.current) {
      ref.current.style.transform = 'translate3d(0, 0, 0)';
    }
  };

  const classes = [styles.button, styles[variant], className]
    .filter(Boolean)
    .join(' ');

  if (href) {
    return (
      <a
        ref={ref as React.RefObject<HTMLAnchorElement>}
        className={classes}
        href={href}
        target={target}
        rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        aria-label={ariaLabel}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
      >
        <span className={styles.label}>{children}</span>
      </a>
    );
  }

  return (
    <button
      ref={ref as React.RefObject<HTMLButtonElement>}
      className={classes}
      type={type}
      aria-label={ariaLabel}
      onClick={onClick}
      disabled={disabled}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
    >
      <span className={styles.label}>{children}</span>
    </button>
  );
}
