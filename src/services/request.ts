import axios, {
  type AxiosInstance,
  type AxiosRequestConfig,
  type AxiosResponse,
  type InternalAxiosRequestConfig
} from 'axios'
import { showToast, showLoadingToast, closeToast } from 'vant'
import { useUserStore } from '@/stores'

// 响应数据接口
export interface ApiResponse<T = unknown> {
  code: number
  data: T
  message: string
}

// 请求配置扩展
interface RequestConfig extends AxiosRequestConfig {
  showLoading?: boolean
  showError?: boolean
}

class Request {
  private instance: AxiosInstance
  private loadingCount = 0

  constructor() {
    this.instance = axios.create({
      baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json'
      }
    })

    this.setupInterceptors()
  }

  private setupInterceptors() {
    // 请求拦截器
    this.instance.interceptors.request.use(
      (config: InternalAxiosRequestConfig) => {
        const userStore = useUserStore()

        // 添加 token
        if (userStore.token) {
          config.headers.Authorization = `Bearer ${userStore.token}`
        }

        return config
      },
      (error) => {
        return Promise.reject(error)
      }
    )

    // 响应拦截器
    this.instance.interceptors.response.use(
      (response: AxiosResponse<ApiResponse>) => {
        const { code, message, data } = response.data

        // 根据业务 code 判断请求是否成功
        if (code === 0 || code === 200) {
          return data as unknown as AxiosResponse
        }

        // 处理业务错误
        this.handleBusinessError(code, message)
        return Promise.reject(new Error(message || '请求失败'))
      },
      (error) => {
        this.handleHttpError(error)
        return Promise.reject(error)
      }
    )
  }

  // 处理业务错误
  private handleBusinessError(code: number, message: string) {
    switch (code) {
      case 401: {
        // token 过期，清除登录状态
        const userStore = useUserStore()
        userStore.logout()
        // 可以跳转到登录页
        // router.push('/login')
        break
      }
      case 403:
        showToast('没有权限访问')
        break
      default:
        showToast(message || '请求失败')
    }
  }

  // 处理 HTTP 错误
  private handleHttpError(error: unknown) {
    if (axios.isAxiosError(error)) {
      const status = error.response?.status
      const messages: Record<number, string> = {
        400: '请求参数错误',
        401: '登录已过期，请重新登录',
        403: '没有权限访问',
        404: '请求资源不存在',
        500: '服务器内部错误',
        502: '网关错误',
        503: '服务不可用',
        504: '网关超时'
      }
      showToast(messages[status || 0] || '网络请求失败')
    } else {
      showToast('网络请求失败')
    }
  }

  // 显示 loading
  private showLoading() {
    if (this.loadingCount === 0) {
      showLoadingToast({
        message: '加载中...',
        forbidClick: true,
        duration: 0
      })
    }
    this.loadingCount++
  }

  // 隐藏 loading
  private hideLoading() {
    this.loadingCount--
    if (this.loadingCount <= 0) {
      this.loadingCount = 0
      closeToast()
    }
  }

  // 通用请求方法
  async request<T>(config: RequestConfig): Promise<T> {
    const { showLoading = false, showError = true, ...axiosConfig } = config

    if (showLoading) {
      this.showLoading()
    }

    try {
      const response = await this.instance.request<T, T>(axiosConfig)
      return response
    } catch (error) {
      if (showError && error instanceof Error) {
        showToast(error.message)
      }
      throw error
    } finally {
      if (showLoading) {
        this.hideLoading()
      }
    }
  }

  // GET 请求
  get<T>(url: string, params?: object, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'GET', url, params })
  }

  // POST 请求
  post<T>(url: string, data?: object, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'POST', url, data })
  }

  // PUT 请求
  put<T>(url: string, data?: object, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'PUT', url, data })
  }

  // DELETE 请求
  delete<T>(url: string, params?: object, config?: RequestConfig): Promise<T> {
    return this.request<T>({ ...config, method: 'DELETE', url, params })
  }
}

export const request = new Request()
export default request
