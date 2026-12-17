
import { useTranslation } from 'react-i18next';
import { ArrowUp, Sparkles } from 'lucide-react';

import '../styles/footer.css';

export default function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">

      <div className="footer-container">

        <a
          href="#home"
          className="footer-brand"
          aria-label={t('footer.backToTop')}
        >
          <Sparkles size={20} aria-hidden="true" />
          <span>CMV.</span>
        </a>

        <div className="footer-copyright">
          <p>© {year} Clara Miranda Vieira</p>
          <span>{t('footer.rights')}</span>
        </div>

        <a
          href="#home"
          className="footer-back-to-top"
          aria-label={t('footer.backToTop')}
        >
          <span>{t('footer.backToTop')}</span>
          <ArrowUp size={18} aria-hidden="true" />
        </a>

      </div>

    </footer>
  );
}
