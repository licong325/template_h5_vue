import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export type Language = 'zh-CN' | 'en-US'
export type Theme = 'light' | 'dark'

export const useAppStore = defineStore(
  'app',
  () => {
    // state
    const language = ref<Language>('zh-CN')
    const theme = ref<Theme>('light')
    const loading = ref(false)

    // getters
    const isDark = computed(() => theme.value === 'dark')
    const currentLanguage = computed(() => language.value)

    // actions
    function setLanguage(lang: Language) {
      language.value = lang
    }

    function setTheme(newTheme: Theme) {
      theme.value = newTheme
      document.documentElement.setAttribute('data-theme', newTheme)
    }

    function toggleTheme() {
      setTheme(theme.value === 'light' ? 'dark' : 'light')
    }

    function setLoading(status: boolean) {
      loading.value = status
    }

    return {
      language,
      theme,
      loading,
      isDark,
      currentLanguage,
      setLanguage,
      setTheme,
      toggleTheme,
      setLoading
    }
  },
  {
    persist: {
      key: 'app-store',
      storage: localStorage,
      pick: ['language', 'theme']
    }
  }
)
