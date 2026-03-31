import { type ExpoConfig, type ConfigContext } from 'expo/config';

const APP_ENV = (process.env.APP_ENV || 'dev') as 'dev' | 'prod';

const envConfig = {
  dev: {
    name: '오늘코디 (Dev)',
    bundleId: 'com.reninelabs.todayoutpit.dev',
  },
  prod: {
    name: '오늘코디',
    bundleId: 'com.reninelabs.todayoutpit',
  },
} as const;

const env = envConfig[APP_ENV];

export default ({ config }: ConfigContext): ExpoConfig => ({
  ...config,
  name: env.name,
  slug: 'today-outpit',
  version: '1.0.0',
  orientation: 'portrait',
  icon: './src/assets/images/icon.png',
  scheme: 'todayoutpit',
  userInterfaceStyle: 'automatic',
  ios: {
    supportsTablet: false,
    bundleIdentifier: env.bundleId,
    buildNumber: '1',
    infoPlist: {
      ITSAppUsesNonExemptEncryption: false,
    },
  },
  android: {
    adaptiveIcon: {
      foregroundImage: './src/assets/images/adaptive-icon.png',
      backgroundColor: '#ffffff',
    },
    package: env.bundleId,
    versionCode: 1,
  },
  web: {
    bundler: 'metro',
    output: 'static',
    favicon: './src/assets/images/favicon.png',
  },
  plugins: [
    ['expo-router', { root: './src/app' }],
    [
      'expo-splash-screen',
      {
        image: './src/assets/images/icon.png',
        resizeMode: 'contain' as const,
        backgroundColor: '#ffffff',
      },
    ],
    'expo-system-ui',
    'expo-localization',
    'expo-font',
    'expo-image',
  ],
  experiments: {
    typedRoutes: true,
  },
  extra: {
    router: { root: './src/app' },
    eas: { projectId: '' },
  },
  owner: 'kjaegu9771',
});
