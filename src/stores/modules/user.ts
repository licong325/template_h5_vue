import { ref, computed } from 'vue'
import { defineStore } from 'pinia'

export interface UserInfo {
  id: number
  username: string
  avatar: string
  token: string
}

export const useUserStore = defineStore(
  'user',
  () => {
    // state
    const token = ref<string>('')
    const userInfo = ref<UserInfo | null>(null)

    // getters
    const isLoggedIn = computed(() => !!token.value)
    const username = computed(() => userInfo.value?.username || '')

    // actions
    function setToken(newToken: string) {
      token.value = newToken
    }

    function setUserInfo(info: UserInfo) {
      userInfo.value = info
    }

    function logout() {
      token.value = ''
      userInfo.value = null
    }

    return {
      token,
      userInfo,
      isLoggedIn,
      username,
      setToken,
      setUserInfo,
      logout
    }
  },
  {
    persist: {
      key: 'user-store',
      storage: localStorage,
      pick: ['token', 'userInfo']
    }
  }
)
