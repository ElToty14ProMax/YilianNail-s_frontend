import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '../stores/auth'

const routes = [
  { path: '/', component: () => import('../views/Home.vue') },
  { path: '/login', component: () => import('../views/Login.vue') },
  { path: '/register', component: () => import('../views/Register.vue') },
  { path: '/availability', component: () => import('../views/Availability.vue') },
  { path: '/my-reservations', component: () => import('../views/MyReservations.vue') },
  { path: '/my-work', component: () => import('../views/ManicuristWork.vue'), meta: { auth: true, role: ['manicurist','admin'] } },
  { path: '/services', component: () => import('../views/Services.vue'), meta: { auth: true, role: ['manicurist','admin'] } },
  { path: '/admin/users', component: () => import('../views/AdminUsers.vue'), meta: { auth: true, role: ['admin'] } }
]

const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to) => {
  const auth = useAuthStore()
  if (to.meta?.auth && !auth.token) return { path: '/login' }
  if (to.meta?.role && !to.meta.role.includes(auth.user?.role)) return { path: '/' }
})

export default router


