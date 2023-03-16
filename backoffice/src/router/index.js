import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '@/views/Home.vue'
import AddEmployee from '@/views/AddEmployee.vue'
import AddRequest from '@/views/AddRequest.vue'
import ManageWheel from '@/views/ManageWheel'
import LoginView from '@/views/LoginView'
import AnalysisResults from '@/views/AnalysisResults'
import ChatLogs from '@/views/ChatLogsView'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home,
    meta: {requiresAuth: true}
  },
  {
    path: '/AddEmployee',
    name: 'addEmployee',
    component: AddEmployee,
    meta: {requiresAuth: true}
  },
  {
    path: '/AddRequest',
    name: 'addRequest',
    component: AddRequest,
    meta: {requiresAuth: true}
  },
  {
    path: '/ManageWheel',
    name: 'manageWheel',
    component: ManageWheel,
    meta: {requiresAuth: true}
  },
  {
    path: '/analysisResult/:chat_session_id',
    name: 'analysisResult',
    component: AnalysisResults,
    meta: {requiresAuth: true}
  },
  {
    path: '/chatLogs/:chat_session_id',
    name: 'chatLogs',
    component: ChatLogs,
    meta: {requiresAuth: true}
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
  routes
})

router.beforeEach((to, from, next) => {
  const employer = localStorage.getItem("employer")

  if(to.matched.some(record => record.meta.requiresAuth)) {
    if (employer) {
      next()
      return
    }
    next('/login')
  } else {
    next()
  }
})

export default router