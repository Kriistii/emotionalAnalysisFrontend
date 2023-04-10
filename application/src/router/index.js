import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ChatboxView from '../views/ChatboxView.vue'
import QuestionnaireView from '../views/QuestionnaireView.vue'
import LoginView from '../views/LoginView.vue'
import ChatLogsView from '../views/ChatLogsView.vue'
import TASView from '../views/TASView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: {requiresAuth: true}
  },
  {
    path: '/chat',
    name: 'chatbox',
    component: ChatboxView,
    meta: {requiresAuth: true}
  },
  {
    path: '/questionnaire',
    name: 'questionnaire',
    component: QuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/tas',
    name: 'tas',
    component: TASView,
    meta: {requiresAuth: true}
  },
  {
    path: '/first',
    name: 'first',
    component: TASView,
    meta: {requiresAuth: true}
  },
  {
    path: '/chatlog/:idChat',
    name: 'chatlogs',
    component: ChatLogsView,
    meta: { requiresAuth: true }
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView,
    meta: { guest: true }
  },
  
  

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

router.beforeEach((to, from, next) => {
  const employee = localStorage.getItem("employee")
  if(to.matched.some(record => record.meta.requiresAuth)) {
    if (employee) {
      next()
      return
    }
    next('/login')
  } else {
    next()
  }
})

export default router
