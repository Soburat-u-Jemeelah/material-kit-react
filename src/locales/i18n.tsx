import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
// This helps remember the user's choice even after a page refresh
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      en: {
        translation: {
          greeting: 'Hello',
          description: 'Welcome to my website'
        }
      },
      de: {
        translation: {
          greeting: 'Hallo',
          description: 'Willkommen auf meiner Webseite'
        }
      }
      // Add more languages here
    },
    lng: 'en', // default language
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;