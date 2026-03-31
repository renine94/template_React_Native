import { useEffect, type PropsWithChildren } from 'react';
import { useTranslation } from 'react-i18next';

import '@/shared/config/i18n';
import { useAppSettingsStore } from '@/shared/model/app-settings-store';

export function I18nProvider({ children }: PropsWithChildren) {
  const language = useAppSettingsStore((s) => s.language);
  const { i18n } = useTranslation();

  useEffect(() => {
    if (i18n.language !== language) {
      i18n.changeLanguage(language);
    }
  }, [language, i18n]);

  return <>{children}</>;
}
