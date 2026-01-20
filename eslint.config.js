/**
 * ESLint 配置文件 (Flat Config 格式 - ESLint 9.x)
 *
 * 规则级别说明:
 * - 'off' 或 0: 关闭规则
 * - 'warn' 或 1: 警告（不影响退出码）
 * - 'error' 或 2: 错误（退出码为 1）
 *
 * 常用忽略方式:
 * - 忽略某行: // eslint-disable-next-line rule-name
 * - 忽略整个文件: 在文件顶部添加 // eslint-disable
// - 忽略未使用变量: 使用 _ 前缀，如 _unusedVar
 */

// ESLint 官方 JavaScript 规则集
import js from '@eslint/js'
// TypeScript ESLint 插件和解析器
import tseslint from 'typescript-eslint'
// Vue 文件检查插件
import pluginVue from 'eslint-plugin-vue'
// 关闭所有与 Prettier 冲突的 ESLint 规则
import prettier from 'eslint-config-prettier'
// 将 Prettier 作为 ESLint 规则运行
import pluginPrettier from 'eslint-plugin-prettier'

export default tseslint.config(
  /**
   * 忽略配置
   * 这些文件/目录不会被 ESLint 检查
   */
  {
    ignores: [
      'node_modules', // 依赖目录
      'dist', // 构建输出目录
      '*.d.ts' // TypeScript 类型声明文件
    ]
  },

  /**
   * 主要配置
   */
  {
    /**
     * 继承的规则集
     * 这些是预设的规则配置，会被后面的 rules 覆盖
     */
    extends: [
      js.configs.recommended, // ESLint 推荐的 JavaScript 规则
      ...tseslint.configs.recommended, // TypeScript 推荐规则
      ...pluginVue.configs['flat/recommended'] // Vue 3 推荐规则
    ],

    /**
     * 指定要检查的文件类型
     * 只有匹配这些模式的文件才会被检查
     */
    files: ['**/*.{ts,vue}'],

    /**
     * 语言选项配置
     */
    languageOptions: {
      ecmaVersion: 'latest', // 使用最新的 ECMAScript 语法
      sourceType: 'module', // 使用 ES Module 模块系统
      parserOptions: {
        parser: tseslint.parser // Vue 文件中的 <script> 使用 TypeScript 解析器
      }
    },

    /**
     * 插件配置
     */
    plugins: {
      prettier: pluginPrettier // 注册 Prettier 插件
    },

    /**
     * 具体规则配置
     */
    rules: {
      // 引入 Prettier 兼容规则
      ...prettier.rules,

      // Prettier 格式错误视为 ESLint 错误
      // 这样代码格式问题会在 ESLint 检查时报错
      'prettier/prettier': 'error',

      // 关闭组件名必须多单词的限制
      // 允许使用单词组件名，如 index.vue、Home.vue
      'vue/multi-word-component-names': 'off',

      // 允许使用 v-html 指令
      // 注意: 使用 v-html 时要确保内容安全，防止 XSS 攻击
      'vue/no-v-html': 'off',

      // 使用 any 类型时发出警告（不报错）
      // 建议尽量使用具体类型，但不强制
      '@typescript-eslint/no-explicit-any': 'warn',

      // 未使用的变量发出警告
      // 但以 _ 开头的变量和参数会被忽略（常用于占位）
      // 例如: const _unused = 'ok'; function handler(_event) {}
      '@typescript-eslint/no-unused-vars': [
        'warn',
        {
          argsIgnorePattern: '^_', // 忽略 _ 开头的参数
          varsIgnorePattern: '^_' // 忽略 _ 开头的变量
        }
      ],

      // console 语句检查
      // 生产环境: 警告（提醒删除调试代码）
      // 开发环境: 关闭（允许使用 console 调试）
      'no-console': process.env.NODE_ENV === 'production' ? 'warn' : 'off',

      // debugger 语句检查
      // 生产环境: 警告（不应该有 debugger）
      // 开发环境: 关闭（允许使用 debugger 调试）
      'no-debugger': process.env.NODE_ENV === 'production' ? 'warn' : 'off'
    }
  }
)
