'use client';

import { useCallback, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '@/data/projects';
import SectionHeader from '@/components/ui/SectionHeader';
import styles from './ProjectsSection.module.scss';

const ProjectDetailModal = dynamic(
  () => import('@/components/ui/ProjectDetailModal'),
  { ssr: false },
);

const preloadProjectModal = () => {
  void import('@/components/ui/ProjectDetailModal');
};

export default function ProjectsSection() {
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [modalMounted, setModalMounted] = useState(false);

  const closeModal = useCallback(() => setActiveProject(null), []);

  const openProject = useCallback((project: ProjectItem) => {
    setModalMounted(true);
    setActiveProject(project);
  }, []);

  return (
    <section
      id="projects"
      className={styles.projects}
      aria-labelledby="projects-heading"
    >
      <div className={styles.inner}>
        <SectionHeader
          index="02"
          label="Selected Work"
          title="Projects Built for Real Workflows"
          id="projects-heading"
          className={styles.header}
        />

        <div className={styles.list}>
          {PROJECTS.map((project, position) => (
            <article
              key={project.id}
              className={`${styles.project} ${
                position % 2 === 1 ? styles.reversed : ''
              }`}
            >
              <div className={styles.previewColumn}>
                <div className={styles.previewFrame} data-project-media>
                  <span className={styles.previewFallback} aria-hidden="true">
                    {project.index} / {project.title}
                  </span>
                  <Image
                    className={styles.previewImage}
                    src={project.media.coverImage}
                    alt={project.media.coverAlt}
                    fill
                    sizes="(max-width: 1023px) 92vw, 56vw"
                  />
                  <span className={styles.previewEdge} aria-hidden="true" />
                </div>
              </div>

              <div className={styles.content}>
                <div className={styles.metaRow}>
                  <span className={styles.index}>{project.index}</span>
                  <span className={styles.category}>{project.category}</span>
                </div>

                <h3 className={styles.title}>{project.title}</h3>
                <p className={styles.subtitle}>{project.subtitle}</p>
                <p className={styles.summary}>{project.summary}</p>

                <p className={styles.architectureNote}>
                  {project.architectureNote}
                </p>

                <ul className={styles.metrics}>
                  {project.metrics.map((metric) => (
                    <li key={metric.label} className={styles.metric}>
                      <span className={styles.metricValue}>{metric.value}</span>
                      <span className={styles.metricLabel}>{metric.label}</span>
                    </li>
                  ))}
                </ul>

                <ul className={styles.stack}>
                  {project.techStack.map((tech) => (
                    <li key={tech} className={styles.chip}>
                      {tech}
                    </li>
                  ))}
                </ul>

                <div className={styles.actions}>
                  <a
                    className={`${styles.action} ${styles.actionPrimary}`}
                    href={project.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live Demo
                    <ArrowUpRight
                      className={styles.actionArrow}
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.75}
                    />
                  </a>

                  <a
                    className={styles.action}
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Github aria-hidden="true" size={15} strokeWidth={1.75} />
                    GitHub Repo
                  </a>

                  <button
                    type="button"
                    className={`${styles.action} ${styles.caseButton}`}
                    onPointerEnter={preloadProjectModal}
                    onFocus={preloadProjectModal}
                    onClick={() => openProject(project)}
                    aria-haspopup="dialog"
                  >
                    Case Details
                    <ArrowRight
                      className={styles.actionArrow}
                      aria-hidden="true"
                      size={15}
                      strokeWidth={1.75}
                    />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {modalMounted ? (
        <ProjectDetailModal project={activeProject} onClose={closeModal} />
      ) : null}
    </section>
  );
}
