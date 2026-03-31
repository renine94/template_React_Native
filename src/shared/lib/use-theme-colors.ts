import { useColorScheme } from 'nativewind';

import { THEME_COLORS } from '@/shared/config/colors';

export function useThemeColors() {
  const { colorScheme } = useColorScheme();
  return THEME_COLORS[colorScheme ?? 'light'];
}
