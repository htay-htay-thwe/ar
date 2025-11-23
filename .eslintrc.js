/* eslint-env node */

module.exports = {
  extends: ['universe/native', 'universe/shared/typescript-analysis'],
  parserOptions: {
    project: ['./tsconfig.json'],
    tsconfigRootDir: __dirname,
  },
  rules: {
    'react/jsx-props-no-spreading': 'off',
    'react-native/no-inline-styles': 'off',
    'import/order': 'off',
  },
};
