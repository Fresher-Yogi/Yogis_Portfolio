'use client';

import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { PROFILE_DATA } from '@/data/projects';
import { getLenisInstance } from '@/lib/lenis';
import styles from './Footer.module.scss';

export default function Footer() {
  const { brandName, title, socials } = PROFILE_DATA;
  const year = new Date().getFullYear();

  const handleBackToTop = () => {
    const lenis = getLenisInstance();
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches;

    if (lenis) {
      lenis.scrollTo(0, {
        duration: prefersReducedMotion ? 0 : 1.1,
        immediate: prefersReducedMotion,
      });
      return;
    }

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });
  };

  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <div className={styles.top}>
          <p className={styles.brand}>
            <span className={styles.brandName}>{brandName}</span>
            <span className={styles.brandSeparator} aria-hidden="true">
              —
            </span>
            <span className={styles.brandRole}>{title}</span>
          </p>

          <div className={styles.socials}>
            <a
              className={styles.socialLink}
              href={socials.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
              <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.75} />
            </a>
            <a
              className={styles.socialLink}
              href={socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
              <ArrowUpRight aria-hidden="true" size={13} strokeWidth={1.75} />
            </a>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>
            © {year} {brandName}. All rights reserved.
          </p>

          <button
            type="button"
            className={styles.toTop}
            onClick={handleBackToTop}
          >
            Back to Top
            <ArrowUp aria-hidden="true" size={14} strokeWidth={1.75} />
          </button>
        </div>
      </div>
    </footer>
  );
}
