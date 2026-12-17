
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { useTranslation } from 'react-i18next';

export default function ProjectCard({ project }) {
  const { t, i18n } = useTranslation();
  const reduceMotion = useReducedMotion();

  const language = i18n.language.startsWith('pt')
    ? 'pt'
    : 'en';

  const description =
    project.description?.[language] ||
    project.description?.en;

  return (
    <motion.article
      className={`project-card ${project.featured ? 'featured' : ''}`}
      initial={reduceMotion ? false : { opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6 }}
    >
      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="project-link"
        aria-label={`${t('common.viewCode')}: ${project.title}`}
      >
        <div className={`project-image project-image--${project.id}`}>
          {project.image ? (
            <img
              src={project.image}
              alt={project.title}
              loading="lazy"
            />
          ) : (
            <div className="project-placeholder">
              <span className="placeholder-number">
                {project.number}
              </span>

              <span className="placeholder-title">
                {project.title}
              </span>

              <span className="placeholder-label">
                PROJECT / {project.number}
              </span>
            </div>
          )}

          <div className="project-image-arrow">
            <ArrowUpRight size={22} />
          </div>
        </div>

        <div className="project-info">
          <div className="project-meta">
            <span>{project.number}</span>
            <span>/</span>
            <span>
              {t(`projects.categories.${project.id}`, {
                defaultValue: project.category,
              })}
            </span>
          </div>

          <h3>{project.title}</h3>

          {description && (
            <p className="project-description">
              {description}
            </p>
          )}

          {project.technologies.length > 0 && (
            <div className="project-technologies">
              {project.technologies.map((technology) => (
                <span key={technology}>
                  {technology}
                </span>
              ))}
            </div>
          )}
        </div>
      </a>
    </motion.article>
  );
}
