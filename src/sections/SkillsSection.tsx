import SectionHeader from '@/components/ui/SectionHeader';
import { PROFILE_DATA } from '@/data/projects';
import styles from './SkillsSection.module.scss';

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className={styles.skills}
      aria-labelledby="skills-heading"
    >
      <div className={styles.inner}>
        <SectionHeader
          index="03"
          label="Capabilities"
          title="Skills & Technologies"
          id="skills-heading"
          className={styles.header}
        />

        <ul className={styles.list}>
          {PROFILE_DATA.skills.map((group, position) => (
            <li key={group.category} className={styles.row} data-skill-row>
              <span className={styles.index} aria-hidden="true">
                {String(position + 1).padStart(2, '0')}
              </span>

              <h3 className={styles.category}>{group.category}</h3>

              <ul className={styles.tags}>
                {group.items.map((item) => (
                  <li key={item} className={styles.tag}>
                    {item}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
