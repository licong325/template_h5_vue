<template>
  <div class="home-page">
    <van-nav-bar :title="t('home.title')" />

    <div class="home-content">
      <div class="welcome-section">
        <van-image
          round
          width="80"
          height="80"
          src="https://fastly.jsdelivr.net/npm/@vant/assets/cat.jpeg"
        />
        <h2>{{ t('home.welcome') }}</h2>
        <p class="version">Vue {{ version }} + Vite + TypeScript</p>
      </div>

      <van-cell-group inset class="feature-list">
        <van-cell title="Vue 3" label="Composition API" icon="star-o" />
        <van-cell title="Vite" label="Next Generation Frontend Tooling" icon="fire-o" />
        <van-cell title="TypeScript" label="Type Safe" icon="shield-o" />
        <van-cell title="Vant 4" label="Mobile UI Components" icon="gem-o" />
        <van-cell title="Pinia" label="State Management" icon="chart-trending-o" />
        <van-cell title="Vue Router" label="Routing" icon="guide-o" />
        <van-cell title="Vue I18n" label="Internationalization" icon="flag-o" />
      </van-cell-group>

      <div class="action-buttons">
        <van-button type="primary" block @click="goDemo">
          {{ t('demo.title') }}
        </van-button>
        <van-button type="success" block @click="goApiTest">接口测试</van-button>
        <van-button plain block @click="toggleLanguage">
          {{ currentLanguage === 'zh-CN' ? 'English' : '中文' }}
        </van-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed, version } from 'vue'
import { useRouter } from 'vue-router'
import { useI18n } from 'vue-i18n'
import { useAppStore } from '@/stores'

const router = useRouter()
const { t, locale } = useI18n()
const appStore = useAppStore()

const currentLanguage = computed(() => appStore.currentLanguage)

const goDemo = () => {
  router.push('/demo')
}

const goApiTest = () => {
  router.push('/api-test')
}

const toggleLanguage = () => {
  const newLang = currentLanguage.value === 'zh-CN' ? 'en-US' : 'zh-CN'
  locale.value = newLang
  appStore.setLanguage(newLang)
}
</script>

<style scoped>
.home-page {
  min-height: 100vh;
  background-color: #f7f8fa;
}

.home-content {
  padding: 20px 16px;
}

.welcome-section {
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 30px 0;
}

.welcome-section h2 {
  margin: 16px 0 8px;
  font-size: 20px;
  color: #323233;
}

.welcome-section .version {
  font-size: 14px;
  color: #969799;
}

.feature-list {
  margin: 20px 0;
}

.action-buttons {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-top: 20px;
}
</style>
