<template>
  <Teleport to="body">
    <Transition name="fade">
      <div v-if="visible" class="loading-overlay" :class="{ 'has-background': background }">
        <div class="loading-content">
          <van-loading :type="type" :color="color" :size="size" />
          <p v-if="text" class="loading-text">{{ text }}</p>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup lang="ts">
import { computed } from 'vue'

export interface LoadingProps {
  visible?: boolean
  text?: string
  type?: 'circular' | 'spinner'
  color?: string
  size?: string | number
  background?: boolean
}

const props = withDefaults(defineProps<LoadingProps>(), {
  visible: false,
  text: '加载中...',
  type: 'circular',
  color: '#1989fa',
  size: '32',
  background: true
})

const visible = computed(() => props.visible)
</script>

<style scoped>
.loading-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 9999;
  display: flex;
  align-items: center;
  justify-content: center;
}

.loading-overlay.has-background {
  background-color: rgba(0, 0, 0, 0.5);
}

.loading-content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 24px 32px;
  background-color: rgba(0, 0, 0, 0.7);
  border-radius: 8px;
}

.loading-text {
  margin-top: 12px;
  font-size: 14px;
  color: #fff;
}

/* 过渡动画 */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
