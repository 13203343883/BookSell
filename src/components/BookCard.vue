<script setup>
import { useRouter } from 'vue-router';
import { computed } from 'vue';

const props = defineProps({
  book: {
    type: Object,
    required: true,
    default: () => ({
      bookId: '',      // 改成 bookId
      title: '',
      author: '',
      price: 0,
      image: '',
      stock: 0,
      favor: 0         // 后端返回的是 favor，不是 rating
    })
  }
});

const router = useRouter();

// 计算属性：兼容两种字段名
const bookId = computed(() => props.book.bookId || props.book.id);
const bookTitle = computed(() => props.book.title);
const bookAuthor = computed(() => props.book.author);
const bookPrice = computed(() => props.book.price);
const bookImage = computed(() => props.book.image);
const bookRating = computed(() => props.book.rating || props.book.favor || 0);

// 查看详情
const handleViewDetail = () => {
  if (bookId.value) {
    router.push(`/book/${bookId.value}`);
  } else {
    console.error('书籍ID不存在', props.book);
  }
};
</script>

<template>
  <el-card class="book-card" :body-style="{ padding: 0 }">
    <!-- 图片区域 -->
    <div class="book-cover-wrapper">
      <img 
        :src="bookImage" 
        :alt="bookTitle"
        class="book-cover"
      />
      <div class="book-overlay">
        <el-button type="primary" size="small" @click="handleViewDetail">查看详情</el-button>
      </div>
    </div>
    
    <!-- 文字区域 -->
    <div class="book-info">
      <h3 class="book-title">{{ bookTitle }}</h3>
      <p class="book-author">{{ bookAuthor }}</p>
      <div class="book-footer">
        <span class="book-price">¥{{ bookPrice }}</span>
        <span class="book-rating">
          <el-rate 
            :model-value="bookRating" 
            disabled 
            size="small" 
          />
        </span>
      </div>
    </div>
  </el-card>
</template>

<style scoped>
:deep(.el-card) {
  border-radius: 8px;
  overflow: hidden;
  transition: box-shadow 0.3s ease, transform 0.3s ease;
  cursor: pointer;
}

:deep(.el-card:hover) {
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
  transform: translateY(-4px);
}

.book-cover-wrapper {
  position: relative; 
  width: 100%;
  padding-bottom: 130%;
  background: #f5f7fa;
  overflow: hidden;
}

.book-cover {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.book-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.6);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  opacity: 0;
  transition: opacity 0.3s ease;
}

:deep(.el-card:hover) .book-overlay {
  opacity: 1;
}

.book-info {
  padding: 8px;
}

.book-title {
  margin: 0 0 2px;
  font-size: 15px;
  color: #303133;
  font-weight: 600;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.3;
}

.book-author {
  margin: 0 0 4px;
  font-size: 12px;
  color: #909399;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  line-height: 1.2;
}

.book-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2px;
}

.book-price {
  font-size: 15px;
  color: #e74c3c;
  font-weight: 700;
}

.book-rating {
  display: inline-block;
}
</style>