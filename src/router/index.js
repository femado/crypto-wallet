import { createRouter, createWebHistory } from 'vue-router'
import Market from '@/views/Market.vue'
import Home from '@/views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: Home },
    { name: 'market', path: '/market', component: Market },
  ],
})

export default router
