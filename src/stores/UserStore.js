
import { defineStore } from 'pinia'


export const useUserStore = defineStore('user', {
  state: () => ({
    token: null,           // 字符串：登录令牌
    userInfo: null         // 对象：用户信息（id、用户名、邮箱等）
  }),   //这个是全局的，所以随时可用。
  
  actions: {
    // 设置 token
    setToken(token) {
      this.token = token
    },
    
    // 设置用户信息（传入整个对象）
    setUserInfo(userInfo) {
      this.userInfo = userInfo
    },
    async restoreLogin() {
      const token = localStorage.getItem('token')
      if (!token) return false 
      
      try {
        // 调用后端接口获取当前用户信息
        const res = await request.get('/auth/me')  // 根据你的实际接口路径修改
        this.userInfo = res.user || res
        this.token = token
        return true
      } catch (error) {
        // token 无效或过期
        this.logout()
        return false
      }
    },
  
    
    // 清空所有用户数据（退出登录）
    clearUser() {
      this.token = null
      this.userInfo = null
      localStorage.removeItem('token')
    }
  }
})