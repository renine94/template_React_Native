import { getLocales } from 'expo-localization';
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import en from './dictionaries/en.json';
import ko from './dictionaries/ko.json';

const SUPPORTED_LANGUAGES = ['ko', 'en'] as const;

function getDeviceLanguage(): (typeof SUPPORTED_LANGUAGES)[number] {
  const deviceLang = getLocales()[0]?.languageCode ?? 'ko';
  return (SUPPORTED_LANGUAGES as readonly string[]).includes(deviceLang)
    ? (deviceLang as (typeof SUPPORTED_LANGUAGES)[number])
    : 'ko';
}

// eslint-disable-next-line import/no-named-as-default-member
i18n.use(initReactI18next).init({
  resources: {
    ko: { translation: ko },
    en: { translation: en },
  },
  ns: ['translation'],
  defaultNS: 'translation',
  lng: getDeviceLanguage(),
  fallbackLng: 'ko',
  interpolation: {
    escapeValue: false,
  },
});

export default i18n;
