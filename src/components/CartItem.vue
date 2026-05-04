<script setup>
import { UpdateCartItem } from '@/api/Cart';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
const router = useRouter();
const props = defineProps({
  item: {
    type: Object,
    required: true
  }
});

const emit = defineEmits(['UpdateCart']);


const handleViewDetail = () => {
  if (props.item.bookId) {
    router.push(`/book/${props.item.bookId}`);
  } else {
    console.error('书籍ID不存在', props.item);
  }
};


const increaseQuantity = () => {
UpdateCartItem(props.item.bookId,props.item.quantity + 1 ).then(res => {
    console.log('更新购物车成功', res.data);
  // console.log('增加数量成功', props.item.quantity);
    emit('UpdateCart');
}).catch(err => {
    console.log('更新购物车失败', err);
});
};

const decreaseQuantity = () => {
UpdateCartItem(props.item.bookId,props.item.quantity - 1 ).then(res => {
    console.log('更新购物车成功', res.data);
    // console.log('减少数量成功', props.item.quantity);
    emit('UpdateCart');
}).catch(err => {
    console.log('更新购物车失败', err);
});
};
</script>

<template>
  <el-card :body-style="{ padding: '20px' }" class="cart-item">
    <div class="item-content">
      <div class="item-image">
        <img :src="item.image" alt="书籍封面" style="width: 80px; height: 100px; object-fit: cover;" />
      </div>
      <div class="item-details" @click="handleViewDetail" style="cursor: pointer;">
        <h3>{{ item.booktitle }}</h3>
        <p>作者: {{ item.author }}</p>
        <p>价格: {{ item.bookPrice }} 元</p>
      </div>
      <div class="quantity-controls">
        <el-button @click="decreaseQuantity" size="small" icon="Minus">-</el-button>
        <span class="quantity">{{ item.quantity }}</span>
        <el-button @click="increaseQuantity" size="small" icon="Plus">+</el-button>
      </div>
      <div class="item-actions">
        <el-button type="danger" size="small" icon="Delete">删除</el-button>
      </div>
    </div>
  </el-card>
</template>

<style scoped>
.cart-item {
  margin-bottom: 15px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.item-content {
  display: flex;
  align-items: center;
  gap: 15px;
}

.item-image img {
  border-radius: 4px;
}

.item-details {
  flex: 1;
}

.item-details h3 {
  margin: 0 0 5px 0;
  font-size: 18px;
  color: #333;
}

.item-details p {
  margin: 0;
  color: #666;
}

.quantity-controls {
  display: flex;
  align-items: center;
  gap: 10px;
}

.quantity {
  min-width: 30px;
  text-align: center;
  font-weight: bold;
}

.item-actions {
  display: flex;
  align-items: center;
}
</style>
