import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import tseslint from 'typescript-eslint'
import importX from 'eslint-plugin-import-x'
import unicorn from 'eslint-plugin-unicorn'
import { defineConfig, globalIgnores } from 'eslint/config'
import perfectionist from 'eslint-plugin-perfectionist'
import eslintConfigPrettier from 'eslint-config-prettier'

export default defineConfig([
  globalIgnores(['dist', 'build', 'coverage', '*.config.{js,ts}', '**/*.d.ts']),
  {
    files: ['**/*.{ts,tsx}'],
    linterOptions: { reportUnusedDisableDirectives: true },
    languageOptions: {
      ecmaVersion: 2024,
      sourceType: 'module',
      globals: { ...globals.browser, ...globals.vitest, JSX: true },
      parserOptions: { projectService: true, tsconfigRootDir: import.meta.dirname },
    },
    plugins: {
      'react-hooks': reactHooks,
      'react-refresh': reactRefresh,
      'import-x': importX,
      unicorn,
      perfectionist,
    },
    settings: {
      'import-x/resolver': {
        alias: {
          map: [['@', './src']],
          extensions: ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.d.ts'],
        },
        node: {
          extensions: ['.ts', '.tsx', '.js', '.jsx', '.mjs', '.d.ts'],
        },
      },
    },
    extends: [js.configs.recommended, ...tseslint.configs.strictTypeChecked, eslintConfigPrettier],
    rules: {
      '@typescript-eslint/no-confusing-void-expression': ['warn', { ignoreArrowShorthand: true }],
      'react-refresh/only-export-components': ['warn', { allowConstantExport: true }],
      ...reactHooks.configs['recommended-latest'].rules,
      'import-x/order': 'off',

      'perfectionist/sort-imports': [
        'warn',
        {
          type: 'natural',
          newlinesBetween: 'always',
          sortSideEffects: true,
          groups: [
            'builtin',
            'external',
            ['internal', 'parent', 'sibling', 'index'],
            'type',
            'side-effect',
            'style',
            'assets',
          ],
          internalPattern: ['^@/'],
          customGroups: {
            value: {
              style: ['\\.(css|scss|sass|less)$'],
              assets: ['\\.(png|jpe?g|gif|svg|webp|avif|ico)$'],
            },
          },
        },
      ],

      'import-x/no-unresolved': [
        'error',
        {
          ignore: ['^virtual:', '\\.(css|less|sass|scss)$', '\\.(png|jpe?g|gif|svg|webp|ico)$'],
        },
      ],
      'import-x/no-deprecated': 'warn',
      'import-x/no-duplicates': 'error',

      '@typescript-eslint/consistent-type-imports': [
        'error',
        { prefer: 'type-imports', fixStyle: 'inline-type-imports' },
      ],
      '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_', varsIgnorePattern: '^_' }],
      '@typescript-eslint/no-floating-promises': ['error', { ignoreVoid: true }],

      'unicorn/filename-case': ['error', { cases: { camelCase: true, pascalCase: true } }],
      'unicorn/prefer-node-protocol': 'error',
      'unicorn/no-array-push-push': 'warn',
      'unicorn/no-useless-undefined': 'warn',

      'no-console': ['warn', { allow: ['warn', 'error'] }],
      eqeqeq: ['error', 'smart'],
      'no-restricted-imports': ['error', { patterns: ['../*'] }],
    },
  },
])
