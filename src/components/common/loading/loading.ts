/* eslint-disable vue/one-component-per-file */
/**
 * 全局 Loading 遮罩层 - 函数式调用
 * 禁用 vue/one-component-per-file 规则，因为这是工具函数文件，不是 Vue 组件
 */
import { createApp, ref, type App } from 'vue'
import LoadingComponent from './Loading.vue'

export interface LoadingOptions {
  text?: string
  type?: 'circular' | 'spinner'
  color?: string
  size?: string | number
  background?: boolean
}

// 单例实例
let loadingInstance: App | null = null
let mountNode: HTMLElement | null = null
const visible = ref(false)
const options = ref<LoadingOptions>({})

/**
 * 显示 Loading 遮罩层
 * @param opts - 配置选项
 *
 * @example
 * // 默认显示
 * showLoading()
 *
 * // 自定义文字
 * showLoading({ text: '提交中...' })
 *
 * // 自定义样式
 * showLoading({ text: '加载中', type: 'spinner', color: '#fff' })
 */
export function showLoading(opts: LoadingOptions = {}) {
  options.value = opts
  visible.value = true

  // 如果实例不存在，创建新实例
  if (!loadingInstance) {
    mountNode = document.createElement('div')
    mountNode.id = 'global-loading'
    document.body.appendChild(mountNode)

    loadingInstance = createApp(LoadingComponent, {
      visible: visible.value,
      text: opts.text ?? '加载中...',
      type: opts.type ?? 'circular',
      color: opts.color ?? '#1989fa',
      size: opts.size ?? '32',
      background: opts.background ?? true
    })

    loadingInstance.mount(mountNode)
  }

  // 更新 props
  updateLoading(opts)
}

/**
 * 隐藏 Loading 遮罩层
 *
 * @example
 * hideLoading()
 */
export function hideLoading() {
  visible.value = false

  // 延迟销毁，等待动画完成
  setTimeout(() => {
    if (loadingInstance && mountNode) {
      loadingInstance.unmount()
      document.body.removeChild(mountNode)
      loadingInstance = null
      mountNode = null
    }
  }, 300)
}

/**
 * 更新 Loading 配置
 */
function updateLoading(opts: LoadingOptions) {
  if (loadingInstance && mountNode) {
    // 卸载旧实例，创建新实例（因为 props 不能直接更新）
    loadingInstance.unmount()

    loadingInstance = createApp(LoadingComponent, {
      visible: true,
      text: opts.text ?? '加载中...',
      type: opts.type ?? 'circular',
      color: opts.color ?? '#1989fa',
      size: opts.size ?? '32',
      background: opts.background ?? true
    })

    loadingInstance.mount(mountNode)
  }
}

/**
 * 包装异步函数，自动显示/隐藏 Loading
 * @param fn - 异步函数
 * @param opts - Loading 配置
 *
 * @example
 * await withGlobalLoading(async () => {
 *   await api.submitForm(data)
 * }, { text: '提交中...' })
 */
export async function withGlobalLoading<T>(
  fn: () => Promise<T>,
  opts: LoadingOptions = {}
): Promise<T> {
  try {
    showLoading(opts)
    return await fn()
  } finally {
    hideLoading()
  }
}
