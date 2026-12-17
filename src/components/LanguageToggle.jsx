
import { useTranslation } from 'react-i18next';
import '../styles/language-toggle.css';

export default function LanguageToggle() {
  const { t, i18n } = useTranslation();

  const isEnglish = i18n.language === 'en';

  function toggleLanguage() {
    i18n.changeLanguage(isEnglish ? 'pt' : 'en');
  }

  return (
    <button
      className="language-toggle"
      onClick={toggleLanguage}
      type="button"
      aria-label={t('common.switchLanguage')}
    >
      <span className={isEnglish ? 'active' : ''}>
        EN
      </span>

      <span className="language-divider">/</span>

      <span className={!isEnglish ? 'active' : ''}>
        PT
      </span>
    </button>
  );
}
