import CyberSculpture from '../components/three/CyberSculpture';
import { motion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import '../styles/hero.css';

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section id="home" className="hero">

      <div className="hero-top">
        <span>{t('hero.label')}</span>
        <span>BASED IN BRAZIL — BR</span>
      </div>

      <motion.div
        className="hero-content"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <div className="hero-sculpture">
          <CyberSculpture />
        </div>

        <div className="hero-introduction">
          <h1>Clara Miranda Vieira</h1>

          <p className="hero-role">
            {t('hero.role')}
          </p>

          <p className="hero-description">
            {t('hero.description')}
          </p>

          <a href="#projects" className="hero-button">
            {t('hero.cta')}
            <ArrowUpRight size={18} />
          </a>
        </div>
      </motion.div>

      <div className="hero-bottom">
        <div className="hero-status">
          <span className="status-dot" />
          {t('common.available')}
        </div>

        <a
          href="#projects"
          className="hero-scroll"
          aria-label={t('hero.cta')}
        >
          <ArrowDown size={20} />
        </a>

        <span className="hero-index">
          01 / INTRO
        </span>
      </div>

    </section>
  );
}
