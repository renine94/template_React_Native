import {
  DarkTheme,
  DefaultTheme,
  ThemeProvider as NavThemeProvider,
  Theme,
} from '@react-navigation/native';
import { useColorScheme } from 'nativewind';
import { useEffect, type PropsWithChildren } from 'react';

import { THEME_COLORS } from '@/shared/config/colors';
import { useAppSettingsStore } from '@/shared/model/app-settings-store';

function createNavTheme(mode: 'light' | 'dark'): Theme {
  const baseTheme = mode === 'dark' ? DarkTheme : DefaultTheme;
  const colors = THEME_COLORS[mode];

  return {
    ...baseTheme,
    colors: {
      ...baseTheme.colors,
      primary: colors.primary,
      background: colors.background,
      card: colors.card,
      text: colors.foreground,
      border: colors.border,
      notification: colors.destructive,
    },
  };
}

const NAV_LIGHT_THEME = createNavTheme('light');
const NAV_DARK_THEME = createNavTheme('dark');

export function ThemeProvider({ children }: PropsWithChildren) {
  const themeMode = useAppSettingsStore((s) => s.themeMode);
  const { colorScheme, setColorScheme } = useColorScheme();

  useEffect(() => {
    setColorScheme(themeMode);
  }, [themeMode, setColorScheme]);

  const resolvedScheme = colorScheme === 'dark' ? 'dark' : 'light';
  const navTheme = resolvedScheme === 'dark' ? NAV_DARK_THEME : NAV_LIGHT_THEME;

  return <NavThemeProvider value={navTheme}>{children}</NavThemeProvider>;
}
