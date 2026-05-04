<template>
  <div class="book-detail" v-loading="loading">
    <el-row :gutter="30">
      <!-- 左侧：封面图 -->
      <el-col :span="8">
        <div class="book-cover">
          <el-image :src="book.image" fit="contain">
            <template #error>
              <div class="image-placeholder">暂无图片</div>
            </template>
          </el-image>
        </div>
      </el-col>

      <!-- 右侧：书籍信息 -->
      <el-col :span="16">
        <div class="book-info">
          <h1 class="title">{{ book.title }}</h1>
          <p class="author">作者：{{ book.author }}</p>
          <p class="price">价格：¥{{ book.price }}</p>
          <p class="stock">库存：{{ book.stock }} 件</p>
          <p class="description">简介：{{ book.description }}</p>

          <!-- 购买区域 -->
          <div class="buy-section">
            <div class="quantity">
              <span>数量：</span>
              <el-input-number 
                v-model="quantity" 
                :min="1" 
                :max="book.stock"
                size="large"
              />
              <span class="stock-tip">（库存 {{ book.stock }} 件）</span>
            </div>

            <div class="actions">
              <el-button 
                type="primary" 
                size="large"
                @click="handleAddToCart"
                :disabled="book.stock === 0"
              >
                加入购物车
              </el-button>
              <el-button 
                type="success" 
                size="large"
                @click="handleBuyNow"
                :disabled="book.stock === 0"
              >
                立即购买
              </el-button>
            </div>
          </div>
        </div>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { GetBookById } from '@/api/Book'
import { AddToCart } from '@/api/Cart'

const route = useRoute()
const router = useRouter()

const loading = ref(false)
const book = ref({})
const quantity = ref(1)

// 获取书籍详情
const fetchBookDetail = async () => {
  const bookId = route.params.id
  if (!bookId) {
    ElMessage.error('书籍不存在')
    router.push('/')
    return
  }

  loading.value = true
  try {
    const res = await GetBookById(bookId)
    book.value = res
    quantity.value = 1
  } catch (error) {
    console.error('加载失败', error)
    ElMessage.error('加载书籍信息失败')
  } finally {
    loading.value = false
  }
}

// 加入购物车（调用后端）
const handleAddToCart = async () => {
  try {
    await AddToCart({
      bookId: book.value.bookId,
      quantity: quantity.value
    })
    ElMessage.success('已加入购物车')
  } catch (error) {
    console.error('加入购物车失败', error)
    ElMessage.error('加入购物车失败')
  }
}

// 立即购买
const handleBuyNow = async () => {
  await handleAddToCart()
  router.push('/cart')  // 跳转到购物车页面
}

onMounted(() => {
  fetchBookDetail()
})
</script>

<style scoped>
.book-detail {
  max-width: 1200px;
  margin: 0 auto;
  padding: 30px;
}

.book-cover {
  text-align: center;
}

.book-cover .el-image {
  width: 100%;
  max-height: 400px;
  object-fit: contain;
}

.image-placeholder {
  width: 100%;
  height: 300px;
  background: #f5f5f5;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #999;
}

.book-info {
  padding: 20px;
}

.title {
  font-size: 28px;
  margin-bottom: 20px;
  color: #333;
}

.author {
  font-size: 16px;
  color: #666;
  margin-bottom: 15px;
}

.price {
  font-size: 24px;
  color: #f56c6c;
  margin-bottom: 15px;
}

.stock {
  font-size: 14px;
  color: #666;
  margin-bottom: 20px;
}

.description {
  font-size: 14px;
  color: #666;
  line-height: 1.8;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 1px solid #eee;
}

.buy-section {
  margin-top: 20px;
}

.quantity {
  display: flex;
  align-items: center;
  gap: 15px;
  margin-bottom: 30px;
}

.quantity .stock-tip {
  font-size: 12px;
  color: #999;
}

.actions {
  display: flex;
  gap: 20px;
}
</style>