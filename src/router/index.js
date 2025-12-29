import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/votantes-nacionales',
    name: 'votantes-nacionales',
    component: () => import('../views/VotantesNacionales.vue')
  },
  {
    path: '/votantes-nacionales/:year',
    name: 'votantes-nacionales-year',
    props: true,
    component: () => import('../views/VotantesNacionalesAnio.vue')
  },
  {
    path: '/votantes-extranjeros',
    name: 'votantes-extranjeros',
    component: () => import('../views/VotantesExtranjeros.vue')
  },
  {
    path: '/votantes-extranjeros/:year',
    name: 'votantes-extranjeros-year',
    props: true,
    component: () => import('../views/VotantesExtranjerosAnio.vue')
  },
  {
    path: '/about',
    name: 'about',
    // route level code-splitting
    // this generates a separate chunk (about.[hash].js) for this route
    // which is lazy-loaded when the route is visited.
    component: () => import(/* webpackChunkName: "about" */ '../views/AboutView.vue')
  }
]

const router = createRouter({
  history: createWebHistory(process.env.BASE_URL),
  routes
})

export default router
