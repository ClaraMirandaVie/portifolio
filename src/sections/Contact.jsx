
import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { useTranslation } from 'react-i18next';
import CyberSculpture from '../components/three/CyberSculpture';
import {
  Mail,
  Code2,
  BriefcaseBusiness,
  ArrowUpRight,
  Copy,
  Check,
} from 'lucide-react';

import '../styles/contact.css';

const email = 'claramiranda.vieira@gmail.com';

const socialLinks = [
  {
    name: 'LinkedIn',
    value: 'Clara Miranda Vieira',
    url: 'https://www.linkedin.com/in/clara-miranda-vieira-6a20343a2/',
    icon: BriefcaseBusiness,
  },
  {
    name: 'GitHub',
    value: 'ClaraMirandaVie',
    url: 'https://github.com/ClaraMirandaVie',
    icon: Code2,
  },
];

export default function Contact() {
  const { t } = useTranslation();
  const reduceMotion = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState('idle');

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('error');
    }
  }

  return (
    <section id="contact" className="contact-section">

      <div className="contact-meta">
        <span>05 / CONTACT</span>
        <span>GET IN TOUCH</span>
      </div>

      <motion.div
        className="contact-header"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >

        <div className="contact-introduction">
          <h2>
            {t('contact.heading')}
            <br />
            <em>{t('contact.headingAccent')}</em>
          </h2>

          <div className="contact-availability">
            <span className="contact-status-dot" />
            <span>{t('common.available')}</span>
          </div>
        </div>

        <div className="contact-sculpture">
          <CyberSculpture
            variant="bloom"
            cameraDistance={5.8}
          />
        </div>

      </motion.div>

      <div className="contact-links">

        <div className="contact-link">

          <a
            href={`mailto:${email}`}
            className="contact-link-main"
          >
            <div className="contact-icon">
              <Mail size={24} aria-hidden="true" />
            </div>

            <div className="contact-link-info">
              <h3>Email</h3>
              <p>{email}</p>
            </div>

            <ArrowUpRight
              size={22}
              className="contact-arrow"
              aria-hidden="true"
            />
          </a>

          <button
            type="button"
            className="contact-copy"
            onClick={copyEmail}
            aria-label={t('contact.copyEmail')}
            title={t('contact.copyEmail')}
          >
            {copyStatus === 'copied'
              ? <Check size={18} />
              : <Copy size={18} />}
          </button>

        </div>

        {socialLinks.map((link) => {
          const Icon = link.icon;

          return (
            <div className="contact-link" key={link.name}>
              <a
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link-main"
              >
                <div className="contact-icon">
                  <Icon size={24} aria-hidden="true" />
                </div>

                <div className="contact-link-info">
                  <h3>{link.name}</h3>
                  <p>{link.value}</p>
                </div>

                <ArrowUpRight
                  size={22}
                  className="contact-arrow"
                  aria-hidden="true"
                />
              </a>
            </div>
          );
        })}

      </div>

      <p className="contact-feedback" role="status">
        {copyStatus === 'copied' && t('contact.copied')}
        {copyStatus === 'error' && t('contact.copyError')}
      </p>

      <div className="contact-end">
        <span>05 / END</span>
      </div>

    </section>
  );
}
