import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ChatboxView from '../views/ChatboxView.vue'
import QuestionnaireView from '../views/QuestionnaireView.vue'
import LoginView from '../views/LoginView.vue'
import ChatLogsView from '../views/ChatLogsView.vue'
import TASQuestionnaireView from '../views/TASQuestionnaireView.vue'
import DERSQuestionnaireView from '../views/DERSQuestionnaireView.vue'
import FirstQuestionnaireView from '../views/FirstQuestionnaireView.vue'
import BAIQuestionnaireView from '../views/BAIQuestionnaireView.vue'
import BDIQuestionnaireView from '../views/BDIQuestionnaireView.vue'
import WashoutView from '../views/WashoutView.vue'
import FirstVASQuestionnaireView from '../views/FirstVASQuestionnaireView.vue'
import VASQuestionnaireView from '../views/VASQuestionnaireView.vue'
import PANASQuestionnaireView from '../views/PANASQuestionnaireView.vue'
import SecondPANASQuestionnaireView from '../views/SecondPANASQuestionnaireView.vue'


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
    path: '/questionnaire/:id',
    name: 'questionnaire',
    component: QuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/firstvas/:id',
    name: 'firstvas',
    component: FirstVASQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/vas/:id',
    name: 'vas',
    component: VASQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/washout',
    name: 'washout',
    component: WashoutView,
    meta: {requiresAuth: true}
  },
  {
    path: '/tas',
    name: 'tas',
    component: TASQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/bai',
    name: 'bai',
    component: BAIQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/bdi',
    name: 'bdi',
    component: BDIQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/panas',
    name: 'panas',
    component: PANASQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/panas2',
    name: 'panas2',
    component: SecondPANASQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/ders',
    name: 'ders',
    component: DERSQuestionnaireView,
    meta: {requiresAuth: true}
  },
  {
    path: '/first',
    name: 'first',
    component: FirstQuestionnaireView,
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
