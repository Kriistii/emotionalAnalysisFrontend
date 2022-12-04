import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ChatboxView from '../views/ChatboxView.vue'
import FortuneWheelView from '../views/FortuneWheelView.vue'
import LoginView from '../views/LoginView.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/chat',
    name: 'chatbox',
    component: ChatboxView
  },
  {
    path: '/fortunewheel',
    name: 'fortunewheel',
    component: FortuneWheelView
  },
  {
    path: '/login',
    name: 'login',
    component: LoginView
  }

]

const router = new VueRouter({
  mode: 'history',
  base: process.env.BASE_URL,
  routes
})

export default router
