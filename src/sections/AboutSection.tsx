import Image from 'next/image';
import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE_DATA } from '@/data/projects';
import styles from './AboutSection.module.scss';

const FACTS = [
  { label: 'Location', value: PROFILE_DATA.location },
  { label: 'Focus', value: 'React.js / TypeScript / Next.js' },
  { label: 'Architecture', value: '4-Layered Modular UI' },
];

export default function AboutSection() {
  const { about } = PROFILE_DATA;

  return (
    <section id="about" className={styles.about} aria-labelledby="about-heading">
      <div className={styles.inner}>
        <SectionHeader
          index="01"
          label="About"
          title={about.heading}
          id="about-heading"
          className={styles.header}
        />

        <div className={styles.grid}>
          <figure className={styles.portrait} data-about-media>
            <Image
              className={styles.portraitImage}
              src={about.image}
              alt={about.imageAlt}
              fill
              sizes="(max-width: 1023px) 92vw, 38vw"
            />
            <span className={styles.portraitTint} aria-hidden="true" />
          </figure>

          <div className={styles.copy}>
            <div className={styles.bio}>
              {about.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 24)}>{paragraph}</p>
              ))}
            </div>

            <dl className={styles.meta}>
              {FACTS.map((fact) => (
                <div key={fact.label} className={styles.metaItem}>
                  <dt>{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
