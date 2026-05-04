<script setup>
import { reactive, ref } from 'vue';
import { ElForm, ElFormItem, ElInput, ElButton, ElCard } from 'element-plus';
// import router from '../router';
import { useUserStore } from '../stores/UserStore';
import { Login, Register } from '../api/user'; 

import { useRouter } from 'vue-router'
import { lo } from 'element-plus/es/locale/index.mjs';
const router = useRouter()

const userStore = useUserStore();   //用于管理用户状态的Pinia store
const formRef = ref(null);
const form = reactive({
  email: '',
  password: ''
});
const rules = reactive({
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
});

const handleLogin = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      // 这里可以添加登录逻辑，例如发送登录请求
      Login(form).then(res => {
        LoginSuccess(res); //登录成功后的处理函数
        console.log('登录成功', form);
      }).catch(err => {
        console.log('登录失败', err);
      });
    } else {
      console.log('表单验证失败');
      return false;
    }
  });
};


//登陆返回示例：
// {
//     "message": "登录成功",
//     "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1laWRlbnRpZmllciI6IjEiLCJodHRwOi8vc2NoZW1hcy54bWxzb2FwLm9yZy93cy8yMDA1LzA1L2lkZW50aXR5L2NsYWltcy9uYW1lIjoidGVzdHVzZXIiLCJodHRwOi8vc2NoZW1hcy5taWNyb3NvZnQuY29tL3dzLzIwMDgvMDYvaWRlbnRpdHkvY2xhaW1zL3JvbGUiOiJVc2VyIiwiZXhwIjoxNzc2MDUwMDUzLCJpc3MiOiJCb29rU3RvcmVBUEkiLCJhdWQiOiJCb29rU3RvcmVDbGllbnQifQ.5MJStxQ-NBVQrByye4pXbTSSkgCCBc0l0iM2MvgUags",
//     "user": {
//         "userId": 1,
//         "name": "testuser",
//         "email": "test@example.com",
//         "role": "User"
//     }






const LoginSuccess = (res) => {
  const token =res.token; //接收后端返回的token
  localStorage.setItem('token', token); //将token存储在localStorage中
  localStorage.setItem('userInfo', JSON.stringify(res.user)); //将用户信息存储在localStorage中
  userStore.setToken(token); //将token存储在Pinia store中
  userStore.setUserInfo(res.user); //将用户信息存储在Pinia store中


  // 登录成功后的逻辑，例如跳转到主页
  console.log('登录成功，跳转到主页');

  router.push('/'); //跳转主页
};

</script>



<template>

  <div class="login-container">
    <el-card class="login-card" shadow="hover">
      <h2>登录</h2>
      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email"  />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password"  />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleLogin" style="width: 100%;">登录</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>

</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-card {
  width: 400px;
  padding: 20px;
}

h2 {
  text-align: center;
  margin-bottom: 20px;
  color: #333;
}

.el-input__inner {
  padding: 10px 15px;
}
</style>
