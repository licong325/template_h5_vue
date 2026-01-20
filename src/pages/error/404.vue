<template>
  <div class="not-found-page">
    <van-empty image="error" :description="description">
      <van-button round type="primary" @click="goHome">
        {{ t('common.back') }}{{ t('home.title') }}
      </van-button>
    </van-empty>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'

const router = useRouter()
const { t, locale } = useI18n()

const description = computed(() => {
  return locale.value === 'zh-CN' ? '页面不存在' : 'Page Not Found'
})

const goHome = () => {
  router.push('/')
}
</script>

<style scoped>
.not-found-page {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 100vh;
  background-color: #f7f8fa;
}
</style>
