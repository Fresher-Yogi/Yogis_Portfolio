'use client';

import { useEffect, useRef, type MouseEvent } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { pauseLenis, resumeLenis } from '@/lib/lenis';
import type { ProjectItem } from '@/data/projects';
import styles from './ProjectDetailModal.module.scss';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectDetailModal({
  project,
  onClose,
}: ProjectDetailModalProps) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) {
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

      if (event.key !== 'Tab' || !panelRef.current) {
        return;
      }

      const focusable = panelRef.current.querySelectorAll<HTMLElement>(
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
  }, [project, onClose]);

  const handleBackdropMouseDown = (event: MouseEvent<HTMLDivElement>) => {
    if (event.target === event.currentTarget) {
      onClose();
    }
  };

  const duration = prefersReducedMotion ? 0 : 0.32;

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration }}
          onMouseDown={handleBackdropMouseDown}
        >
          <motion.div
            ref={panelRef}
            className={styles.modal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-detail-title"
            initial={{ opacity: 0, y: prefersReducedMotion ? 0 : 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: prefersReducedMotion ? 0 : 16 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <button
              ref={closeButtonRef}
              type="button"
              className={styles.closeButton}
              onClick={onClose}
              aria-label="Close project details"
            >
              <X aria-hidden="true" size={18} strokeWidth={1.75} />
            </button>

            <header className={styles.header}>
              <div className={styles.headerMeta}>
                <span className={styles.index}>{project.index}</span>
                <span className={styles.category}>{project.category}</span>
              </div>
              <h2 id="project-detail-title" className={styles.title}>
                {project.title}
              </h2>
              <p className={styles.subtitle}>{project.subtitle}</p>
            </header>

            <div className={styles.body}>
              <div className={styles.mainColumn}>
                <p className={styles.description}>{project.description}</p>

                <div className={styles.architecture}>
                  <span className={styles.blockLabel}>Architecture</span>
                  <p>{project.architectureNote}</p>
                </div>

                <div className={styles.highlights}>
                  <span className={styles.blockLabel}>Highlights</span>
                  <ul>
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <aside className={styles.sideColumn}>
                <div className={styles.sideBlock}>
                  <span className={styles.blockLabel}>Verified Metrics</span>
                  <ul className={styles.metrics}>
                    {project.metrics.map((metric) => (
                      <li key={metric.label}>
                        <span className={styles.metricValue}>
                          {metric.value}
                        </span>
                        <span className={styles.metricLabel}>
                          {metric.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.sideBlock}>
                  <span className={styles.blockLabel}>Tech Stack</span>
                  <ul className={styles.stack}>
                    {project.techStack.map((tech) => (
                      <li key={tech} className={styles.chip}>
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.links}>
                  <a
                    className={styles.linkPrimary}
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                    <ArrowUpRight
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.75}
                    />
                  </a>
                  <a
                    className={styles.linkOutline}
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github aria-hidden="true" size={15} strokeWidth={1.75} />
                    GitHub Repo
                  </a>
                </div>
              </aside>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
