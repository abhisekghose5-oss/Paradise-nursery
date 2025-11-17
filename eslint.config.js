import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
// `defineConfig` and `globalIgnores` are not exported from 'eslint/config'.
// For flat config, you typically export an array of config objects directly.
// Global ignores are specified using the 'ignores' property in a config object.

export default [
  {
    ignores: ['dist'], // Specify files and directories to ignore globally.
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: {
        ecmaVersion: 'latest', // Use 'latest' for the most recent ECMAScript features.
        ecmaFeatures: { jsx: true },
        sourceType: 'module',
      },
    },
    rules: {
      'no-unused-vars': ['error', { varsIgnorePattern: '^[A-Z_]' }],
    },
  },
];
