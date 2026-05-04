<script setup>
import { ref, onMounted } from 'vue';
import BookCard from '@/components/BookCard.vue';
import { GetNewBooks, GetTopBooks } from '@/api/Book.js';
import { ElMessage } from 'element-plus';

const newBooks = ref([]);
const hotBooks = ref([]);

const fetchBooks = async () => {
  try {
    const newRes = await GetNewBooks();
    newBooks.value = newRes || [];
  } catch (error) {
    console.error('加载新品失败', error);
    ElMessage.error('加载新品失败');
  }

  try {
    const hotRes = await GetTopBooks();
    hotBooks.value = hotRes || [];
  } catch (error) {
    console.error('加载热度排行失败', error);
    ElMessage.error('加载热度排行失败');
  }};


onMounted(() => {
  // TODO: 调用API获取新品和热门书籍
  // 示例数据]
  fetchBooks();

  // newBooks.value = [
  //   { id: 1, title: '新品书籍 1', author: '作者1', price: 39.9, image: '', rating: 5, stock: 10 },
  //   { id: 2, title: '新品书籍 2', author: '作者2', price: 49.9, image: '', rating: 4, stock: 8 },
  //   { id: 3, title: '新品书籍 3', author: '作者3', price: 59.9, image: '', rating: 4, stock: 5 },
  //   { id: 4, title: '新品书籍 4', author: '作者4', price: 69.9, image: '', rating: 5, stock: 12 }
  // ];

  // hotBooks.value = [
  //   { id: 5, title: '热门书籍 1', author: '作者5', price: 39.9, image: '', rating: 5, stock: 20 },
  //   { id: 6, title: '热门书籍 2', author: '作者6', price: 49.9, image: '', rating: 4, stock: 15 }
  // ];
});
</script>

<template>
  <div class="Home">
    <div class="Layer1">
      <el-container class="top-container">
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
              <el-menu-item index="categoryid/1">教材</el-menu-item>
              <el-menu-item index="categoryid/2">教辅</el-menu-item>
              <el-menu-item index="categoryid/3">外语</el-menu-item>
              <el-menu-item index="categoryid/4">考试</el-menu-item>
              <el-menu-item index="categoryid/5">工具书</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="2">
              <template #title>小说</template>
              <el-menu-item index="categoryid/11">现代小说</el-menu-item>
              <el-menu-item index="categoryid/12">近代小说</el-menu-item>
              <el-menu-item index="categoryid/13">古典小说</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="3">
              <template #title>文艺</template>
              <el-menu-item index="categoryid/14">诗歌</el-menu-item>
              <el-menu-item index="categoryid/15">传记</el-menu-item>
              <el-menu-item index="categoryid/16">艺术</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="4">
              <template #title>童书</template>
              <el-menu-item index="categoryid/17">儿童绘本</el-menu-item>
              <el-menu-item index="categoryid/18">科普百科</el-menu-item>
              <el-menu-item index="categoryid/19">启蒙读物</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="5">
              <template #title>人文</template>
              <el-menu-item index="categoryid/20">历史</el-menu-item>
              <el-menu-item index="categoryid/21">心理学</el-menu-item>
              <el-menu-item index="categoryid/22">哲学宗教</el-menu-item>
              <el-menu-item index="categoryid/23">军事政治</el-menu-item>
              <el-menu-item index="categoryid/24">社会科学</el-menu-item>
            </el-sub-menu>
            <el-sub-menu index="6">
              <template #title>生活</template>
              <el-menu-item index="categoryid/25">保健养生</el-menu-item>
              <el-menu-item index="categoryid/26">烹饪美食</el-menu-item>
              <el-menu-item index="categoryid/27">旅游地图</el-menu-item>
              <el-menu-item index="categoryid/28">美妆时尚</el-menu-item>

            </el-sub-menu>
            
          </el-menu>
        </el-aside>

        <el-main class="carousel-main">
          <el-card class="carousel-card">
            <div class="panel-title">热门推荐</div>
            <el-carousel height="240px" indicators="outside" indicator-position="outside">
              <el-carousel-item v-for="item in 4" :key="item">
                <div class="carousel-item">
                  <div class="carousel-item-inner">
                    <h3>推荐图书 {{ item }}</h3>
                    <p>优质书籍，限时推荐，立即查看。</p>
                  </div>
                </div>
              </el-carousel-item>
            </el-carousel>
          </el-card>
        </el-main>
      </el-container>
    </div>

    <div class="Layer2">
      <el-container class="bottom-container">
        <el-main class="new-arrival">
          <el-card class="panel-card">
            <div class="panel-title">新品展示</div>
            <div class="card-grid">
              <BookCard 
                v-for="book in newBooks" 
                :key="book.id"
                :book="book"
              />
            </div>
          </el-card>
        </el-main>

        <el-aside width="260px" class="rank-aside">
          <el-card class="panel-card">
            <div class="panel-title">热度排行</div>
            <div class="rank-list">
              <div v-for="(book, index) in hotBooks" :key="book.id" class="rank-list-item">
                <span class="rank-index">{{ index + 1 }}</span>
                <div class="rank-content">
                  <div class="rank-name">{{ book.title }}</div>
                  <div class="rank-price">¥{{ book.price }}</div>
                </div>
              </div>
            </div>
          </el-card>
        </el-aside>
      </el-container>
    </div>
  </div>
</template>

<style scoped>
#el-sub-menu{
  border-radius: 12px; width:10%;
}

.Home {
  padding: 24px;
  background: #f4f7fb;
}

.Layer1,
.Layer2 {
  margin-bottom: 24px;
}

.top-container,
.bottom-container {
  background: transparent;
}

.category-aside,
.rank-aside {
  padding: 0;
}

.category-aside .panel-title,
.carousel-card .panel-title,
.panel-card .panel-title {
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

.carousel-main {
  padding-left: 20px;
}

.carousel-card {
  border-radius: 18px;
  box-shadow: 0 14px 34px rgba(38, 78, 118, 0.08);
}

.carousel-item {
  height: 240px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #70b8ff 0%, #8fd3ff 100%);
  border-radius: 14px;
  color: #fff;
}

.carousel-item-inner {
  text-align: center;
}

.carousel-item-inner h3 {
  margin: 0 0 8px;
  font-size: 28px;
}

.carousel-item-inner p {
  margin: 0;
  color: rgba(255, 255, 255, 0.9);
}

.new-arrival {
  padding-right: 20px;
}

.panel-card {
  border-radius: 18px;
  padding: 20px;
  background: #ffffff;
  box-shadow: 0 12px 28px rgba(38, 78, 118, 0.08);
}

.card-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 12px;
}

.book-card {
  display: flex;
  gap: 14px;
  padding: 16px;
  border-radius: 14px;
  background: #f9fbff;
  align-items: center;
}

.book-cover {
  width: 96px;
  height: 128px;
  border-radius: 12px;
  background: linear-gradient(135deg, #d3e9ff 0%, #b0d6ff 100%);
  display: flex;
  align-items: center;
  justify-content: center;
  color: #3b6bb4;
  font-weight: 700;
}

.book-info h4 {
  margin: 0 0 8px;
  font-size: 16px;
  color: #243447;
}

.book-info p {
  margin: 0;
  color: #6b7384;
}

.rank-list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.rank-list-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 14px;
  border-radius: 12px;
  background: #f7f9fe;
}

.rank-index {
  width: 32px;
  height: 32px;
  border-radius: 50%;
  background: #409eff;
  color: #fff;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-weight: 700;
}

.rank-content {
  flex: 1;
}

.rank-name {
  color: #2f3b52;
  font-weight: 500;
}

.rank-price {
  color: #e74c3c;
  font-weight: 700;
  margin-top: 4px;
}
</style>