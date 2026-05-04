<script setup>
import { reactive, ref } from 'vue';
import { ElForm, ElFormItem, ElInput, ElButton, ElMessage, ElCard } from 'element-plus';
import { Register } from '@/api/user';


const formRef = ref(null);
const form = reactive({
  name: '',
  email: '',
  password: ''
});
const rules = reactive({
  email: [
    { required: true, message: '请输入邮箱地址', trigger: 'blur' },
    { type: 'email', message: '请输入正确的邮箱地址', trigger: 'blur' }
  ],
  name:[
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, message: '用户名长度不能少于3位', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, message: '密码长度不能少于6位', trigger: 'blur' }
  ]
});

const handleRegister = () => {
  formRef.value.validate((valid) => {
    if (valid) {
        Register(form).then(res => {
            console.log('注册成功', res.data);
            ElMessage.success(res.message || '注册成功');
        }).catch(err => {
            console.log('注册失败', err);
            ElMessage.error(err.response?.data?.message || '注册失败');
        });

  
      return false;
    }
  });
};

</script>



<template>

  <div class="register-container">
    <el-card class="register-card" shadow="hover">
      <h2>注册</h2>
      <el-form :model="form" :rules="rules" ref="formRef">
        <el-form-item label="邮箱" prop="email">
          <el-input v-model="form.email" />
        </el-form-item>
        <el-form-item label="用户名" prop="name">
          <el-input v-model="form.name"  />
        </el-form-item>
        <el-form-item label="密码" prop="password">
          <el-input v-model="form.password" type="password"  />
        </el-form-item>
        <el-form-item>
          <el-button type="primary" @click="handleRegister" style="width: 100%;">注册</el-button>
        </el-form-item>
      </el-form>
    </el-card>
  </div>

</template>

<style scoped>
.register-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.register-card {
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
