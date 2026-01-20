import request from '../request'
import type { UserInfo } from '@/stores/modules/user'

// 登录参数
export interface LoginParams {
  username: string
  password: string
}

// 登录响应
export interface LoginResult {
  token: string
  userInfo: UserInfo
}

/**
 * 用户登录
 */
export function login(data: LoginParams) {
  return request.post<LoginResult>('/user/login', data, {
    showLoading: true
  })
}

/**
 * 获取用户信息
 */
export function getUserInfo() {
  return request.get<UserInfo>('/user/info')
}

/**
 * 用户登出
 */
export function logout() {
  return request.post('/user/logout')
}

/**
 * 修改密码
 */
export function changePassword(data: { oldPassword: string; newPassword: string }) {
  return request.post('/user/change-password', data, {
    showLoading: true
  })
}
