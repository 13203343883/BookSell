<script setup>
import { el } from 'element-plus/es/locale/index.mjs';
import BookManageCard from '@/components/BookManageCard.vue';
import { onMounted , ref} from 'vue';
import {  GetBooks, CreateBook, UpdateBook, DeleteBook } from '@/api/Book.js';
import { ElMessage } from 'element-plus';

const books = ref([])
const loading = ref(false)
const showForm = ref(false)
const currentPage = ref(1)
const pageSize = ref(9)
const total = ref(0)

// 表单数据
const formData = ref({
  title: '',
  author: '',
  price: '',
  stock: '',
  categoryID: '',
  description: '',
  image: ''
})

// 定义获取数据的函数
const fetchBooks = async () => {
  loading.value = true
  try {
    const res = await GetBooks({
      page: currentPage.value,
      pageSize: pageSize.value,
      sortBy: 'price'
    })
    books.value = res.items || []
    total.value = res.total || 0
  } catch (error) {
    console.error('加载失败', error)
    ElMessage.error('加载失败')
  } finally {
    loading.value = false
  }
}

// 提交表单
const submitForm = async () => {
  // TODO: 调用API添加书籍
  const res = await CreateBook(formData.value)
  console.log('表单数据:', formData.value)
  ElMessage.success('书籍添加成功')
  showForm.value = false
  // 重新加载列表，重置到第一页
  currentPage.value = 1
  await fetchBooks()
  // 重置表单
  resetForm()
}

// 重置表单
const resetForm = () => {
  formData.value = {
    title: '',
    author: '',
    price: '',
    stock: '',
    categoryID: '',
    description: '',
    image: ''
  }
}

// 处理编辑书籍
const handleEditBook = async (editData) => {
  try {
    await UpdateBook(editData.id, editData);
    ElMessage.success('书籍更新成功');
    await fetchBooks();
  } catch (error) {
    console.error('更新失败', error);
    ElMessage.error('更新失败');
  }
}

// 处理删除书籍
const handleDeleteBook = async (id) => {
  try {
    await DeleteBook(id);
    ElMessage.success('书籍删除成功');
    // 删除后如果当前页没有数据，返回上一页
    if (books.value.length === 1 && currentPage.value > 1) {
      currentPage.value--;
    }
    await fetchBooks();
  } catch (error) {
    console.error('删除失败', error);
    ElMessage.error('删除失败');
  }
}

// 页面加载时执行
onMounted(() => {
  fetchBooks()
  if(books==null || books.value.length === 0){
    console.log("77777")
  }
})
</script>

<template>
<div class="BookManage">
  <el-container>
    <el-header>图书管理</el-header>

    <el-main>
      <p>这里是图书管理页面，可以添加、编辑和删除图书信息。</p>
      
      <div style="margin-bottom: 20px;">
        <el-button type="primary" @click="showForm = true">增加书籍</el-button>
      </div>

      <!-- 增加书籍表单 -->
      <el-dialog v-model="showForm" title="增加书籍" width="50%">
        <el-form :model="formData" label-width="100px">
          <el-form-item label="书籍标题">
            <el-input v-model="formData.title" placeholder="请输入书籍标题" />
          </el-form-item>
          <el-form-item label="作者">
            <el-input v-model="formData.author" placeholder="请输入作者名称" />
          </el-form-item>
          <el-form-item label="价格">
            <el-input v-model.number="formData.price" type="number" placeholder="请输入价格" />
          </el-form-item>
          <el-form-item label="库存">
            <el-input v-model.number="formData.stock" type="number" placeholder="请输入库存数量" />
          </el-form-item>
          <el-form-item label="分类ID">
            <el-input v-model.number="formData.categoryID" type="number" placeholder="请输入分类ID" />
          </el-form-item>
          <el-form-item label="描述">
            <el-input v-model="formData.description" type="textarea" rows="3" placeholder="请输入书籍描述" />
          </el-form-item>
          <el-form-item label="图片">
            <el-input v-model="formData.image" placeholder="请输入图片URL" />
          </el-form-item>
        </el-form>
        <template #footer>
          <el-button @click="showForm = false">取消</el-button>
          <el-button type="primary" @click="submitForm">提交</el-button>
        </template>
      </el-dialog>

      <!-- 书籍列表 -->
      <div v-if="loading" class="loading-placeholder">
        <el-skeleton :rows="3" animated />
      </div>
      
      <div v-else class="books-grid">
        <BookManageCard v-for="book in books" :key="book.bookId" :book="book" @edit="handleEditBook" @delete="handleDeleteBook" />
      </div>

      <!-- 分页 -->
      <div v-if="total > 0" class="pagination-wrapper">
        <el-pagination
          v-model:current-page="currentPage"
          :page-size="pageSize"
          :total="total"
          layout="prev, pager, next, total"
          @current-change="fetchBooks"
        />
      </div>

    </el-main>

    <el-footer>Footer</el-footer>
  </el-container>
</div>
</template>

<style scoped>
.BookManage {
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}

.el-container {
  min-height: 100vh;
}

.el-header {
  background: #409eff;
  color: white;
  font-size: 24px;
  font-weight: bold;
  text-align: center;
  padding: 20px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
}

.el-main {
  padding: 20px;
  background: rgba(255,255,255,0.9);
}

.el-footer {
  background: #f0f0f0;
  text-align: center;
  padding: 10px;
  color: #666;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 20px;
  margin-top: 20px;
}

.loading-placeholder {
  margin-top: 20px;
}

.pagination-wrapper {
  display: flex;
  justify-content: center;
  margin-top: 30px;
  padding: 20px 0;
}

.el-button {
  border-radius: 4px;
}

.el-dialog {
  border-radius: 8px;
}
</style>