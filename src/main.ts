import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import pinia from './stores'
import i18n from './locales'

// Vant 样式
import 'vant/lib/index.css'

// 全局样式
import './styles/index.css'

const app = createApp(App)

// 使用插件
app.use(pinia)
app.use(router)
app.use(i18n)

// 挂载应用
app.mount('#app')
