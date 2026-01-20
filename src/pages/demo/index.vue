<template>
  <div class="demo-page">
    <van-nav-bar :title="t('demo.title')" left-arrow @click-left="router.back()" />

    <div class="demo-content">
      <!-- 按钮示例 -->
      <van-cell-group inset :title="t('demo.buttonDemo')">
        <div class="button-group">
          <van-button type="primary">主要按钮</van-button>
          <van-button type="success">成功按钮</van-button>
          <van-button type="warning">警告按钮</van-button>
          <van-button type="danger">危险按钮</van-button>
        </div>
      </van-cell-group>

      <!-- 表单示例 -->
      <van-cell-group inset :title="t('demo.formDemo')">
        <van-form @submit="onSubmit">
          <van-field
            v-model="formData.username"
            name="username"
            :label="t('user.username')"
            :placeholder="t('validation.usernameRequired')"
            :rules="[{ required: true, message: t('validation.usernameRequired') }]"
          />
          <van-field
            v-model="formData.password"
            type="password"
            name="password"
            :label="t('user.password')"
            :placeholder="t('validation.passwordRequired')"
            :rules="[{ required: true, message: t('validation.passwordRequired') }]"
          />
          <div class="form-actions">
            <van-button round block type="primary" native-type="submit">
              {{ t('common.submit') }}
            </van-button>
          </div>
        </van-form>
      </van-cell-group>

      <!-- 列表示例 -->
      <van-cell-group inset :title="t('demo.listDemo')">
        <van-list
          v-model:loading="listLoading"
          :finished="finished"
          :finished-text="t('common.noData')"
          @load="onLoad"
        >
          <van-cell v-for="item in list" :key="item.id" :title="item.title" :label="item.desc" />
        </van-list>
      </van-cell-group>

      <!-- Toast 示例 -->
      <van-cell-group inset title="Toast 示例">
        <div class="button-group">
          <van-button size="small" @click="showToastDemo('text')">文字提示</van-button>
          <van-button size="small" @click="showToastDemo('success')">成功提示</van-button>
          <van-button size="small" @click="showToastDemo('fail')">失败提示</van-button>
          <van-button size="small" @click="showToastDemo('loading')">加载提示</van-button>
        </div>
      </van-cell-group>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { showToast, showSuccessToast, showFailToast, showLoadingToast } from 'vant'

const router = useRouter()
const { t } = useI18n()

// 表单数据
const formData = reactive({
  username: '',
  password: ''
})

// 列表数据
const list = ref<Array<{ id: number; title: string; desc: string }>>([])
const listLoading = ref(false)
const finished = ref(false)

const onSubmit = (values: typeof formData) => {
  console.log('submit', values)
  showSuccessToast(t('common.success'))
}

const onLoad = () => {
  // 模拟异步加载
  setTimeout(() => {
    for (let i = 0; i < 10; i++) {
      const id = list.value.length + 1
      list.value.push({
        id,
        title: `列表项 ${id}`,
        desc: `这是列表项 ${id} 的描述信息`
      })
    }
    listLoading.value = false
    if (list.value.length >= 30) {
      finished.value = true
    }
  }, 1000)
}

const showToastDemo = (type: 'text' | 'success' | 'fail' | 'loading') => {
  switch (type) {
    case 'text':
      showToast('这是一条文字提示')
      break
    case 'success':
      showSuccessToast('操作成功')
      break
    case 'fail':
      showFailToast('操作失败')
      break
    case 'loading':
      showLoadingToast({
        message: '加载中...',
        forbidClick: true,
        duration: 2000
      })
      break
  }
}
</script>

<style scoped>
.demo-page {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.demo-content {
  padding: 12px 0;
}

.button-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  padding: 12px 16px;
}

.form-actions {
  padding: 16px;
}

.van-cell-group {
  margin-bottom: 12px;
}
</style>
