// Errors only from the recommended set: catches real mistakes (undefined names, unreachable code),
// not style. vendor/ is copied from the terminal as is; build/ is generated.
const js = require('@eslint/js');
const globals = require('globals');

module.exports = [
  { ignores: ['vendor/**', 'build/**', 'node_modules/**'] },
  js.configs.recommended,
  {
    rules: {
      'no-unused-vars': ['error', { argsIgnorePattern: '^_', varsIgnorePattern: '^_', caughtErrors: 'none' }],
      'no-empty': ['error', { allowEmptyCatch: true }],
    },
  },
  {
    files: ['app.js', 'boot.js', 'shell/**/*.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'script',
      // React and ReactDOM come from <script> tags (vendor/), not imports
      globals: { ...globals.browser, React: 'readonly', ReactDOM: 'readonly' },
    },
  },
  {
    files: ['build.js', 'server/**/*.js', 'test/**/*.js', 'eslint.config.js'],
    languageOptions: {
      ecmaVersion: 2022,
      sourceType: 'commonjs',
      globals: { ...globals.node },
    },
  },
  {
    // test/jest-compat.js gives node --test the jest globals
    files: ['test/**/*.js'],
    languageOptions: { globals: { ...globals.jest } },
  },
];
