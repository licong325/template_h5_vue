<template>
  <div class="api-test-page">
    <van-nav-bar title="接口测试" left-arrow @click-left="router.back()" />

    <div class="test-content">
      <!-- 请求配置 -->
      <van-cell-group inset title="请求配置">
        <van-field v-model="requestConfig.url" label="URL" placeholder="请输入接口地址" clearable />
        <van-cell title="请求方法">
          <template #value>
            <van-radio-group v-model="requestConfig.method" direction="horizontal">
              <van-radio name="GET">GET</van-radio>
              <van-radio name="POST">POST</van-radio>
              <van-radio name="PUT">PUT</van-radio>
              <van-radio name="DELETE">DELETE</van-radio>
            </van-radio-group>
          </template>
        </van-cell>
      </van-cell-group>

      <!-- 请求参数 -->
      <van-cell-group inset title="请求参数 (JSON)">
        <van-field
          v-model="requestConfig.params"
          type="textarea"
          rows="4"
          placeholder='{"key": "value"}'
        />
      </van-cell-group>

      <!-- 请求头 -->
      <van-cell-group inset title="自定义请求头 (JSON)">
        <van-field
          v-model="requestConfig.headers"
          type="textarea"
          rows="2"
          placeholder='{"Authorization": "Bearer xxx"}'
        />
      </van-cell-group>

      <!-- 操作按钮 -->
      <div class="action-buttons">
        <van-button type="primary" block :loading="loading" @click="sendRequest">
          发送请求
        </van-button>
        <van-button plain block @click="clearResult">清空结果</van-button>
      </div>

      <!-- 快捷测试 -->
      <van-cell-group inset title="快捷测试">
        <van-cell
          title="测试 GET 请求"
          is-link
          label="JSONPlaceholder - 获取用户列表"
          @click="quickTest('get')"
        />
        <van-cell
          title="测试 POST 请求"
          is-link
          label="JSONPlaceholder - 创建文章"
          @click="quickTest('post')"
        />
        <van-cell title="测试本地 API" is-link label="测试 /api 代理" @click="quickTest('local')" />
      </van-cell-group>

      <!-- 全局 Loading 测试 -->
      <van-cell-group inset title="全局 Loading 测试">
        <van-cell
          title="显示全局 Loading"
          is-link
          label="模拟 2 秒加载"
          @click="testGlobalLoading"
        />
        <van-cell
          title="自定义 Loading"
          is-link
          label="自定义文字和样式"
          @click="testCustomLoading"
        />
      </van-cell-group>

      <!-- 响应结果 -->
      <van-cell-group inset title="响应结果">
        <div v-if="responseInfo.status" class="response-info">
          <van-tag :type="responseInfo.success ? 'success' : 'danger'">
            {{ responseInfo.status }} {{ responseInfo.statusText }}
          </van-tag>
          <span class="response-time">耗时: {{ responseInfo.time }}ms</span>
        </div>
        <div class="response-body">
          <pre>{{ responseResult || '暂无数据' }}</pre>
        </div>
      </van-cell-group>

      <!-- 环境信息 -->
      <van-cell-group inset title="当前环境信息">
        <van-cell title="MODE" :value="mode" />
        <van-cell title="API_BASE_URL" :value="apiBaseUrl" />
        <van-cell title="DEBUG" :value="debug" />
      </van-cell-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { showToast } from 'vant'
import axios from 'axios'
import { useLoading } from '@/composables'
import { showLoading, hideLoading, withGlobalLoading } from '@/components/common'

const router = useRouter()

// 使用 useLoading 组合式函数管理加载状态
const { loading, withLoading } = useLoading()

// 环境信息
const mode = import.meta.env.MODE
const apiBaseUrl = import.meta.env.VITE_API_BASE_URL
const debug = import.meta.env.VITE_DEBUG

// 请求配置
const requestConfig = reactive({
  url: '',
  method: 'GET',
  params: '',
  headers: ''
})

// 响应信息
const responseResult = ref('')
const responseInfo = reactive({
  status: 0,
  statusText: '',
  success: false,
  time: 0
})

// 发送请求
const sendRequest = async () => {
  if (!requestConfig.url) {
    showToast('请输入接口地址')
    return
  }

  // 解析参数（在 withLoading 之前验证，避免验证失败时显示 loading）
  let params = {}
  let headers = {}

  if (requestConfig.params) {
    try {
      params = JSON.parse(requestConfig.params)
    } catch {
      showToast('请求参数 JSON 格式错误')
      return
    }
  }

  if (requestConfig.headers) {
    try {
      headers = JSON.parse(requestConfig.headers)
    } catch {
      showToast('请求头 JSON 格式错误')
      return
    }
  }

  const startTime = Date.now()

  // 使用 withLoading 自动管理 loading 状态
  await withLoading(async () => {
    try {
      // 发送请求
      const response = await axios({
        method: requestConfig.method,
        url: requestConfig.url,
        data: ['POST', 'PUT'].includes(requestConfig.method) ? params : undefined,
        params: ['GET', 'DELETE'].includes(requestConfig.method) ? params : undefined,
        headers
      })

      // 设置响应信息
      responseInfo.status = response.status
      responseInfo.statusText = response.statusText
      responseInfo.success = response.status >= 200 && response.status < 300
      responseInfo.time = Date.now() - startTime

      // 格式化响应结果
      responseResult.value = JSON.stringify(response.data, null, 2)
    } catch (error) {
      responseInfo.time = Date.now() - startTime

      if (axios.isAxiosError(error)) {
        responseInfo.status = error.response?.status || 0
        responseInfo.statusText = error.response?.statusText || error.message
        responseInfo.success = false
        responseResult.value = JSON.stringify(
          error.response?.data || { error: error.message },
          null,
          2
        )
      } else {
        responseInfo.status = 0
        responseInfo.statusText = 'Error'
        responseInfo.success = false
        responseResult.value = String(error)
      }
    }
  })
}

// 快捷测试
const quickTest = (type: 'get' | 'post' | 'local') => {
  switch (type) {
    case 'get':
      requestConfig.url = 'https://jsonplaceholder.typicode.com/users'
      requestConfig.method = 'GET'
      requestConfig.params = ''
      break
    case 'post':
      requestConfig.url = 'https://jsonplaceholder.typicode.com/posts'
      requestConfig.method = 'POST'
      requestConfig.params = JSON.stringify(
        {
          title: '测试标题',
          body: '测试内容',
          userId: 1
        },
        null,
        2
      )
      break
    case 'local':
      requestConfig.url = '/api/test'
      requestConfig.method = 'GET'
      requestConfig.params = ''
      break
  }
  sendRequest()
}

// 清空结果
const clearResult = () => {
  responseResult.value = ''
  responseInfo.status = 0
  responseInfo.statusText = ''
  responseInfo.success = false
  responseInfo.time = 0
}

// 测试全局 Loading
const testGlobalLoading = async () => {
  await withGlobalLoading(async () => {
    // 模拟 2 秒加载
    await new Promise((resolve) => setTimeout(resolve, 2000))
  })
  showToast('加载完成')
}

// 测试自定义 Loading
const testCustomLoading = async () => {
  showLoading({ text: '提交中...', type: 'spinner' })
  await new Promise((resolve) => setTimeout(resolve, 2000))
  hideLoading()
  showToast('提交完成')
}
</script>

<style scoped>
.api-test-page {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.test-content {
  padding: 12px 0;
}

.van-cell-group {
  margin-bottom: 12px;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 16px;
  margin-bottom: 12px;
}

.response-info {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  border-bottom: 1px solid #ebedf0;
}

.response-time {
  font-size: 12px;
  color: #969799;
}

.response-body {
  padding: 12px 16px;
  max-height: 300px;
  overflow: auto;
}

.response-body pre {
  margin: 0;
  font-size: 12px;
  line-height: 1.6;
  white-space: pre-wrap;
  word-break: break-all;
  color: #323233;
}
</style>
