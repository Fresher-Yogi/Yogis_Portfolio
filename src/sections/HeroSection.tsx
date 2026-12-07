import Image from 'next/image';
import { Github, Linkedin } from 'lucide-react';
import { PROFILE_DATA } from '@/data/projects';
import MagneticButton from '@/components/ui/MagneticButton';
import styles from './HeroSection.module.scss';

export default function HeroSection() {
  const { availability, hero, socials, brandName, title } = PROFILE_DATA;

  return (
    <section id="hero" className={styles.hero} aria-labelledby="hero-heading">
      <div className={styles.inner}>
        <div className={styles.content}>
          <p className={styles.eyebrow}>
            <span className={styles.eyebrowName}>{brandName}</span>
            <span className={styles.eyebrowSeparator} aria-hidden="true">
              /
            </span>
            <span>{title}</span>
          </p>

          <p className={styles.availability} data-hero-status>
            <span className={styles.availabilityDot} aria-hidden="true" />
            {availability.label}
          </p>

          <h1 id="hero-heading" className={styles.headline} data-hero-headline>
            {hero.headline}
          </h1>

          <p className={styles.subheadline} data-hero-sub>{hero.subheadline}</p>

          <div className={styles.actions} data-hero-cta>
            <MagneticButton href="#projects">View Projects</MagneticButton>
            <MagneticButton variant="outline" href="#contact">
              Contact Me
            </MagneticButton>
          </div>

          <ul className={styles.socials} data-hero-socials>
            <li>
              <a
                className={styles.socialLink}
                href={socials.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github aria-hidden="true" size={15} strokeWidth={1.75} />
                GitHub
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
                LinkedIn
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.portraitColumn}>
          <figure className={styles.portrait} data-hero-media>
            <Image
              className={styles.portraitImage}
              src={hero.image}
              alt={hero.imageAlt}
              fill
              priority
              sizes="(max-width: 767px) 92vw, (max-width: 1023px) 44vw, 36vw"
            />
            <span className={styles.portraitVignette} aria-hidden="true" />
            <span className={styles.portraitFade} aria-hidden="true" />
          </figure>

          <div className={styles.portraitMeta} aria-hidden="true">
            <span>Nainital, India</span>
            <span>Portrait / 01</span>
          </div>
        </div>
      </div>
    </section>
  );
}
