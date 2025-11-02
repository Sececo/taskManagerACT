import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      name: 'home',
      redirect: '/tasks'
    },
    {
      path: '/tasks/todo',
      name: 'ToDo',
      component: () => import('../views/toDo.vue')
    },
    {
      path: '/tasks/doing',
      name: 'Doing',
      component: () => import('../views/doing.vue')
    },
    {
      path: '/tasks/done',
      name: 'Done',
      component: () => import('../views/done.vue')
    },
    // ruta catch-all 404 (debe ir al final)
    {
      path: '/:pathMatch(.*)*',
      name: 'NotFound',
      component: () => import('../views/404.vue')
    }
  ]
})

export default router
