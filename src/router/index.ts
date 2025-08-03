import { createRouter, createWebHistory } from 'vue-router'

import Main from '@/components/Main.vue'
import ChatView from '@/components/ChatView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      component: Main
    },
    {
      path: '/chat/:roomId',
      name: 'chat',
      component: ChatView,
      props: true,
    },
  ],
})

export default router
