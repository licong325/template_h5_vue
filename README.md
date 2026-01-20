# Vue 3 H5 项目模板

基于 Vue 3 + TypeScript + Vite 的移动端 H5 项目模板，开箱即用。

## 技术栈

| 技术 | 版本 | 说明 |
| --- | --- | --- |
| Vue | 3.5+ | 渐进式 JavaScript 框架 |
| TypeScript | 5.9+ | JavaScript 超集 |
| Vite | 7.x | 下一代前端构建工具 |
| Vant | 4.x | 移动端 UI 组件库 |
| Pinia | 3.x | Vue 状态管理 |
| Vue Router | 4.x | Vue 官方路由 |
| Vue I18n | 11.x | 国际化解决方案 |
| Axios | 1.x | HTTP 请求库 |

## 功能特性

- [x] Vue 3 Composition API + `<script setup>` 语法
- [x] TypeScript 支持
- [x] Vant 4 组件按需自动引入
- [x] Pinia 状态管理 + 持久化存储
- [x] Vue Router 路由管理 + keep-alive 缓存
- [x] Axios 请求封装（拦截器、错误处理）
- [x] Vue I18n 国际化（中文/英文）
- [x] postcss-px-to-viewport 移动端适配（750px 设计稿）
- [x] ESLint + Prettier 代码规范
- [x] Husky + lint-staged Git 提交规范
- [x] 环境变量配置（开发/生产）
- [x] 全局 Loading 遮罩层组件

## 项目结构

```
src/
├── assets/                  # 静态资源
│   └── styles/              # 全局样式
├── components/              # 公共组件
│   └── common/              # 通用组件
│       ├── loading/         # Loading 组件模块
│       │   ├── Loading.vue  # Loading 组件
│       │   ├── loading.ts   # 函数式调用 API
│       │   └── index.ts     # 模块导出
│       └── index.ts         # common 统一导出
├── composables/             # 组合式函数
│   ├── useLoading.ts        # Loading 状态管理
│   └── index.ts
├── locales/                 # 国际化
│   ├── zh-CN.ts             # 中文
│   ├── en-US.ts             # 英文
│   └── index.ts
├── pages/                   # 页面
│   ├── home/                # 首页
│   ├── demo/                # 示例页
│   ├── api-test/            # 接口测试页
│   └── error/               # 错误页
├── router/                  # 路由配置
├── services/                # 服务层
│   ├── api/                 # API 接口
│   └── request.ts           # Axios 封装
├── stores/                  # 状态管理
│   └── modules/             # 状态模块
├── utils/                   # 工具函数
├── App.vue                  # 根组件
└── main.ts                  # 入口文件
```

## 快速开始

### 环境要求

- **Node.js >= 20.19.0**（推荐）或 >= 22.12.0
- pnpm >= 8.0.0（推荐）或 npm >= 9.0.0

> **注意**：Vite 7.x 和部分依赖要求 Node.js 20.19.0+，低版本可能会出现警告。
>
> 检查 Node.js 版本：`node -v`
>
> 推荐使用 [nvm](https://github.com/nvm-sh/nvm) 或 [fnm](https://github.com/Schniz/fnm) 管理 Node.js 版本。

### 安装依赖

```bash
# 使用 pnpm（推荐）
pnpm install

# 或使用 npm
npm install
```

### 开发命令

```bash
# 启动开发服务器（默认模式）
npm run dev

# 使用开发环境配置启动
npm run dev:dev

# 使用生产环境配置启动
npm run dev:prod

# 构建生产版本
npm run build

# 预览构建结果
npm run preview

# 代码检查
npm run lint

# 类型检查
npm run type-check

# 格式化代码
npm run format
```

## 环境变量

项目支持多环境配置，环境变量文件：

| 文件 | 说明 |
| --- | --- |
| `.env` | 所有环境通用 |
| `.env.development` | 开发环境 |
| `.env.production` | 生产环境 |

### 可用变量

```bash
# API 基础地址
VITE_API_BASE_URL=/api

# 调试模式
VITE_DEBUG=true

# 应用标题
VITE_APP_TITLE=Vue3 H5 Template
```

## 使用指南

### Axios 请求

```typescript
import { request } from '@/services/request'

// GET 请求
const data = await request.get<UserInfo>('/user/info')

// POST 请求
const result = await request.post('/user/login', { username, password })

// 带 loading
const data = await request.get('/api/data', {}, { showLoading: true })
```

### 全局 Loading

```typescript
import { showLoading, hideLoading, withGlobalLoading } from '@/components/common'

// 手动控制
showLoading({ text: '加载中...' })
await doSomething()
hideLoading()

// 自动控制
await withGlobalLoading(async () => {
  await doSomething()
}, { text: '提交中...' })
```

### 状态管理

```typescript
import { useUserStore, useAppStore } from '@/stores'

const userStore = useUserStore()
const appStore = useAppStore()

// 用户信息
userStore.setToken('xxx')
userStore.logout()

// 语言切换
appStore.setLanguage('en-US')
```

### 国际化

```typescript
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

// 在模板中
{{ t('common.loading') }}

// 在脚本中
const text = t('common.loading')
```

### 组合式函数

```typescript
import { useLoading } from '@/composables'

const { loading, withLoading } = useLoading()

// 自动管理 loading 状态
await withLoading(async () => {
  await fetchData()
})
```

## 移动端适配

项目使用 `postcss-px-to-viewport-8-plugin` 进行移动端适配：

- 设计稿宽度：750px
- 直接使用设计稿上的 px 值即可
- 自动转换为 vw 单位

```css
/* 输入 */
.box {
  width: 200px;
  font-size: 28px;
}

/* 输出 */
.box {
  width: 26.66667vw;
  font-size: 3.73333vw;
}
```

## 代码规范

项目使用 ESLint + Prettier + Husky + lint-staged 保证代码质量。

### 工具说明

| 工具 | 作用 |
| --- | --- |
| ESLint | 代码语法检查，发现潜在问题 |
| Prettier | 代码格式化，统一代码风格 |
| Husky | Git 钩子管理，在提交时触发检查 |
| lint-staged | 只检查暂存区文件，提升检查速度 |

### lint-staged 配置

```json
{
  "lint-staged": {
    "*.{js,ts,vue}": ["eslint --fix", "prettier --write"],
    "*.{json,css,scss,md}": ["prettier --write"]
  }
}
```

### Git 提交流程

```
git add file.vue              # 1. 暂存文件
         ↓
git commit -m "提交信息"       # 2. 执行提交
         ↓
Husky 触发 pre-commit 钩子    # 3. 触发 Git 钩子
         ↓
执行 npx lint-staged          # 4. 运行 lint-staged
         ↓
只检查暂存区的文件             # 5. 仅处理本次提交的文件
         ↓
eslint --fix + prettier       # 6. 自动修复 + 格式化
         ↓
通过 → 提交成功                # 7a. 检查通过，完成提交
失败 → 提交被阻止              # 7b. 检查失败，需手动修复
```

### 提交失败示例

```bash
$ git commit -m "更新首页"

✖ eslint --fix:
  src/pages/home/index.vue
    12:5  error  'unusedVar' is defined but never used  @typescript-eslint/no-unused-vars

husky - pre-commit hook exited with code 1 (error)
```

遇到此情况需要手动修复错误后重新提交。

### 手动执行检查

```bash
# 检查所有文件
npm run lint

# 格式化所有文件
npm run format
```

## IDE 支持

推荐使用 [VS Code](https://code.visualstudio.com/) + 以下插件：

- [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar)
- [TypeScript Vue Plugin](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin)
- [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint)
- [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode)

## License

MIT
