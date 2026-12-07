import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE_DATA } from '@/data/projects';
import styles from './EducationSection.module.scss';

export default function EducationSection() {
  return (
    <section
      id="education"
      className={styles.education}
      aria-labelledby="education-heading"
    >
      <div className={styles.inner}>
        <SectionHeader
          index="05"
          label="Background"
          title="Education"
          id="education-heading"
          className={styles.header}
        />

        <ol className={styles.timeline}>
          {PROFILE_DATA.education.map((item, position) => (
            <li key={item.degree} className={styles.row} data-timeline-row>
              <div className={styles.primary}>
                <span className={styles.index} aria-hidden="true">
                  {String(position + 1).padStart(2, '0')}
                </span>

                <div className={styles.details}>
                  <h3 className={styles.degree}>{item.degree}</h3>
                  <p className={styles.institution}>
                    {item.institution} · {item.location}
                  </p>
                </div>
              </div>

              <div className={styles.meta}>
                <span className={styles.period}>{item.period}</span>
                <span className={styles.score}>{item.score}</span>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
