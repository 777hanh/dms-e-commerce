// @ts-check
import { createConfigForNuxt } from '@nuxt/eslint-config/flat';
import eslintPluginPrettierRecommended from 'eslint-plugin-prettier/recommended';

export default createConfigForNuxt({
  features: {
    // Enable stylistic rules for formatting (optional, since we're using Prettier)
    stylistic: false,
  },
})
  .prepend(
    // Add global ignores
    {
      ignores: [
        '**/node_modules/**',
        '**/.nuxt/**',
        '**/dist/**',
        '**/.output/**',
        '**/coverage/**',
        '**/.cache/**',
      ],
    }
  )
  .append(
    // Integrate Prettier - this disables conflicting ESLint rules and runs Prettier as ESLint
    eslintPluginPrettierRecommended,
    // Custom rules
    {
      rules: {
        // Vue specific rules
        'vue/multi-word-component-names': 'warn',
        'vue/no-v-html': 'warn',
        'vue/require-default-prop': 'off',
        'vue/require-explicit-emits': 'warn',
        'vue/component-name-in-template-casing': ['error', 'PascalCase'],
        'vue/block-order': [
          'error',
          {
            order: ['script', 'template', 'style'],
          },
        ],

        // TypeScript rules
        '@typescript-eslint/no-unused-vars': [
          'warn',
          {
            argsIgnorePattern: '^_',
            varsIgnorePattern: '^_',
          },
        ],
        '@typescript-eslint/no-explicit-any': 'warn',

        // General rules
        'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',
        'no-debugger': process.env.NODE_ENV === 'production' ? 'error' : 'off',
        'prefer-const': 'error',
        'no-var': 'error',
      },
    }
  );
