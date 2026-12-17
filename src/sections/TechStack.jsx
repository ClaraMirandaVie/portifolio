
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { Code2, Monitor, Sparkles } from 'lucide-react';

import { skillGroups } from '../data/skills';
import CyberSculpture from '../components/three/CyberSculpture';

import '../styles/tech-stack.css';

const fallbackIcons = {
  'REST APIs': Code2,
  'VS Code': Monitor,
  'Generative AI': Sparkles,
};

function SkillIcon({ skill }) {
  if (skill.icon) {
    return (
      <svg
        viewBox="0 0 24 24"
        className="skill-logo"
        aria-hidden="true"
      >
        <path d={skill.icon.path} />
      </svg>
    );
  }

  const Icon = fallbackIcons[skill.name] || Code2;

  return (
    <Icon
      size={32}
      strokeWidth={1.5}
      aria-hidden="true"
    />
  );
}

export default function TechStack() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();

  return (
    <section id="skills" className="tech-section">

      <div className="tech-section-meta">
        <span>04 / TECH STACK</span>
        <span>THE DIGITAL TOOLKIT</span>
      </div>

      <motion.div
        className="tech-header"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <div className="tech-introduction">
          <h2>
            {t('techStack.heading')}
            <br />
            <em>{t('techStack.headingAccent')}</em>
          </h2>

          <p>{t('techStack.description')}</p>
        </div>

        <div className="tech-sculpture">
          <CyberSculpture
            variant="knot"
            cameraDistance={5.5}
          />
        </div>

      </motion.div>

      <div className="tech-groups">

        {skillGroups.map((group) => (
          <motion.div
            key={group.id}
            className="tech-group"
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.5 }}
          >

            <div className="tech-group-heading">
              <span>{group.number} /</span>

              <h3>
                {t(`techStack.categories.${group.id}`)}
              </h3>
            </div>

            <div className="tech-grid">

              {group.skills.map((skill) => (
                <div
                  key={skill.name}
                  className="skill-card"
                  style={{
                    '--skill-color': skill.icon
                      ? `#${skill.icon.hex}`
                      : 'var(--accent)',
                  }}
                >

                  <div className="skill-icon">
                    <SkillIcon skill={skill} />
                  </div>

                  <span className="skill-name">
                    {skill.name}
                  </span>

                </div>
              ))}

            </div>

          </motion.div>
        ))}

      </div>

      <div className="tech-footer">
        <span>04 / END</span>
      </div>

    </section>
  );
}
