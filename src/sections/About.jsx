
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { MapPin, GraduationCap, Sparkles, Download } from 'lucide-react';
import portrait from '../assets/images/portrait.jpg';
import CyberSculpture from '../components/three/CyberSculpture';

import '../styles/about.css';

export default function About() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();

  const profileImage = portrait;

  const details = [
    {
      icon: MapPin,
      label: t('about.locationLabel'),
      value: t('about.location'),
    },
    {
      icon: GraduationCap,
      label: t('about.educationLabel'),
      value: t('about.education'),
    },
    {
      icon: Sparkles,
      label: t('about.interestsLabel'),
      value: t('about.interests'),
    },
  ];

  return (
    <section id="about" className="about-section">

      <div className="about-section-meta">
        <span>03 / ABOUT</span>
        <span>THE HUMAN SIDE</span>
      </div>

      <motion.div
        className="about-header"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2>
          {t('about.heading')}
          <br />
          <em>{t('about.headingAccent')}</em>
        </h2>
      </motion.div>

      <div className="about-grid">

        <motion.div
          className="about-visual"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="about-image">

            {profileImage ? (
              <img
                src={profileImage}
                alt="Clara Miranda Vieira"
                loading="lazy"
              />
            ) : (
              <div className="about-placeholder">
                <span className="about-placeholder-initials">
                  CMV
                </span>
                <span>PORTRAIT / 001</span>
              </div>
            )}

            <span className="about-image-index">
              FIG. 01
            </span>

          </div>

          <div className="about-image-caption">
            <span>CLARA MIRANDA VIEIRA</span>
            <span>2026</span>
          </div>
          <div className="about-ribbon">
            <CyberSculpture
              variant="ribbon"
              cameraDistance={5.2}
            />
          </div>
        </motion.div>

        <motion.div
          className="about-content"
          initial={reduceMotion ? false : { opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >

          <span className="about-eyebrow">
            HELLO, WORLD.
          </span>

          <h3>{t('about.introTitle')}</h3>

          <div className="about-description">
            <p>{t('about.paragraph1')}</p>
            <p>{t('about.paragraph2')}</p>
            <p>{t('about.paragraph3')}</p>
          </div>

          <div className="about-details">
            {details.map(({ icon: Icon, label, value }) => (
              <div className="about-detail" key={label}>

                <div className="about-detail-icon">
                  <Icon size={19} aria-hidden="true" />
                </div>

                <div>
                  <span className="about-detail-label">
                    {label}
                  </span>

                  <p>{value}</p>
                </div>

              </div>
            ))}
          </div>
          <div className="about-resume">

            <a
              href="/resume/Resume_EN.pdf"
              download="Resume_EN.pdf"
              className="resume-button"
            >
              <Download size={16} />
              Resume — EN
            </a>

            <a
              href="/resume/Resume_PT.pdf"
              download="Resume_PT.pdf"
              className="resume-button"
            >
              <Download size={16} />
              Currículo — PT
            </a>

          </div>

        </motion.div>

      </div>

    </section>
  );
}
