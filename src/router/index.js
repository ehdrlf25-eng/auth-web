import { createRouter, createWebHistory } from 'vue-router'
import { isLoggedIn } from '../utils/token'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import HomeView from '../views/HomeView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/login' },
    { path: '/login', name: 'login', component: LoginView, meta: { guest: true } },
    { path: '/register', name: 'register', component: RegisterView, meta: { guest: true } },
    { path: '/home', name: 'home', component: HomeView, meta: { requiresAuth: true } },
  ],
})

/**
 * 라우트 가드: 인증 필요 페이지는 로그인으로, 게스트 페이지는 홈으로 리다이렉트.
 * @param {import('vue-router').RouteLocationNormalized} to - 이동 대상 라우트
 * @returns {void|{ name: string, query?: object }} 리다이렉트 대상 또는 undefined
 */
router.beforeEach((to) => {
  if (to.meta.requiresAuth && !isLoggedIn()) {
    return { name: 'login', query: { redirect: to.fullPath } }
  }
  if (to.meta.guest && isLoggedIn()) {
    return { name: 'home' }
  }
})

export default router
