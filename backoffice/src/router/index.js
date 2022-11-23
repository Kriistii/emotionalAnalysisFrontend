import Vue from 'vue'
import VueRouter from 'vue-router'
import Home from '@/views/Home.vue'
import AddEmployer from '@/views/AddEmployer.vue'
import ManageWheel from '@/views/ManageWheel'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/AddEmployer',
    name: 'addEmployer',
    component: AddEmployer
  },
  {
    path: '/ManageWheel',
    name: 'manageWheel',
    component: ManageWheel
  }
]

const router = new VueRouter({
  mode: 'history',
  routes
})

export default router