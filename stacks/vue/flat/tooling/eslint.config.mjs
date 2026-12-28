import js from '@eslint/js';
import eslintConfigPrettier from 'eslint-config-prettier/flat';
import { defineConfig, globalIgnores } from 'eslint/config';
import simpleImportSort from 'eslint-plugin-simple-import-sort';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

export default defineConfig(
  globalIgnores(['dist/**', 'coverage/**']),
  {
    files: ['**/*.{js,mjs,cjs,ts,mts,cts,tsx,vue}'],
    extends: [js.configs.recommended],
  },
  {
    files: ['**/*.{ts,mts,cts,tsx,vue}'],
    extends: [tseslint.configs.recommended],
    languageOptions: {
      parserOptions: { tsconfigRootDir: import.meta.dirname },
    },
    rules: {
      '@typescript-eslint/no-extraneous-class': 'off',
    },
  },
  vue.configs['flat/recommended'],
  {
    files: ['src/**/*.{js,ts,tsx}', '**/*.vue'],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['**/*.config.{js,mjs,cjs,ts,mts,cts}', 'scripts/**/*.{js,mjs,cjs,ts,mts,cts}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: ['**/*.vue'],
    languageOptions: {
      parser: vueParser,
      parserOptions: { parser: tseslint.parser },
    },
    rules: {
      'vue/no-v-text-v-html-on-component': 'off',
      'vue/no-v-html': 'off',
    },
  },
  {
    files: ['**/*.{ts,mts,tsx,vue}'],
    plugins: { 'simple-import-sort': simpleImportSort },
    rules: {
      'simple-import-sort/imports': [
        'error',
        {
          groups: [
            ['^node:'],
            ['^vue', '^@?\\w'],
            ['^@/app', '^@/', '^~/'],
            ['^@/components', '^~/components'],
            ['^~/pages', '^~/layouts', '^@/pages', '^@/layouts'],
            ['^\\.\\.(?!/?$)', '^\\.\\./?$'],
            ['^\\./(?=.*/)(?!/?$)', '^\\.(?!/?$)', '^\\./?$'],
            ['^.+\\.s?css$'],
          ],
        },
      ],
      'simple-import-sort/exports': 'error',
    },
  },
  eslintConfigPrettier,
);
