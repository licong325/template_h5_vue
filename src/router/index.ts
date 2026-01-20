import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    name: 'Home',
    component: () => import('@/pages/home/index.vue'),
    meta: {
      title: '首页',
      keepAlive: true
    }
  },
  {
    path: '/demo',
    name: 'Demo',
    component: () => import('@/pages/demo/index.vue'),
    meta: {
      title: '示例页面',
      keepAlive: false
    }
  },
  {
    path: '/api-test',
    name: 'ApiTest',
    component: () => import('@/pages/api-test/index.vue'),
    meta: {
      title: '接口测试',
      keepAlive: false
    }
  },
  {
    path: '/:pathMatch(.*)*',
    name: 'NotFound',
    component: () => import('@/pages/error/404.vue'),
    meta: {
      title: '页面不存在'
    }
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    if (savedPosition) {
      return savedPosition
    } else {
      return { top: 0 }
    }
  }
})

// 路由前置守卫
router.beforeEach((to, _from, next) => {
  // 设置页面标题
  const title = to.meta.title as string
  if (title) {
    document.title = title
  }

  // 可以在这里添加登录验证等逻辑
  // const token = localStorage.getItem('token')
  // if (to.meta.requiresAuth && !token) {
  //   next('/login')
  // } else {
  //   next()
  // }

  next()
})

// 路由后置守卫
router.afterEach(() => {
  // 可以在这里添加页面访问统计等逻辑
})

export default router
