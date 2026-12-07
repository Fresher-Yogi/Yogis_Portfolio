import SectionHeader from '@/components/ui/SectionHeader';
import { APPROACH_PRINCIPLES } from '@/data/projects';
import styles from './ApproachSection.module.scss';

const PRIMARY_PRINCIPLES = APPROACH_PRINCIPLES.slice(0, 4);
const ITERATIVE_WORKFLOW = APPROACH_PRINCIPLES[4];

export default function ApproachSection() {
  return (
    <section
      id="approach"
      className={styles.approach}
      aria-labelledby="approach-heading"
    >
      <div className={styles.inner}>
        <SectionHeader
          index="04"
          label="Engineering"
          title="Development Approach"
          id="approach-heading"
          className={styles.header}
        />

        <div className={styles.grid}>
          {PRIMARY_PRINCIPLES.map((principle) => (
            <article key={principle.index} className={styles.card} data-approach-card>
              <span className={styles.index} aria-hidden="true">
                {principle.index}
              </span>
              <h3 className={styles.title}>{principle.title}</h3>
              <p className={styles.description}>{principle.description}</p>
              <p className={styles.proof}>
                <span className={styles.proofDot} aria-hidden="true" />
                {principle.proof}
              </p>
            </article>
          ))}
        </div>

        {ITERATIVE_WORKFLOW ? (
          <p className={styles.note}>
            <span className={styles.noteLabel}>Workflow</span>
            <span className={styles.noteText}>
              {ITERATIVE_WORKFLOW.description}
            </span>
          </p>
        ) : null}
      </div>
    </section>
  );
}
