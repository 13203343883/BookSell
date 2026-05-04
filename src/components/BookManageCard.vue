<script setup>
import { el } from 'element-plus/es/locale/index.mjs';
import { ref } from 'vue';

import { useRouter } from 'vue-router';

const router = useRouter();

const props = defineProps({
  book: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['edit', 'delete']);

// 查看详情
const handleViewDetail = () => {
  if (props.book.bookId) {
    router.push(`/book/${props.book.bookId}`);
  } else {
    console.error('书籍ID不存在', props.book);
  }
};

const showEditDialog = ref(false);
const editForm = ref({
  title: props.book.title,
  author: props.book.author,
  price: props.book.price,
  stock: props.book.stock,
  categoryID: props.book.categoryId,
  description: props.book.description,
  image: props.book.image
});

const handleEdit = () => {
  showEditDialog.value = true;
};

const handleDelete = () => {
  emit('delete', props.book.bookId);
};

const submitEdit = () => {
  emit('edit', { id: props.book.bookId, ...editForm.value });
  showEditDialog.value = false;
};
</script>

<template>
<div class="BookManageCard">
  <el-card class="box-card">
    <div class="card-content">
      <div class="book-image">
        <img :src="props.book.image" alt="Book Cover" class="book-cover" @click="handleViewDetail" />
      </div>
      <div class="book-details">
        <h3>{{ props.book.title }}</h3>
        <p>作者: {{ props.book.author }}</p>
        <p>价格: {{ props.book.price }} 元</p>
        <p>库存: {{ props.book.stock }}</p>
      </div>
      <div class="card-actions">
        <el-button type="primary" size="small" @click="handleEdit">编辑</el-button>
        <el-button type="danger" size="small" @click="handleDelete">删除</el-button>
      </div>
    </div>
  </el-card>

  <!-- 编辑对话框 -->
  <el-dialog v-model="showEditDialog" title="编辑书籍" width="50%">
    <el-form :model="editForm" label-width="100px">
      <el-form-item label="书籍标题">
        <el-input v-model="editForm.title" placeholder="请输入书籍标题" />
      </el-form-item>
      <el-form-item label="作者">
        <el-input v-model="editForm.author" placeholder="请输入作者名称" />
      </el-form-item>
      <el-form-item label="价格">
        <el-input v-model.number="editForm.price" type="number" placeholder="请输入价格" />
      </el-form-item>
      <el-form-item label="库存">
        <el-input v-model.number="editForm.stock" type="number" placeholder="请输入库存数量" />
      </el-form-item>
      <el-form-item label="分类ID">
        <el-input v-model.number="editForm.categoryID" type="number" placeholder="请输入分类ID" />
      </el-form-item>
      <el-form-item label="描述">
        <el-input v-model="editForm.description" type="textarea" rows="3" placeholder="请输入书籍描述" />
      </el-form-item>
      <el-form-item label="图片">
        <el-input v-model="editForm.image" placeholder="请输入图片URL" />
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="showEditDialog = false">取消</el-button>
      <el-button type="primary" @click="submitEdit">提交</el-button>
    </template>
  </el-dialog>
</div>
</template>

<style scoped>
.BookManageCard {
  margin-bottom: 15px;

}

.box-card {
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  height: 150px; /* 固定高度 */
  display: flex;
  align-items: center;
}

.card-content {
  display: flex;
  align-items: center;
  gap: 15px;
  width: 100%;
}

.book-image {
  flex-shrink: 0;
}

.book-cover {
  width: 80px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
}

.book-details {
  flex: 1;
}

.book-details h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
  color: #333;
}

.book-details p {
  margin: 0;
  color: #666;
}

.card-actions {
  display: flex;
  flex-direction: column;
  gap: 5px;
}
</style>