import i18next from 'i18next';
import HttpBackend from 'i18next-http-backend';
import { initReactI18next } from 'react-i18next';

export const i18nReady = i18next
  .use(HttpBackend)
  .use(initReactI18next)
  .init({
    lng: 'en',
    fallbackLng: 'en',
    backend: { loadPath: './locales/{{lng}}.json' },
    react: { useSuspense: true },
    keySeparator: false,
    interpolation: { escapeValue: false },
  });

export default i18next;
