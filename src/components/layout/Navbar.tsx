'use client';

import { useCallback, useEffect, useState, type MouseEvent } from 'react';
import dynamic from 'next/dynamic';
import { FileText, Menu as MenuIcon } from 'lucide-react';
import { PROFILE_DATA } from '@/data/projects';
import { scrollToSection } from '@/lib/lenis';
import styles from './Navbar.module.scss';

const FullscreenMenu = dynamic(() => import('./FullscreenMenu'), {
  ssr: false,
});

const preloadMenuChunk = () => {
  void import('./FullscreenMenu');
};

const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'contact', label: 'Contact' },
] as const;

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [menuMounted, setMenuMounted] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((element): element is HTMLElement => Boolean(element));

    if (sections.length === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible[0]) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-45% 0px -45% 0px', threshold: [0, 0.25, 0.5, 1] },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const handleAnchorClick = useCallback(
    (event: MouseEvent<HTMLAnchorElement>, id: string) => {
      event.preventDefault();
      scrollToSection(id, -72);
    },
    [],
  );

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  const openMenu = useCallback(() => {
    setMenuMounted(true);
    setMenuOpen(true);
  }, []);

  return (
    <>
      <header
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
      >
        <div className={styles.inner}>
          <a
            className={styles.brand}
            href="#hero"
            aria-label={`${PROFILE_DATA.brandName} — back to top`}
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <span className={styles.brandName}>{PROFILE_DATA.brandName}</span>
            <span className={styles.brandTag}>Frontend Dev</span>
          </a>

          <nav className={styles.desktopNav} aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`${styles.navLink} ${
                  activeSection === link.id ? styles.navLinkActive : ''
                }`}
                aria-current={activeSection === link.id ? 'true' : undefined}
                onClick={(event) => handleAnchorClick(event, link.id)}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a
              className={styles.resumeLink}
              href={PROFILE_DATA.resumePath}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText aria-hidden="true" size={15} strokeWidth={1.75} />
              Resume
            </a>

            <button
              type="button"
              className={styles.menuButton}
              aria-expanded={menuOpen}
              aria-controls="site-menu"
              aria-haspopup="dialog"
              aria-label="Open navigation menu"
              onPointerEnter={preloadMenuChunk}
              onFocus={preloadMenuChunk}
              onClick={openMenu}
            >
              <MenuIcon aria-hidden="true" size={17} strokeWidth={1.75} />
              <span>Menu</span>
            </button>
          </div>
        </div>
      </header>

      {menuMounted ? (
        <FullscreenMenu open={menuOpen} onClose={closeMenu} />
      ) : null}
    </>
  );
}
