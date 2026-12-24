'use client';
import { useState } from 'react';
import ProjectCard from './ProjectCard';
import { TestId, projectTimeline, typeLabels, types } from './constants';
import styles from './Projects.module.scss';

const Projects = () => {
  const [filter, setFilter] = useState<'all' | 'client' | 'personal'>('all');

  const filteredProjects = projectTimeline.filter((project) => {
    if (filter === 'all') return true;
    return project.type === filter;
  });

  return (
    <section
      id="projects"
      className={styles.projects}
      data-testid={TestId.PROJECTS_ID}
    >
      <h1 className={styles.heading}>
        Selected <span>Work</span>
      </h1>
      <p className={styles.subheading}>
        Production platforms I&apos;ve engineered for employers and clients —
        and the products I build independently.
      </p>

      <div className={styles.tabs}>
        {types.map((type) => (
          <button
            key={type}
            className={`${styles.tab} ${filter === type ? styles.active : ''}`}
            onClick={() => setFilter(type as 'all' | 'client' | 'personal')}
          >
            {`${typeLabels[type]} (${
              projectTimeline.filter((t) =>
                type === 'all' ? true : t.type === type,
              ).length
            })`}
          </button>
        ))}
      </div>

      <div
        className={styles.container}
        data-testid={TestId.PROJECTS_CONTAINER_ID}
      >
        {filteredProjects.map((project) => (
          <ProjectCard
            key={project.id}
            imgPath={project.imgPath}
            title={project.title}
            description={project.description}
            github={project.github}
            live={project.live}
            dataType={TestId.PROJECT_ID}
            type={project.type}
            stack={project.stack}
            featured={project.featured}
            repos={project.repos}
            impact={project.impact}
          />
        ))}
      </div>
    </section>
  );
};

export default Projects;
