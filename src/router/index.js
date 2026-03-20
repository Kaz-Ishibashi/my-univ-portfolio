import { createRouter, createWebHashHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ResearchView from '../views/ResearchView.vue'
import ActivitiesView from '../views/ActivitiesView.vue'
import WorksView from '../views/WorksView.vue'
import TechStackView from '../views/TechStackView.vue'
import ContactView from '../views/ContactView.vue'

const routes = [
  { path: '/', component: HomeView },
  { path: '/research', component: ResearchView },
  { path: '/activities', component: ActivitiesView },
  { path: '/works', component: WorksView },
  { path: '/tech-stack', component: TechStackView },
  { path: '/contact', component: ContactView },
]

const router = createRouter({
  history: createWebHashHistory(),
  routes,
})

export default router
