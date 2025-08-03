import { createRouter, createWebHistory } from 'vue-router'

import Main from '@/components/Main.vue'
import ChatView from '@/components/ChatView.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      component: Main,
      children: [
        {
          path: '',
          name: 'home',
          component: { template: '<div class="flex items-center justify-center w-full">Start to Chat Now</div>' },
        },
        {
          path: 'chat/:roomId',
          name: 'chat',
          component: ChatView,
          props: true,
        },
      ],
    },
  ],
})

export default router
