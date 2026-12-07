import styles from './SectionHeader.module.scss';

interface SectionHeaderProps {
  index: string;
  label: string;
  title: string;
  description?: string;
  id?: string;
  className?: string;
}

export default function SectionHeader({
  index,
  label,
  title,
  description,
  id,
  className,
}: SectionHeaderProps) {
  const classes = [styles.sectionHeader, className].filter(Boolean).join(' ');

  return (
    <header className={classes} id={id} data-section-header>
      <div className={styles.metaRow}>
        <span className={styles.index}>{index}</span>
        <span className={styles.label}>{label}</span>
      </div>

      <h2 className={styles.title}>{title}</h2>

      {description ? <p className={styles.description}>{description}</p> : null}
    </header>
  );
}
