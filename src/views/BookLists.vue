<script setup>
import { ref, onMounted, computed, watch } from 'vue';
import { useRoute } from 'vue-router';
import { ElMessage } from 'element-plus';
import BookCard from '@/components/BookCard.vue';
import { GetBooks } from '@/api/Book.js';

const route = useRoute();
const books = ref([]);
const loading = ref(false);
const total = ref(0);
const pageSize = ref(12);
const currentPage = ref(1);

// 排序和筛选选项
const sortBy = ref('default');

// 根据路由参数构建请求参数并获取书籍列表
const fetchBooks = async () => {
  console.log('所有的路由参数:', JSON.stringify(route.params));
  loading.value = true;
  try {
    const params = {
      page: currentPage.value,
      pageSize: pageSize.value
    };

    // 从路由参数获取分类ID
    if (route.params.path) {
      const parts = route.params.path.split('-');
      params.categoryId = parseInt(parts[0]);
      if (parts.length > 1) {
        params.subCategoryId = parseInt(parts[1]);
      }
    } else if (route.params.categoryid) {
      params.categoryId = parseInt(route.params.categoryid);
    }

    // 从查询参数获取其他参数
    if (route.query.category) {
      params.categoryId = parseInt(route.query.category);
    }
    if (route.query.subcategory) {
      params.subCategoryId = parseInt(route.query.subcategory);
    }
    if (route.query.keyword) {
      params.keyword = route.query.keyword;
    }

    // 添加排序参数
    if (sortBy.value === 'price-asc') {
      params.sortBy = 'price';
    } else if (sortBy.value === 'price-desc') {
      params.sortBy = 'price_desc';
    }

    console.log('请求参数:', params);

    const res = await GetBooks(params);
    books.value = res.items || [];
    total.value = res.total || 0;
  } catch (error) {
    console.error('获取书籍列表失败', error);
    ElMessage.error('获取书籍列表失败');
  } finally {
    loading.value = false;
  }
};

// 页面标题，根据路由动态显示
const pageTitle = computed(() => {
  if (route.params.path) {
    const parts = route.params.path.split('-');
    const mainCategory = getCategoryName(parseInt(parts[0]));
    const subCategory = parts.length > 1 ? ` - ${getSubCategoryName(parseInt(parts[1]))}` : '';
    return `${mainCategory}${subCategory}`;
  }
  if (route.params.id) {
    return `${getCategoryName(parseInt(route.params.id))}分类`;
  }
  if (route.query.category) {
    return `${getCategoryName(parseInt(route.query.category))}分类`;
  }
  if (route.query.keyword) {
    return `搜索结果: "${route.query.keyword}"`;
  }
  return '全部书籍';
});

// 辅助函数
const getCategoryName = (categoryId) => {
  const categoryMap = {
    1: '文学',
    2: '历史',
    3: '科技',
    4: '艺术',
    5: '教育'
  };
  return categoryMap[categoryId] || `分类${categoryId}`;
};

const getSubCategoryName = (subCategoryId) => {
  const subCategoryMap = {
    1: '小说',
    2: '诗歌',
    3: '散文',
    4: '中国古代史',
    5: '世界历史',
    6: '编程',
    7: '人工智能'
  };
  return subCategoryMap[subCategoryId] || `子分类${subCategoryId}`;
};

// 监听路由参数变化，重新获取数据
watch(
  () => [route.params, route.query],
  () => {
    currentPage.value = 1;
    fetchBooks();
  },
  { deep: true }
);

// 监听排序变化
watch(sortBy, () => {
  currentPage.value = 1;
  fetchBooks();
});

// 页面加载时获取数据
onMounted(() => {
  fetchBooks();
});

// 分页变化
const handlePageChange = (page) => {
  currentPage.value = page;
  fetchBooks();
};

// 排序变化
const handleSortChange = () => {
  currentPage.value = 1;
  fetchBooks();
};
</script>

<template>
  <div class="book-lists-container">
    <!-- 页面标题 -->
    <div class="page-header">
      <h2>{{ pageTitle }}</h2>
      <p class="result-count">共找到 {{ total }} 本书籍</p>
    </div>

    <el-container class="lists-content">
      <!-- 左侧分类栏 -->
      <el-aside width="220px" class="category-aside">
        <div class="panel-title">分类浏览</div>
        <el-menu
          class="category-menu"
          mode="vertical"
          collapse=true 
          router
          background-color="transparent"
          text-color="#515a6e"
          active-text-color="#409EFF"
        >
          <el-sub-menu index="1">
            <template #title>教育</template>
            <el-menu-item index="1">教材</el-menu-item>
            <el-menu-item index="2">教辅</el-menu-item>
            <el-menu-item index="3">外语</el-menu-item>
            <el-menu-item index="4">考试</el-menu-item>
            <el-menu-item index="5">工具书</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="2">
            <template #title>小说</template>
            <el-menu-item index="11">现代小说</el-menu-item>
            <el-menu-item index="12">近代小说</el-menu-item>
            <el-menu-item index="13">古典小说</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="3">
            <template #title>文艺</template>
            <el-menu-item index="14">诗歌</el-menu-item>
            <el-menu-item index="15">传记</el-menu-item>
            <el-menu-item index="16">艺术</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="4">
            <template #title>童书</template>
            <el-menu-item index="17">儿童绘本</el-menu-item>
            <el-menu-item index="18">科普百科</el-menu-item>
            <el-menu-item index="19">启蒙读物</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="5">
            <template #title>人文</template>
            <el-menu-item index="20">历史</el-menu-item>
            <el-menu-item index="21">心理学</el-menu-item>
            <el-menu-item index="22">哲学宗教</el-menu-item>
            <el-menu-item index="23">军事政治</el-menu-item>
            <el-menu-item index="24">社会科学</el-menu-item>
          </el-sub-menu>
          <el-sub-menu index="6">
            <template #title>生活</template>
            <el-menu-item index="25">保健养生</el-menu-item>
            <el-menu-item index="26">烹饪美食</el-menu-item>
            <el-menu-item index="27">旅游地图</el-menu-item>
            <el-menu-item index="28">美妆时尚</el-menu-item>
          </el-sub-menu>
        </el-menu>
      </el-aside>

      <!-- 右侧书籍列表 -->
      <el-main class="books-panel">
        <!-- 排序工具栏 -->
        <div class="toolbar">
          <div class="sort-box">
            <span>排序:</span>
            <el-button-group>
              <el-button 
                :type="sortBy === 'default' ? 'primary' : 'default'"
                @click="sortBy = 'default'; handleSortChange()"
              >
                默认排序
              </el-button>
              <el-button 
                :type="sortBy === 'price-asc' ? 'primary' : 'default'"
                @click="sortBy = 'price-asc'; handleSortChange()"
              >
                价格低到高
              </el-button>
              <el-button 
                :type="sortBy === 'price-desc' ? 'primary' : 'default'"
                @click="sortBy = 'price-desc'; handleSortChange()"
              >
                价格高到低
              </el-button>
              <el-button 
                :type="sortBy === 'newest' ? 'primary' : 'default'"
                @click="sortBy = 'newest'; handleSortChange()"
              >
                最新上架
              </el-button>
            </el-button-group>
          </div>
        </div>

        <!-- 书籍网格 -->
        <div v-if="loading" class="loading-skeleton">
          <el-skeleton :rows="3" animated />
        </div>
        
        <div v-else class="books-grid">
          <BookCard 
            v-for="book in books" 
            :key="book.bookId" 
            :book="book"
          />
        </div>

        <!-- 空状态 -->
        <el-empty 
          v-if="!loading && books.length === 0" 
          description="暂无书籍"
          style="margin-top: 40px"
        />

        <!-- 分页 -->
        <el-pagination
          v-if="total > 0"
          class="pagination"
          :current-page="currentPage"
          :page-size="pageSize"
          :total="total"
          @current-change="handlePageChange"
          layout="prev, pager, next"
        />
      </el-main>
    </el-container>
  </div>
</template>

<style scoped>
.book-lists-container {
  padding: 20px;
  max-width: 1400px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h2 {
  font-size: 24px;
  color: #333;
  margin-bottom: 8px;
}

.result-count {
  color: #666;
  font-size: 14px;
}

.lists-content {
  gap: 20px;
}

.category-aside {
  padding: 0;
}

.category-aside .panel-title {
  font-size: 18px;
  font-weight: 700;
  margin-bottom: 16px;
  color: #303133;
}

.category-menu {
  border-radius: 16px;
  background: #ffffff;
  padding: 16px 0;
  box-shadow: 0 12px 28px rgba(38, 78, 118, 0.08);
  width: 100%;
}

.books-panel {
  padding: 0;
}

.toolbar {
  margin-bottom: 20px;
  display: flex;
  justify-content: flex-end;
}

.sort-box {
  display: flex;
  align-items: center;
  gap: 12px;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
  gap: 12px;
  margin-bottom: 30px;
}

.pagination {
  display: flex;
  justify-content: center;
  margin-top: 20px;
}

.loading-skeleton {
  padding: 20px;
}

@media (max-width: 768px) {
  .books-grid {
    grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
    gap: 10px;
  }
}
</style>