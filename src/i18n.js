
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './locales/en.json';
import pt from './locales/pt.json';

const savedLanguage = localStorage.getItem('portfolio-language');
const initialLanguage = savedLanguage === 'pt' ? 'pt' : 'en';

i18n
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: en,
      },
      pt: {
        translation: pt,
      },
    },
    lng: initialLanguage,
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

document.documentElement.lang =
  initialLanguage === 'pt' ? 'pt-BR' : 'en';

i18n.on('languageChanged', (language) => {
  localStorage.setItem('portfolio-language', language);

  document.documentElement.lang =
    language === 'pt' ? 'pt-BR' : 'en';
});

export default i18n;
