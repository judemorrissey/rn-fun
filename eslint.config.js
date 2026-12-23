const reactNativeConfig = require('@react-native/eslint-config/flat');
const {defineConfig, globalIgnores} = require('eslint/config');
const {default: perfectionist} = require('eslint-plugin-perfectionist');
const prettierRecommended = require('eslint-plugin-prettier/recommended');
const react = require('eslint-plugin-react');

const OFF = 'off';
const ERROR = 'error';

module.exports = defineConfig([
  globalIgnores(['android/', 'coverage/', 'ios/', 'vendor/']),

  reactNativeConfig,
  react.configs.flat.recommended,
  prettierRecommended,

  {
    settings: {
      react: {
        version: 'detect',
      },
    },
    rules: {
      'react-hooks/exhaustive-deps': 'warn',
      'react-hooks/rules-of-hooks': ERROR,
    },
  },

  {
    files: ['**/*.ts', '**/*.tsx'],
    plugins: {perfectionist},
    rules: {
      '@typescript-eslint/no-shadow': [ERROR],
      'no-shadow': OFF,
      'no-undef': OFF,
      // use some typescript rules instead of the default eslint
      // https://github.com/typescript-eslint/typescript-eslint/blob/main/packages/eslint-plugin/docs/rules/no-use-before-define.md#how-to-use
      'no-use-before-define': OFF,
      '@typescript-eslint/no-use-before-define': [ERROR],
      // https://github.com/typescript-eslint/typescript-eslint/blob/main/packages/eslint-plugin/docs/rules/no-unused-vars.md#how-to-use
      'no-unused-vars': OFF,
      '@typescript-eslint/no-unused-vars': [ERROR, {args: 'none'}],
      // type imports live in their own `import type` statements
      'no-duplicate-imports': [ERROR, {allowSeparateTypeImports: true}],
      // https://github.com/typescript-eslint/typescript-eslint/blob/main/packages/eslint-plugin/docs/rules/consistent-type-imports.md
      '@typescript-eslint/consistent-type-imports': [ERROR],
      // https://github.com/typescript-eslint/typescript-eslint/blob/main/packages/eslint-plugin/docs/rules/strict-boolean-expressions.md
      // TODO: why does this cause ESLint to stop working?
      // '@typescript-eslint/strict-boolean-expressions': [
      //   ERROR, {
      //     'allowString': false,
      //     'allowNumber': false,
      //     'allowNullableObject': false,
      //   },
      // ],
      // https://perfectionist.dev/rules
      'perfectionist/sort-enums': ERROR,
      'perfectionist/sort-interfaces': ERROR,
      'perfectionist/sort-object-types': ERROR,
      // react specific rules
      'react/jsx-boolean-value': [ERROR, 'always'],
      'react/jsx-fragments': ERROR,
      'react/jsx-no-literals': ERROR,
      'react/jsx-no-useless-fragment': ERROR,
      'react/jsx-sort-props': ERROR,
      'react/jsx-pascal-case': [ERROR],
      'react/jsx-no-bind': ERROR,
      // various other rules outside of the template
      'curly': ERROR,
      'default-case': ERROR,
      'default-case-last': ERROR,
      'default-param-last': ERROR,
      'dot-notation': ERROR,
      'eqeqeq': [
        ERROR,
        'always',
        {
          null: 'never',
        },
      ],
      'no-await-in-loop': ERROR,
      'no-confusing-arrow': ERROR,
      'no-console': ERROR,
      'no-constant-condition': [
        ERROR,
        {
          checkLoops: false,
        },
      ],
      'no-div-regex': ERROR,
      'no-else-return': ERROR,
      'no-empty-function': ERROR,
      'no-eval': ERROR,
      'no-extend-native': ERROR,
      'no-extra-bind': ERROR,
      'no-func-assign': ERROR,
      'no-implicit-coercion': ERROR,
      'no-implicit-globals': ERROR,
      'no-implied-eval': ERROR,
      'no-iterator': ERROR,
      'no-loop-func': ERROR,
      'no-multi-str': ERROR,
      'no-negated-condition': ERROR,
      'no-nested-ternary': ERROR,
      'no-new': ERROR,
      'no-new-func': ERROR,
      'no-new-wrappers': ERROR,
      'no-octal-escape': ERROR,
      'no-param-reassign': ERROR,
      'no-proto': ERROR,
      'no-prototype-builtins': ERROR,
      'no-redeclare': ERROR,
      'no-return-assign': ERROR,
      'no-return-await': ERROR,
      'no-script-url': ERROR,
      'no-self-compare': ERROR,
      'no-sequences': ERROR,
      'no-tabs': ERROR,
      'no-template-curly-in-string': ERROR,
      'no-throw-literal': ERROR,
      'no-undef-init': ERROR,
      'no-undefined': ERROR,
      'no-useless-backreference': ERROR,
      'no-useless-concat': ERROR,
      'no-useless-return': ERROR,
      'prefer-const': ERROR,
      'prefer-regex-literals': ERROR,
      'radix': ERROR,
      'require-atomic-updates': ERROR,
      'require-await': ERROR,
      'require-unicode-regexp': ERROR,
      'sort-imports': [ERROR, {ignoreDeclarationSort: true}],
      'sort-keys': ERROR,
      'spaced-comment': [
        ERROR,
        'always',
        {
          line: {
            markers: ['/'],
            exceptions: ['-', '+'],
          },
          block: {
            markers: ['!'],
            exceptions: ['*'],
            balanced: true,
          },
        },
      ],
      'wrap-iife': [ERROR, 'inside'],
      'yoda': [
        ERROR,
        'never',
        {
          exceptRange: true,
        },
      ],
    },
  },

  {
    files: ['src/lib/theme/*.ts'],
    rules: {
      'sort-keys': OFF,
    },
  },
]);
