import { createRouter, createWebHistory } from 'vue-router'
import HomePage from '../views/HomePage.vue'
import TestPage from '../views/TestPage.vue'
import ResultPage from '../views/ResultPage.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: HomePage,
    meta: {
      title: 'MBTI人格测试 - 探索真实的自己'
    }
  },
  {
    path: '/test/:testId',
    name: 'Test',
    component: TestPage,
    meta: {
      title: '进行测试 - MBTI人格测试'
    }
  },
  {
    path: '/result/:type',
    name: 'Result',
    component: ResultPage,
    meta: {
      title: '测试结果 - MBTI人格测试'
    }
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'MBTI人格测试'
  next()
})

export default router
