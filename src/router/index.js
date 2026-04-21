import { createRouter, createWebHistory } from 'vue-router'

const routes = [
  {
    path: '/candy-types',
    name: 'candyTypes',
    component: () => import('@/views/CandyTypesPage.vue')
  },
  {
    path: '/stores',
    name: 'Stores',
    component: () => import('@/views/StorePage.vue'),
  },
  {
    path: '/candy-type-edit/:id?',
    name: 'CandyTypeEdit',
    props: (route) => ({ id: route.params.id }),
    component: () => import('@/views/CandyTypeEdit.vue'),
  },
  {
    path: '/store-edit/:id?',
    name: 'StoreEdit',
    props: (route) => ({ id: route.params.id }),
    component: () => import('@/views/StoreEdit.vue'),
  },
  {
    path: '/:catchAll(.*)',
    name: 'NotFound',
    component: () => import('@/views/CandyTypesPage.vue'), // Редирект по умолчанию
  },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
})

export default router