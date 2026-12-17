
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Code2, ArrowUpRight } from 'lucide-react';
import CyberSculpture from '../components/three/CyberSculpture';

import ProjectCard from '../components/ProjectCard';
import { projects } from '../data/projects';

import '../styles/projects.css';

export default function Projects() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();

  return (
    <section id="projects" className="projects-section">

      <div className="projects-section-meta">
        <span>02 / WORK</span>
        <span>2024 — 2026</span>
      </div>

      <motion.div
        className="projects-header"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div>
          <h2>
            {t('projects.heading')}
            <br />
            <em>{t('projects.headingAccent')}</em>
          </h2>

          <p>{t('projects.description')}</p>
        </div>

        <div className="projects-sculpture">
          <CyberSculpture
            variant="star"
            cameraDistance={5.8}
          />
        </div>
      </motion.div>

      <div className="projects-grid">
        {projects.map((project) => (
          <ProjectCard
            key={project.id}
            project={project}
          />
        ))}
      </div>

      <div className="projects-footer">
        <span>
          {String(projects.length).padStart(2, '0')}
          {' / '}
          {t('projects.countLabel')}
        </span>

        <a
          href="https://github.com/ClaraMirandaVie"
          target="_blank"
          rel="noopener noreferrer"
          className="projects-github-button"
        >
          <Code2 size={18} />
          {t('projects.viewAll')}
          <ArrowUpRight size={16} />
        </a>
      </div>

    </section>
  );
}