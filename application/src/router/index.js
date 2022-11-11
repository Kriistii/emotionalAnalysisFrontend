import Vue from 'vue'
import VueRouter from 'vue-router'
import HomeView from '../views/HomeView.vue'
import ChatboxView from '../views/ChatboxView.vue'
import TestChatView from '../views/TestChat.vue'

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
    path: '/chatTest',
    name: 'chatboxTest',
    component: TestChatView
  }
]

const router = new VueRouter({
  routes
})

export default router
