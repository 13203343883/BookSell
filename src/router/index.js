import { createRouter, createWebHistory } from 'vue-router'
import Home from '../views/Home.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    
      {
    path: '/',        // URL 路径
    name: 'home',     // 路由名称（可选）
    component: Home   // 路径对应的页面组件
  },
  {
    path:'/Login',
    name:'Login',
    component:()=>import('../views/Login.vue')
  },
  {path:'/Register',
  name:'Register',
  component:()=>import('../views/Register.vue')

  },
  {
    path:'/BookManage',
    name:'BookManage',
    component:()=>import('../views/BookManage.vue')
  },
  {
    path:'/Cart',
    name:'Cart',
    component:()=>import('../views/Cart.vue')
  },
      

{
  path: '/book/:id',
  name: 'BookDetail',
  component: () => import('../views/BookInfo.vue'),
},
{
  path:'/BookLists',
  name:'BookLists',
  component:()=>import('../views/BookLists.vue')
},
{
  path:'/categoryid/:categoryid',
  name:'Category',
  component:()=>import('../views/BookLists.vue'),
  props: true
},
{
  path:'/Orders',
  name:'Orders',
  component:()=>import('../views/Orders.vue')
}






  ],
})





export default router
