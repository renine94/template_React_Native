// @ts-check
const { defineConfig } = require('eslint/config');
const expoConfig = require('eslint-config-expo/flat');
const prettierConfig = require('eslint-config-prettier');
const prettierPlugin = require('eslint-plugin-prettier');

module.exports = defineConfig([
  // Expo base (core + TypeScript + React + Expo rules)
  ...expoConfig,

  // Prettier: 충돌하는 ESLint 규칙 비활성화
  prettierConfig,

  // Prettier: 포맷팅 이슈를 ESLint warning으로 표시
  {
    plugins: { prettier: prettierPlugin },
    rules: {
      'prettier/prettier': 'warn',
    },
  },

  // 프로젝트 규칙 (src/ 내 TypeScript 파일)
  {
    files: ['src/**/*.{ts,tsx}'],
    rules: {
      // _prefix 변수는 unused 허용
      '@typescript-eslint/no-unused-vars': [
        'warn',
        { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
      ],

      // import 정렬: external → internal(@/ alias, FSD 레이어 순서) → relative
      'import/order': [
        'warn',
        {
          groups: ['builtin', 'external', 'internal', 'parent', 'sibling', 'index'],
          pathGroups: [
            { pattern: '@shared/**', group: 'internal', position: 'after' },
            { pattern: '@entities/**', group: 'internal', position: 'after' },
            { pattern: '@features/**', group: 'internal', position: 'after' },
            { pattern: '@widgets/**', group: 'internal', position: 'after' },
            { pattern: '@pages/**', group: 'internal', position: 'after' },
            { pattern: '@app/**', group: 'internal', position: 'after' },
            { pattern: '@/**', group: 'internal', position: 'after' },
          ],
          pathGroupsExcludedImportTypes: ['builtin'],
          'newlines-between': 'always',
          alphabetize: { order: 'asc', caseInsensitive: true },
        },
      ],

      // FSD 레이어 경계 + feature cross-import 차단
      'import/no-restricted-paths': [
        'error',
        {
          zones: [
            // ── Feature cross-import 차단 (새 feature 추가 시 여기에 등록) ──

            // ── FSD 레이어 역방향 import 차단 ──
            { target: './src/entities', from: './src/features', message: 'FSD 위반: entities에서 features를 import할 수 없습니다.' },
            { target: './src/entities', from: './src/widgets', message: 'FSD 위반: entities에서 widgets를 import할 수 없습니다.' },
            { target: './src/entities', from: './src/pages', message: 'FSD 위반: entities에서 pages를 import할 수 없습니다.' },
            { target: './src/shared', from: './src/entities', message: 'FSD 위반: shared에서 entities를 import할 수 없습니다.' },
            { target: './src/shared', from: './src/features', message: 'FSD 위반: shared에서 features를 import할 수 없습니다.' },
            { target: './src/features', from: './src/widgets', message: 'FSD 위반: features에서 widgets를 import할 수 없습니다.' },
            { target: './src/features', from: './src/pages', message: 'FSD 위반: features에서 pages를 import할 수 없습니다.' },
            { target: './src/widgets', from: './src/pages', message: 'FSD 위반: widgets에서 pages를 import할 수 없습니다.' },
          ],
        },
      ],
    },
  },

  // 무시 패턴
  {
    ignores: [
      'node_modules/',
      '.expo/',
      'dist/',
      'build/',
      'android/',
      'ios/',
      '*.config.js',
      '*.config.ts',
      'babel.config.js',
      'metro.config.js',
    ],
  },
]);
