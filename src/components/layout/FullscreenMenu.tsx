'use client';

import { useCallback, useEffect, useRef, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import { PROFILE_DATA } from '@/data/projects';
import { pauseLenis, resumeLenis, scrollToSection } from '@/lib/lenis';
import MagneticButton from '@/components/ui/MagneticButton';
import styles from './FullscreenMenu.module.scss';

interface FullscreenMenuProps {
  open: boolean;
  onClose: () => void;
}

interface MenuLink {
  index: string;
  label: string;
  id: string;
}

const MENU_LINKS: MenuLink[] = [
  { index: '01', label: 'Home', id: 'hero' },
  { index: '02', label: 'About', id: 'about' },
  { index: '03', label: 'Projects', id: 'projects' },
  { index: '04', label: 'Skills', id: 'skills' },
  { index: '05', label: 'Approach', id: 'approach' },
  { index: '06', label: 'Contact', id: 'contact' },
];

export default function FullscreenMenu({ open, onClose }: FullscreenMenuProps) {
  const overlayRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const handleLinkClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault();
      onClose();
      window.setTimeout(() => scrollToSection(id, -72), 120);
    },
    [onClose],
  );

  useEffect(() => {
    if (!open) {
      return;
    }

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { body, documentElement } = document;
    const previousBodyOverflow = body.style.overflow;
    const previousHtmlOverflow = documentElement.style.overflow;

    body.style.overflow = 'hidden';
    documentElement.style.overflow = 'hidden';
    pauseLenis();

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 40);

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== 'Tab' || !overlayRef.current) {
        return;
      }

      const focusable = overlayRef.current.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );

      if (focusable.length === 0) {
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener('keydown', handleKeyDown);
      body.style.overflow = previousBodyOverflow;
      documentElement.style.overflow = previousHtmlOverflow;
      resumeLenis();
      previouslyFocused?.focus();
    };
  }, [open, onClose]);

  const duration = prefersReducedMotion ? 0 : 0.35;
  const linkOffset = prefersReducedMotion ? 0 : 28;

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          id="site-menu"
          ref={overlayRef}
          className={styles.overlay}
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className={styles.inner}>
            <div className={styles.topbar}>
              <span className={styles.brand}>
                <span className={styles.brandName}>{PROFILE_DATA.brandName}</span>
                <span className={styles.brandTag}>Frontend Dev</span>
              </span>

              <button
                type="button"
                ref={closeButtonRef}
                className={styles.closeButton}
                onClick={onClose}
                aria-label="Close navigation menu"
              >
                <X aria-hidden="true" size={18} strokeWidth={1.75} />
                <span>Close</span>
              </button>
            </div>

            <nav className={styles.menuNav} aria-label="Site sections">
              <motion.ul
                className={styles.linkList}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: {
                    staggerChildren: prefersReducedMotion ? 0 : 0.055,
                    delayChildren: prefersReducedMotion ? 0 : 0.1,
                  },
                },
              }}
            >
              {MENU_LINKS.map((link) => (
                <motion.li
                  key={link.id}
                  className={styles.linkRow}
                  variants={{
                    hidden: { opacity: 0, y: linkOffset },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: {
                        duration: prefersReducedMotion ? 0 : 0.5,
                        ease: [0.16, 1, 0.3, 1],
                      },
                    },
                  }}
                >
                  <a
                    href={`#${link.id}`}
                    className={styles.link}
                    onClick={(event) => handleLinkClick(event, link.id)}
                  >
                    <span className={styles.linkIndex} aria-hidden="true">
                      {link.index}
                    </span>
                    <span className={styles.linkLabel}>{link.label}</span>
                    <ArrowUpRight
                      className={styles.linkIcon}
                      aria-hidden="true"
                      size={22}
                      strokeWidth={1.5}
                    />
                  </a>
                </motion.li>
              ))}
            </motion.ul>
            </nav>

            <div className={styles.footer}>
              <div className={styles.metaColumns}>
                <div className={styles.metaBlock}>
                  <span className={styles.metaLabel}>Contact</span>
                  <a
                    className={styles.metaValue}
                    href={`mailto:${PROFILE_DATA.email}`}
                  >
                    {PROFILE_DATA.email}
                  </a>
                </div>

                <div className={styles.metaBlock}>
                  <span className={styles.metaLabel}>Socials</span>
                  <div className={styles.socialLinks}>
                    <a
                      className={styles.metaValue}
                      href={PROFILE_DATA.socials.github}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      GitHub
                    </a>
                    <a
                      className={styles.metaValue}
                      href={PROFILE_DATA.socials.linkedin}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      LinkedIn
                    </a>
                  </div>
                </div>

                <div className={styles.metaBlock}>
                  <span className={styles.metaLabel}>Resume</span>
                  <MagneticButton
                    variant="outline"
                    href={PROFILE_DATA.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View Resume
                  </MagneticButton>
                </div>
              </div>

              <div className={styles.status}>
                <span className={styles.statusDot} aria-hidden="true" />
                <span>{PROFILE_DATA.availability.label}</span>
              </div>
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
