import AsyncStorage from '@react-native-async-storage/async-storage';
import { getLocales } from 'expo-localization';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';

export type ThemeMode = 'light' | 'dark' | 'system';
export type LanguageCode = 'ko' | 'en';

const SUPPORTED_LANGUAGES: readonly LanguageCode[] = ['ko', 'en'];

function getDeviceLanguage(): LanguageCode {
  const deviceLang = getLocales()[0]?.languageCode ?? 'ko';
  return SUPPORTED_LANGUAGES.includes(deviceLang as LanguageCode)
    ? (deviceLang as LanguageCode)
    : 'ko';
}

type AppSettingsState = {
  themeMode: ThemeMode;
  setThemeMode: (mode: ThemeMode) => void;
  language: LanguageCode;
  setLanguage: (lang: LanguageCode) => void;
};

export const useAppSettingsStore = create<AppSettingsState>()(
  persist(
    (set) => ({
      themeMode: 'system',
      setThemeMode: (mode) => set({ themeMode: mode }),
      language: getDeviceLanguage(),
      setLanguage: (lang) => set({ language: lang }),
    }),
    {
      name: 'app-settings-storage',
      storage: createJSONStorage(() => AsyncStorage),
    },
  ),
);
