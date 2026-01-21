# Vue 3 H5 项目模板

<div align="center">

![Vue](https://img.shields.io/badge/Vue-3.5+-4FC08D?style=flat-square&logo=vue.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.9+-3178C6?style=flat-square&logo=typescript)
![Vite](https://img.shields.io/badge/Vite-7.x-646CFF?style=flat-square&logo=vite)
![Vant](https://img.shields.io/badge/Vant-4.x-07c160?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)

**基于 Vue 3 + TypeScript + Vite 的移动端 H5 项目模板，开箱即用。**

[功能特性](#功能特性) •
[快速开始](#快速开始) •
[项目结构](#项目结构) •
[使用指南](#使用指南) •
[部署指南](#部署指南)

</div>

---

## 目录

- [技术栈](#技术栈)
- [功能特性](#功能特性)
- [项目结构](#项目结构)
- [快速开始](#快速开始)
  - [环境要求](#环境要求)
  - [安装依赖](#安装依赖)
  - [开发命令](#开发命令)
- [架构设计](#架构设计)
  - [整体架构](#整体架构)
  - [目录职责](#目录职责)
- [环境变量](#环境变量)
- [使用指南](#使用指南)
  - [HTTP 请求封装](#http-请求封装)
  - [状态管理](#状态管理)
  - [全局 Loading](#全局-loading)
  - [国际化配置](#国际化配置)
  - [路由管理](#路由管理)
  - [组合式函数](#组合式函数)
- [移动端适配](#移动端适配)
- [代码规范](#代码规范)
- [部署指南](#部署指南)
- [常见问题](#常见问题)
- [IDE 支持](#ide-支持)
- [License](#license)

---

## 技术栈

### 核心框架

| 技术 | 版本 | 说明 |
| --- | --- | --- |
| [Vue](https://vuejs.org/) | 3.5+ | 渐进式 JavaScript 框架，Composition API |
| [TypeScript](https://www.typescriptlang.org/) | 5.9+ | JavaScript 超集，类型安全 |
| [Vite](https://vitejs.dev/) | 7.x | 下一代前端构建工具，极速热更新 |

### UI 组件库

| 技术 | 版本 | 说明 |
| --- | --- | --- |
| [Vant](https://vant-ui.github.io/vant/) | 4.x | 有赞出品的移动端 UI 组件库 |

### 状态管理 & 路由

| 技术 | 版本 | 说明 |
| --- | --- | --- |
| [Pinia](https://pinia.vuejs.org/) | 3.x | Vue 官方推荐状态管理 |
| [pinia-plugin-persistedstate](https://prazdevs.github.io/pinia-plugin-persistedstate/) | 4.x | Pinia 持久化插件 |
| [Vue Router](https://router.vuejs.org/) | 4.x | Vue 官方路由管理 |

### 工具库

| 技术 | 版本 | 说明 |
| --- | --- | --- |
| [Axios](https://axios-http.com/) | 1.x | HTTP 请求库 |
| [Vue I18n](https://vue-i18n.intlify.dev/) | 9.x | 国际化解决方案 |

### 开发工具

| 技术 | 说明 |
| --- | --- |
| [ESLint](https://eslint.org/) | 代码质量检查 |
| [Prettier](https://prettier.io/) | 代码格式化 |
| [Husky](https://typicode.github.io/husky/) | Git 钩子管理 |
| [lint-staged](https://github.com/okonet/lint-staged) | 暂存区文件检查 |

---

## 功能特性

### 核心功能

- [x] **Vue 3 Composition API** - 使用 `<script setup>` 语法糖
- [x] **TypeScript 支持** - 完整的类型定义和类型检查
- [x] **Vant 4 按需引入** - 自动按需导入组件，减少打包体积
- [x] **Pinia 状态管理** - 支持持久化存储到 localStorage
- [x] **Vue Router** - 支持路由守卫、keep-alive 页面缓存
- [x] **Axios 封装** - 请求/响应拦截、错误处理、自动 Loading

### 国际化

- [x] **Vue I18n** - 完整的国际化方案
- [x] **语言切换** - 支持中文 / 英文动态切换
- [x] **持久化存储** - 语言偏好自动保存

### 移动端适配

- [x] **postcss-px-to-viewport** - 自动 px 转 vw
- [x] **750px 设计稿** - 按照设计稿 1:1 还原
- [x] **全屏适配** - 支持各种移动设备屏幕

### 开发体验

- [x] **ESLint + Prettier** - 统一代码风格
- [x] **Husky + lint-staged** - Git 提交前自动检查
- [x] **环境变量配置** - 开发/生产环境分离
- [x] **全局 Loading** - 函数式调用的遮罩层组件

---

## 项目结构

```
template_h5_vue/
├── public/                      # 静态资源（不参与构建）
│   └── vite.svg
│
├── src/
│   ├── assets/                  # 静态资源
│   │   └── vue.svg
│   │
│   ├── components/              # 公共组件
│   │   └── common/              # 通用组件
│   │       ├── loading/         # Loading 组件模块
│   │       │   ├── Loading.vue  # Loading 组件
│   │       │   ├── loading.ts   # 函数式调用 API
│   │       │   └── index.ts     # 模块导出
│   │       └── index.ts         # common 统一导出
│   │
│   ├── composables/             # 组合式函数 (Hooks)
│   │   ├── useLoading.ts        # Loading 状态管理
│   │   └── index.ts             # 统一导出
│   │
│   ├── locales/                 # 国际化语言包
│   │   ├── zh-CN.ts             # 中文
│   │   ├── en-US.ts             # 英文
│   │   └── index.ts             # i18n 配置
│   │
│   ├── pages/                   # 页面组件
│   │   ├── home/                # 首页
│   │   │   └── index.vue
│   │   ├── demo/                # 示例页面
│   │   │   └── index.vue
│   │   ├── api-test/            # 接口测试页
│   │   │   └── index.vue
│   │   └── error/               # 错误页面
│   │       └── 404.vue
│   │
│   ├── router/                  # 路由配置
│   │   └── index.ts             # 路由定义 & 守卫
│   │
│   ├── services/                # 服务层
│   │   ├── api/                 # API 接口定义
│   │   │   ├── user.ts          # 用户相关接口
│   │   │   ├── common.ts        # 公共接口
│   │   │   └── index.ts         # 统一导出
│   │   └── request.ts           # Axios 请求封装
│   │
│   ├── stores/                  # Pinia 状态管理
│   │   ├── modules/             # 状态模块
│   │   │   ├── user.ts          # 用户状态
│   │   │   └── app.ts           # 应用状态
│   │   └── index.ts             # 统一导出
│   │
│   ├── styles/                  # 全局样式
│   │   └── index.css            # 全局 CSS
│   │
│   ├── types/                   # TypeScript 类型定义
│   │   └── env.d.ts             # 环境变量类型
│   │
│   ├── utils/                   # 工具函数
│   │   └── index.ts             # 工具函数集合
│   │
│   ├── App.vue                  # 根组件
│   └── main.ts                  # 应用入口
│
├── .env                         # 通用环境变量
├── .env.development             # 开发环境变量
├── .env.production              # 生产环境变量
├── .eslintrc.cjs                # ESLint 配置
├── .prettierrc                  # Prettier 配置
├── index.html                   # HTML 模板
├── package.json                 # 项目配置
├── postcss.config.cjs           # PostCSS 配置
├── tsconfig.json                # TypeScript 配置
└── vite.config.ts               # Vite 配置
```

---

## 快速开始

### 环境要求

| 工具 | 版本要求 | 说明                                 |
| --- | --- |------------------------------------|
| Node.js | >= 20.19.0 | Vite 7.x 要求，推荐使用 LTS 版本（当前20.15.0） |
| npm | >= 9.0.0 | 包管理器（随 Node.js 安装）（当前10.7.0）       |

> **提示**：检查 Node.js 版本：`node -v`
>
> 推荐使用 [nvm](https://github.com/nvm-sh/nvm) (macOS/Linux) 或 [fnm](https://github.com/Schniz/fnm) (Windows) 管理 Node.js 版本。

### 安装依赖

```bash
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

# 构建开发版本
npm run build:dev

# 预览构建结果
npm run preview

# 代码检查并自动修复
npm run lint

# 格式化代码
npm run format
```

启动后访问 http://localhost:5173

---

## 架构设计

### 整体架构

```
┌─────────────────────────────────────────────────────────────────┐
│                         Vue 3 Application                       │
├─────────────────────────────────────────────────────────────────┤
│  ┌───────────┐  ┌───────────┐  ┌───────────┐  ┌───────────┐    │
│  │   Pages   │  │Components │  │Composables│  │   Utils   │    │
│  │  (页面)   │  │  (组件)   │  │  (Hooks)  │  │ (工具函数) │    │
│  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘  └─────┬─────┘    │
│        │              │              │              │           │
│        └──────────────┴──────────────┴──────────────┘           │
│                              │                                   │
│  ┌───────────────────────────┴───────────────────────────┐      │
│  │                      Services Layer                    │      │
│  │  ┌─────────────┐              ┌─────────────────────┐ │      │
│  │  │   request   │◄────────────►│     API Modules     │ │      │
│  │  │ (Axios封装) │              │   (user, common)    │ │      │
│  │  └─────────────┘              └─────────────────────┘ │      │
│  └───────────────────────────────────────────────────────┘      │
│                              │                                   │
│  ┌───────────────────────────┴───────────────────────────┐      │
│  │                      State Layer                       │      │
│  │  ┌─────────────┐              ┌─────────────────────┐ │      │
│  │  │   Pinia     │              │    Store Modules    │ │      │
│  │  │ (状态管理)  │              │   (user, app)       │ │      │
│  │  └─────────────┘              └─────────────────────┘ │      │
│  └───────────────────────────────────────────────────────┘      │
│                              │                                   │
│  ┌───────────────────────────┴───────────────────────────┐      │
│  │                    Infrastructure                      │      │
│  │  ┌─────────┐  ┌─────────┐  ┌─────────┐  ┌─────────┐  │      │
│  │  │ Router  │  │  I18n   │  │  Vant   │  │ Storage │  │      │
│  │  │ (路由)  │  │ (国际化) │  │  (UI)   │  │ (存储)  │  │      │
│  │  └─────────┘  └─────────┘  └─────────┘  └─────────┘  │      │
│  └───────────────────────────────────────────────────────┘      │
└─────────────────────────────────────────────────────────────────┘
```

### 目录职责

| 目录 | 职责 | 示例 |
| --- | --- | --- |
| `pages/` | 页面级组件，与路由一一对应 | `home/index.vue`, `demo/index.vue` |
| `components/` | 可复用的 UI 组件 | `Loading.vue` |
| `composables/` | 可复用的逻辑 (Hooks) | `useLoading.ts` |
| `services/` | HTTP 请求相关 | `request.ts`, `api/*.ts` |
| `stores/` | 全局状态管理 | `user.ts`, `app.ts` |
| `locales/` | 国际化语言包 | `zh-CN.ts`, `en-US.ts` |
| `router/` | 路由配置 | 路由表、守卫 |
| `utils/` | 纯工具函数 | 格式化、校验等 |
| `types/` | TypeScript 类型定义 | `env.d.ts` |
| `styles/` | 全局样式 | CSS/SCSS 文件 |

---

## 环境变量

### 配置文件

| 文件 | 说明 | 加载时机 |
| --- | --- | --- |
| `.env` | 所有环境通用变量 | 始终加载 |
| `.env.development` | 开发环境变量 | `npm run dev` |
| `.env.production` | 生产环境变量 | `npm run build` |

### 可用变量

```bash
# API 基础地址
VITE_API_BASE_URL=/api

# 调试模式
VITE_DEBUG=true

# 应用标题
VITE_APP_TITLE=Vue3 H5 Template
```

### 使用方式

```typescript
// 在代码中使用
const apiUrl = import.meta.env.VITE_API_BASE_URL
const isDebug = import.meta.env.VITE_DEBUG === 'true'
const appTitle = import.meta.env.VITE_APP_TITLE
```

### 类型声明

在 `src/types/env.d.ts` 中定义环境变量类型：

```typescript
interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string
  readonly VITE_DEBUG: string
  readonly VITE_APP_TITLE: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
```

---

## 使用指南

### HTTP 请求封装

#### 基础配置

请求封装位于 `src/services/request.ts`，基于 Axios 实现：

```typescript
// 响应数据结构
interface ApiResponse<T = unknown> {
  code: number     // 业务状态码，0 或 200 表示成功
  data: T          // 响应数据
  message: string  // 提示信息
}

// 请求配置扩展
interface RequestConfig extends AxiosRequestConfig {
  showLoading?: boolean  // 是否显示 Loading
  showError?: boolean    // 是否显示错误提示
}
```

#### 使用示例

```typescript
import { request } from '@/services/request'

// GET 请求
const userInfo = await request.get<UserInfo>('/user/info')

// POST 请求
const result = await request.post('/user/login', {
  username: 'admin',
  password: '123456'
})

// 带 Loading 的请求
const data = await request.get('/api/data', {}, {
  showLoading: true
})

// 不显示错误提示的请求
const res = await request.post('/api/submit', formData, {
  showError: false
})
```

#### 拦截器说明

**请求拦截器**：
- 自动携带 Token（从 userStore 获取）
- 设置 Authorization 请求头

**响应拦截器**：
- 统一处理业务状态码
- 401 自动清除登录状态
- 403 提示无权限
- HTTP 错误码映射为中文提示

#### 定义 API 接口

```typescript
// src/services/api/user.ts
import { request } from '../request'

export interface LoginParams {
  username: string
  password: string
}

export interface UserInfo {
  id: number
  username: string
  avatar: string
}

// 登录
export const login = (params: LoginParams) => {
  return request.post<{ token: string }>('/user/login', params)
}

// 获取用户信息
export const getUserInfo = () => {
  return request.get<UserInfo>('/user/info')
}
```

---

### 状态管理

使用 Pinia 进行状态管理，支持持久化存储。

#### 用户状态 (userStore)

```typescript
// src/stores/modules/user.ts
import { useUserStore } from '@/stores'

const userStore = useUserStore()

// 获取状态
console.log(userStore.token)
console.log(userStore.userInfo)
console.log(userStore.isLoggedIn)  // computed
console.log(userStore.username)    // computed

// 修改状态
userStore.setToken('new-token')
userStore.setUserInfo({ id: 1, username: 'admin', avatar: '' })

// 退出登录
userStore.logout()
```

**持久化配置**：
- 存储 key：`user-store`
- 持久化字段：`token`, `userInfo`
- 存储位置：`localStorage`

#### 应用状态 (appStore)

```typescript
// src/stores/modules/app.ts
import { useAppStore } from '@/stores'

const appStore = useAppStore()

// 语言切换
appStore.setLanguage('en-US')  // 'zh-CN' | 'en-US'

// 主题切换
appStore.setTheme('dark')      // 'light' | 'dark'
appStore.toggleTheme()         // 切换主题

// 获取状态
console.log(appStore.language)
console.log(appStore.theme)
console.log(appStore.isDark)   // computed

// Loading 状态
appStore.setLoading(true)
```

**持久化配置**：
- 存储 key：`app-store`
- 持久化字段：`language`, `theme`
- 存储位置：`localStorage`

---

### 全局 Loading

提供函数式调用的全局 Loading 遮罩层。

#### API 说明

```typescript
import {
  showLoading,
  hideLoading,
  withGlobalLoading
} from '@/components/common'
```

| 方法 | 说明 | 参数 |
| --- | --- | --- |
| `showLoading(opts?)` | 显示 Loading | LoadingOptions |
| `hideLoading()` | 隐藏 Loading | - |
| `withGlobalLoading(fn, opts?)` | 包装异步函数 | 异步函数, LoadingOptions |

#### LoadingOptions

```typescript
interface LoadingOptions {
  text?: string           // 提示文字，默认 "加载中..."
  type?: 'circular' | 'spinner'  // 图标类型
  color?: string          // 图标颜色
  size?: string | number  // 图标大小
  background?: boolean    // 是否显示背景遮罩
}
```

#### 使用示例

```typescript
// 手动控制
showLoading({ text: '加载中...' })
await fetchData()
hideLoading()

// 自动控制（推荐）
await withGlobalLoading(async () => {
  await submitForm(data)
}, { text: '提交中...' })

// 自定义样式
showLoading({
  text: '请稍候',
  type: 'spinner',
  color: '#fff',
  size: 40
})
```

---

### 国际化配置

基于 Vue I18n 实现多语言支持。

#### 语言包结构

```typescript
// src/locales/zh-CN.ts
export default {
  common: {
    loading: '加载中...',
    confirm: '确定',
    cancel: '取消'
  },
  home: {
    title: '首页',
    welcome: '欢迎使用'
  }
}

// src/locales/en-US.ts
export default {
  common: {
    loading: 'Loading...',
    confirm: 'Confirm',
    cancel: 'Cancel'
  },
  home: {
    title: 'Home',
    welcome: 'Welcome'
  }
}
```

#### 在组件中使用

```vue
<script setup lang="ts">
import { useI18n } from 'vue-i18n'

const { t, locale } = useI18n()

// 切换语言
const toggleLang = () => {
  locale.value = locale.value === 'zh-CN' ? 'en-US' : 'zh-CN'
}
</script>

<template>
  <div>
    <!-- 在模板中使用 -->
    <p>{{ t('home.welcome') }}</p>
    <p>{{ t('common.loading') }}</p>

    <button @click="toggleLang">切换语言</button>
  </div>
</template>
```

#### 在 JS/TS 中使用

```typescript
import { useI18n } from 'vue-i18n'

const { t } = useI18n()

const message = t('common.confirm')
```

#### 配合状态管理

```typescript
import { useAppStore } from '@/stores'
import { useI18n } from 'vue-i18n'

const appStore = useAppStore()
const { locale } = useI18n()

// 切换语言并持久化
const changeLanguage = (lang: 'zh-CN' | 'en-US') => {
  locale.value = lang
  appStore.setLanguage(lang)
}
```

---

### 路由管理

#### 路由配置

```typescript
// src/router/index.ts
const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/home/index.vue'),
    meta: {
      title: '首页',       // 页面标题
      keepAlive: true     // 是否缓存
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/error/404.vue'),
    meta: {
      title: '页面不存在'
    }
  }
]
```

#### 路由守卫

```typescript
// 前置守卫 - 设置页面标题
router.beforeEach((to, from, next) => {
  const title = to.meta.title as string
  if (title) {
    document.title = title
  }
  next()
})

// 后置守卫 - 页面统计等
router.afterEach(() => {
  // ...
})
```

#### 添加登录验证

```typescript
router.beforeEach((to, from, next) => {
  const userStore = useUserStore()

  // 需要登录的页面
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
    return
  }

  next()
})
```

#### 在页面中使用

```typescript
import { useRouter, useRoute } from 'vue-router'

const router = useRouter()
const route = useRoute()

// 跳转
router.push('/demo')
router.push({ name: 'Demo', query: { id: 1 } })
router.replace('/home')
router.back()

// 获取参数
const id = route.params.id
const keyword = route.query.keyword
```

---

### 组合式函数

#### useLoading

统一管理 Loading 状态的 Hook：

```typescript
import { useLoading } from '@/composables'

const { loading, withLoading } = useLoading()

// loading 是响应式的 Ref<boolean>
console.log(loading.value) // false

// 自动管理 loading 状态
await withLoading(async () => {
  await fetchData()
})

// 等同于：
// loading.value = true
// await fetchData()
// loading.value = false
```

在模板中绑定：

```vue
<template>
  <van-button :loading="loading" @click="handleSubmit">
    提交
  </van-button>
</template>
```

---

## 移动端适配

### 方案说明

使用 `postcss-px-to-viewport-8-plugin` 自动将 `px` 转换为 `vw` 单位。

| 配置项 | 值 | 说明 |
| --- | --- | --- |
| viewportWidth | 750 | 设计稿宽度 |
| unitPrecision | 5 | 转换精度（小数位数） |
| viewportUnit | vw | 转换后的单位 |
| minPixelValue | 1 | 最小转换像素值 |

### 使用方式

直接按照 **750px 设计稿** 书写样式即可：

```css
/* 输入 - 按设计稿标注写 */
.box {
  width: 200px;      /* 设计稿上的尺寸 */
  height: 300px;
  font-size: 28px;
  padding: 20px;
}

/* 输出 - 自动转换 */
.box {
  width: 26.66667vw;
  height: 40vw;
  font-size: 3.73333vw;
  padding: 2.66667vw;
}
```

### 注意事项

1. **Vant 组件**：已自动处理，无需额外配置
2. **行内样式**：不会被转换，需手动处理
3. **第三方库样式**：可在配置中排除特定文件

### 禁用转换

如果某些样式不想被转换，可以使用 `PX` 大写：

```css
.border {
  border: 1PX solid #eee; /* 1PX 不会被转换 */
}
```

---

## 代码规范

### 工具链

| 工具 | 作用 | 配置文件 |
| --- | --- | --- |
| ESLint | 代码质量检查，发现潜在问题 | `eslint.config.js` |
| Prettier | 代码格式化，统一代码风格 | `.prettierrc` |
| Husky | Git 钩子管理 | `.husky/` |
| lint-staged | 只检查暂存区文件 | `package.json` |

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

### 提交失败处理

```bash
$ git commit -m "更新首页"

✖ eslint --fix:
  src/pages/home/index.vue
    12:5  error  'unusedVar' is defined but never used  @typescript-eslint/no-unused-vars

husky - pre-commit hook exited with code 1 (error)
```

**解决方案**：
1. 根据错误提示修复代码问题
2. 重新 `git add` 修改的文件
3. 再次执行 `git commit`

### 手动执行检查

```bash
# 检查所有文件
npm run lint

# 格式化所有文件
npm run format
```

---

## 部署指南

### 构建生产版本

```bash
# 构建
npm run build

# 构建产物位于 dist/ 目录
```

### Nginx 配置

```nginx
server {
    listen 80;
    server_name your-domain.com;
    root /path/to/dist;
    index index.html;

    # 启用 gzip 压缩
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;

    # 静态资源缓存
    location /assets {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }

    # SPA 路由支持
    location / {
        try_files $uri $uri/ /index.html;
    }

    # API 代理（如需要）
    location /api {
        proxy_pass http://backend-server;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }
}
```

### Docker 部署

**Dockerfile**:

```dockerfile
# 构建阶段
FROM node:20-alpine as builder
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

# 生产阶段
FROM nginx:alpine
COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

**构建和运行**:

```bash
# 构建镜像
docker build -t vue-h5-app .

# 运行容器
docker run -d -p 80:80 vue-h5-app
```

### Vercel / Netlify 部署

1. 连接 Git 仓库
2. 设置构建命令：`npm run build`
3. 设置输出目录：`dist`
4. 配置环境变量（如需要）

---

## 常见问题

### Q1: 安装依赖时出现 Node.js 版本警告？

**A**: Vite 7.x 需要 Node.js 20.19.0+。请升级 Node.js 版本：

```bash
# 使用 nvm
nvm install 20
nvm use 20

# 使用 fnm
fnm install 20
fnm use 20
```

### Q2: Vant 组件没有类型提示？

**A**: 确保安装了 `@vant/auto-import-resolver` 并正确配置了 `unplugin-vue-components`。组件会自动导入，但类型需要在 `tsconfig.json` 中配置：

```json
{
  "compilerOptions": {
    "types": ["vant/global"]
  }
}
```

### Q3: 如何添加新的语言支持？

**A**:

1. 在 `src/locales/` 下创建新的语言文件（如 `ja-JP.ts`）
2. 在 `src/locales/index.ts` 中注册新语言：

```typescript
import jaJP from './ja-JP'

const i18n = createI18n({
  messages: {
    'zh-CN': zhCN,
    'en-US': enUS,
    'ja-JP': jaJP  // 添加新语言
  }
})
```

3. 更新 `Language` 类型定义

### Q4: 如何禁用某个页面的 keep-alive 缓存？

**A**: 在路由配置中设置 `meta.keepAlive: false`：

```typescript
{
  path: '/detail',
  component: () => import('@/pages/detail/index.vue'),
  meta: {
    keepAlive: false  // 不缓存此页面
  }
}
```

### Q5: 请求接口报跨域错误？

**A**: 开发环境配置代理，在 `vite.config.ts` 中添加：

```typescript
export default defineConfig({
  server: {
    proxy: {
      '/api': {
        target: 'http://your-api-server.com',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  }
})
```

### Q6: 如何添加新的 Pinia Store？

**A**:

1. 在 `src/stores/modules/` 下创建新的 store 文件
2. 在 `src/stores/index.ts` 中导出

```typescript
// src/stores/modules/cart.ts
export const useCartStore = defineStore('cart', () => {
  // ...
}, {
  persist: {
    key: 'cart-store',
    pick: ['items']
  }
})

// src/stores/index.ts
export { useCartStore } from './modules/cart'
```

---

## IDE 支持

### 推荐 VS Code 插件

| 插件 | 说明 |
| --- | --- |
| [Vue - Official](https://marketplace.visualstudio.com/items?itemName=Vue.volar) | Vue 3 官方插件 |
| [TypeScript Vue Plugin](https://marketplace.visualstudio.com/items?itemName=Vue.vscode-typescript-vue-plugin) | Vue TypeScript 支持 |
| [ESLint](https://marketplace.visualstudio.com/items?itemName=dbaeumer.vscode-eslint) | ESLint 集成 |
| [Prettier](https://marketplace.visualstudio.com/items?itemName=esbenp.prettier-vscode) | 代码格式化 |
| [Path Intellisense](https://marketplace.visualstudio.com/items?itemName=christian-kohler.path-intellisense) | 路径自动补全 |

### 推荐配置

`.vscode/settings.json`:

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "[vue]": {
    "editor.defaultFormatter": "esbenp.prettier-vscode"
  }
}
```

---

## License

[MIT](LICENSE)

---

<div align="center">

**如果这个模板对你有帮助，欢迎 Star 支持！**

</div>
