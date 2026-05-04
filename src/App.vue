<script setup>
import { ref, computed } from 'vue';
import { useRouter } from 'vue-router';
import { useUserStore } from './stores/UserStore';
import { el } from 'element-plus/es/locale/index.mjs';
import { onMounted } from 'vue';
const router = useRouter();
const userStore = useUserStore();
const input = ref('');
const select = ref('GET');


onMounted(() => {
  // 可以在这里执行一些初始化操作，例如检查用户登录状态等
  if(!userStore.token || !userStore.userInfo){
    if(localStorage.getItem('token') && localStorage.getItem('userInfo')){
      userStore.setToken(localStorage.getItem('token'));
      userStore.setUserInfo(JSON.parse(localStorage.getItem('userInfo')));
      console.log('用户已登录:', userStore.userInfo);
    } else {
      console.log('用户未登录');
    }
   } 
});


const isLogin = computed(() => !!userStore.token && !!userStore.userInfo);
const loginText = computed(() => {
  if (userStore.userInfo?.name) return `欢迎，${userStore.userInfo.name}`;

  if (userStore.token || userStore.isLogin) return '已登录';
  return '未登录';
});

const logout = () => {
  userStore.clearUser();  //清除数据
  router.push('/');   //刷新页面
};

// 搜索逻辑
const handleSearch = () => {
  if (input.value.trim()) {
    router.push({ path: '/BookLists', query: { keyword: input.value.trim() } });
  }
};
</script>

<template>
  <div class="common-layout">
    <el-container class="app-container">
      <el-header class="navbar">
        <div class="navbar-inner">
          <router-link to="/" class="brand">BookSell</router-link>

          <div class="search-row">
            <router-link to="/" class="header-logo">BookSell</router-link>
            <el-input v-model="input" class="search-input" placeholder="搜索书籍、作者或分类">
             
              <template #append>
                <el-button icon="el-icon-search" @click="handleSearch" />
              </template>
            </el-input>
      
          </div>

          <div class="nav-items">
            <router-link to="/">首页</router-link>
            <router-link v-if="isLogin" to="/Orders">我的订单</router-link>
            <router-link v-if="userStore.userInfo?.role === 'Admin'"  to="/BookManage">图书管理</router-link>
            <router-link to="/Cart">购物车</router-link>
            <router-link v-if="!isLogin" to="/Login">登录</router-link>
            <router-link v-if="!isLogin" to="/Register">注册</router-link>
            <el-dropdown class="login-status" v-else>
              <span>{{ loginText }}</span>
              <template #dropdown>
                <el-dropdown-item @click="logout">退出登录</el-dropdown-item>
              </template>
            </el-dropdown>
          </div>
        </div>
      </el-header>

      <el-container class="main-layout">
        <el-main class="main-content">
          <router-view />
        </el-main>
      </el-container>

      <el-footer class="app-footer">
        © 2026 BookSell | 让读书更简单
      </el-footer>
    </el-container>
  </div>
</template>

<style scoped>
.common-layout {
  min-height: 100vh;
  background: #f4f7fb;
}

.app-container {
  min-height: 100vh;
}

.navbar {
  background: linear-gradient(135deg, #4f7cb3 0%, #2b3f6b 100%);
  color: #fff;
  padding: 0 24px;
  box-shadow: 0 6px 24px rgba(0, 0, 0, 0.12);
}

.navbar-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 80px;
  gap: 20px;
}

.brand {
  font-size: 22px;
  font-weight: 700;
  color: #fff;
}

.search-row {
  display: flex;
  align-items: center;
  gap: 14px;
  flex: 1;
  max-width: 720px;
}

.header-logo {
  color: #fff;
  font-weight: 700;
  text-decoration: none;
  padding: 6px 14px;
  border-radius: 999px;
  background: rgba(255, 255, 255, 0.12);
  transition: background 0.2s ease;
}

.header-logo:hover {
  background: rgba(255, 255, 255, 0.2);
}

.search-input {
  flex: 1;
  min-width: 320px;
}

.search-input ::v-deep .el-input__inner {
  border-radius: 28px;
  background: #fff;
}

.nav-items {
  display: flex;
  align-items: center;
  gap: 18px;
  flex-wrap: wrap;
}

.nav-items a {
  color: rgba(255, 255, 255, 0.9);
  font-weight: 500;
  text-decoration: none;
}

.nav-items a:hover {
  color: #ffd663;
}

.login-status {
  color: #ffd663;
  font-weight: 600;
}

.main-layout {
  padding: 24px;
}

.main-content {
  min-height: calc(100vh - 188px);
  padding: 24px;
  background: #fff;
  border-radius: 20px;
  box-shadow: 0 14px 30px rgba(29, 63, 112, 0.08);
}

.app-footer {
  text-align: center;
  padding: 18px 24px;
  color: #5f6673;
  background: #fff;
  border-top: 1px solid #e8eaef;
}

@media screen and (max-width: 1100px) {
  .navbar-inner {
    flex-wrap: wrap;
    justify-content: center;
  }

  .search-row {
    order: 3;
    width: 100%;
    max-width: none;
  }

  .main-layout {
    padding: 16px;
  }
}

@media screen and (max-width: 760px) {
  .navbar-inner {
    flex-direction: column;
    align-items: stretch;
    height: auto;
  }

  .search-row {
    flex-direction: column;
    align-items: stretch;
  }

  .header-logo {
    width: 100%;
    text-align: center;
  }

  .nav-items {
    justify-content: center;
  }
}
</style>
