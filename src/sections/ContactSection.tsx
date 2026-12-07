'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  FileText,
  Github,
  Linkedin,
  MapPin,
} from 'lucide-react';
import SectionHeader from '@/components/ui/SectionHeader';
import MagneticButton from '@/components/ui/MagneticButton';
import { PROFILE_DATA } from '@/data/projects';
import styles from './ContactSection.module.scss';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (resetTimer.current) {
        window.clearTimeout(resetTimer.current);
      }
    };
  }, []);

  const copyEmail = useCallback(async () => {
    const { email } = PROFILE_DATA;

    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = email;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopied(true);

    if (resetTimer.current) {
      window.clearTimeout(resetTimer.current);
    }

    resetTimer.current = window.setTimeout(() => setCopied(false), 2200);
  }, []);

  const { email, resumePath, socials, location, availability } = PROFILE_DATA;

  return (
    <section
      id="contact"
      className={styles.contact}
      aria-labelledby="contact-heading"
    >
      <div className={styles.inner}>
        <SectionHeader
          index="06"
          label="Get In Touch"
          title="Let's Build Something Meaningful"
          id="contact-heading"
          className={styles.header}
        />

        <div className={styles.layout}>
          <div className={styles.mainColumn}>
            <p className={styles.availability}>
              <span className={styles.availabilityDot} aria-hidden="true" />
              {availability.label}
            </p>

            <a className={styles.emailLink} href={`mailto:${email}`}>
              {email}
            </a>

            <div className={styles.actions}>
              <MagneticButton href={`mailto:${email}`}>
                Start a Conversation
              </MagneticButton>

              <button
                type="button"
                className={styles.secondaryButton}
                onClick={copyEmail}
              >
                {copied ? (
                  <Check aria-hidden="true" size={15} strokeWidth={1.75} />
                ) : (
                  <Copy aria-hidden="true" size={15} strokeWidth={1.75} />
                )}
                {copied ? 'Copied!' : 'Copy Email'}
              </button>

              <a
                className={styles.secondaryButton}
                href={resumePath}
                download
              >
                <Download aria-hidden="true" size={15} strokeWidth={1.75} />
                Resume
              </a>

              <a
                className={styles.secondaryButton}
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText aria-hidden="true" size={15} strokeWidth={1.75} />
                View PDF
              </a>
            </div>

            <p className={styles.liveRegion} role="status" aria-live="polite">
              {copied ? 'Email copied to clipboard' : ''}
            </p>
          </div>

          <aside className={styles.sideColumn} aria-label="Contact details">
            <div className={styles.sideBlock}>
              <span className={styles.sideLabel}>Socials</span>
              <ul className={styles.socialList}>
                <li>
                  <a
                    className={styles.socialLink}
                    href={socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github aria-hidden="true" size={15} strokeWidth={1.75} />
                    <span>GitHub</span>
                    <span className={styles.handle}>Fresher-Yogi</span>
                  </a>
                </li>
                <li>
                  <a
                    className={styles.socialLink}
                    href={socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Linkedin aria-hidden="true" size={15} strokeWidth={1.75} />
                    <span>LinkedIn</span>
                    <span className={styles.handle}>
                      yogesh-singh-bisht-793585345
                    </span>
                  </a>
                </li>
              </ul>
            </div>

            <div className={styles.sideBlock}>
              <span className={styles.sideLabel}>Location</span>
              <p className={styles.location}>
                <MapPin aria-hidden="true" size={14} strokeWidth={1.75} />
                {location}
              </p>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
