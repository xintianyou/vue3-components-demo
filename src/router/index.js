import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/home.vue'

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/upload',
    name: 'Upload',
    component: () => import('../views/upload.vue')
  },
  {
    path: '/toast',
    name: 'Toast',
    component: () => import('../views/toast.vue')
  },
  {
    path: '/tree',
    name: 'Tree',
    component: () => import('../views/tree.vue')
  },
  {
    path: '/lazy-img',
    name: 'LazyImg',
    component: () => import('../views/lazy-img.vue')
  },
  {
    path: '/calendar',
    name: 'Calendar',
    component: () => import('../views/calendar.vue')
  },
  {
    path: '/resize-dragable',
    name: 'ResizeAndDragable',
    component: () => import('../views/resize-dragable.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

export default router
export {
  routes
}
