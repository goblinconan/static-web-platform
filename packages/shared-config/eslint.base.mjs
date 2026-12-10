import js from '@eslint/js';
import prettier from 'eslint-config-prettier';
import vue from 'eslint-plugin-vue';
import globals from 'globals';
import tseslint from 'typescript-eslint';
import vueParser from 'vue-eslint-parser';

const DEFAULT_IGNORES = [
  '**/node_modules/**',
  '**/dist/**',
  '**/.astro/**',
  '**/.vitepress/cache/**',
  '**/.vitepress/dist/**',
  '**/artifacts/**',
  '**/coverage/**',
  '**/playwright-report/**',
  '**/test-results/**',
];

/**
 * 生成全项目共享的 ESLint 扁平配置。
 * 各应用可传入额外忽略目录，或在返回数组后追加框架专用配置。
 */
export function createEslintConfig(options = {}) {
  const { ignores = [] } = options;

  return tseslint.config(
    {
      ignores: [...DEFAULT_IGNORES, ...ignores],
    },
    {
      files: ['**/*.{js,mjs,cjs,ts,tsx}'],
      extends: [js.configs.recommended, ...tseslint.configs.recommended],
      languageOptions: {
        ecmaVersion: 'latest',
        sourceType: 'module',
        globals: {
          ...globals.browser,
          ...globals.node,
        },
      },
      rules: {
        '@typescript-eslint/consistent-type-imports': ['error', { prefer: 'type-imports' }],
        '@typescript-eslint/no-unused-vars': [
          'error',
          { argsIgnorePattern: '^_', varsIgnorePattern: '^_' },
        ],
        'no-console': ['warn', { allow: ['warn', 'error'] }],
      },
    },
    ...vue.configs['flat/recommended'],
    {
      files: ['**/*.vue'],
      languageOptions: {
        parser: vueParser,
        parserOptions: {
          parser: tseslint.parser,
          ecmaVersion: 'latest',
          sourceType: 'module',
          extraFileExtensions: ['.vue'],
        },
        globals: {
          ...globals.browser,
        },
      },
      rules: {
        'vue/multi-word-component-names': 'off',
        // 模板中的变量引用无法被 TS 规则识别，交给 vue/no-unused-vars 处理
        '@typescript-eslint/no-unused-vars': 'off',
      },
    },
    {
      files: ['scripts/**/*.mjs'],
      rules: {
        'no-console': 'off',
      },
    },
    prettier,
  );
}
