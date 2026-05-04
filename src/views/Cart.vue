<script setup>
import { onMounted, ref } from 'vue'
import { GetCart } from '@/api/Cart.js'
import { ElMessage } from 'element-plus'
import CartItem from '@/components/CartItem.vue'
import orderApi from '@/api/Order.js'

const cartItems = ref([])
const cartInfo = ref(null)  // 保存完整的购物车信息

// 结算对话框
const showCheckoutDialog = ref(false)
const orderForm = ref({
  address: '',
  contactPhone: ''
})
const submitting = ref(false)

//这里是getcart返回的数据格式
// {
//     "cartId": 2,
//     "items": [
//         {
//             "bookId": 3,
//             "bookTitle": "钢铁是怎样炼成的",
//             "bookPrice": 122,
//             "image": "",
//             "quantity": 1,
//             "subtotal": 122
//         },
//         {
//             "bookId": 2,
//             "bookTitle": "三体",
//             "bookPrice": 68,
//             "image": "/images/books/santi.jpg",
//             "quantity": 7,
//             "subtotal": 476
//         }
//     ],
//     "totalPrice": 598
// }



// 获取购物车数据
const fetchCart = async () => {
  try {
    const res = await GetCart()
    console.log('购物车数据:', res)
    
    // 假设 res 是 { data: { cartId, items, totalPrice } }
    cartItems.value = res.items || []
    cartInfo.value = {
      cartId: res.cartId,
      totalPrice: res.totalPrice
    }
    
    console.log('cartItems:', cartItems.value)
  } catch (error) {
    console.error('获取购物车失败', error)
    ElMessage.error('获取购物车失败')
  }
}

// 结算
const checkout = () => {
  if (cartItems.value.length === 0) {
    ElMessage.warning('购物车为空，无法结算')
    return
  }
  showCheckoutDialog.value = true
}

// 提交订单
const submitOrder = async () => {
  if (!orderForm.value.address.trim() || !orderForm.value.contactPhone.trim()) {
    ElMessage.warning('请填写完整的收货信息')
    return
  }

  submitting.value = true
  try {
    await orderApi.createOrder(orderForm.value)
    ElMessage.success('订单创建成功！')
    showCheckoutDialog.value = false
    // 重置表单
    orderForm.value = { address: '', contactPhone: '' }
    // 重新获取购物车（可能清空）
    fetchCart()
  } catch (error) {
    console.error('创建订单失败', error)
    ElMessage.error('创建订单失败，请重试')
  } finally {
    submitting.value = false
  }
}

onMounted(() => {
  fetchCart()
})
</script>

<template>
  <el-container>
    <el-header>
      <p>购物车</p>
    </el-header>

    <el-main>
      <div v-if="cartItems.length === 0" class="empty-cart">
        购物车是空的
      </div>
      <CartItem 
        v-else
        v-for="item in cartItems" 
        :key="item.bookId"  
        :item="item" 
        @UpdateCart="fetchCart"
      />
    </el-main>

    <el-footer>
      <div class="total-price" v-if="cartInfo">
        总计：¥{{ cartInfo.totalPrice }}
      </div>
      <el-button type="primary" @click="checkout" :disabled="cartItems.length === 0">结算</el-button>
    </el-footer>

    <!-- 结算对话框 -->
    <el-dialog v-model="showCheckoutDialog" title="确认订单" width="500px">
      <div class="checkout-summary">
        <h3>订单摘要</h3>
        <div class="order-items">
          <div v-for="item in cartItems" :key="item.bookId" class="order-item">
            <span>{{ item.bookTitle }} × {{ item.quantity }}</span>
            <span>¥{{ item.subtotal }}</span>
          </div>
        </div>
        <div class="order-total">
          <strong>总计：¥{{ cartInfo?.totalPrice }}</strong>
        </div>
      </div>

      <el-form :model="orderForm" label-width="100px" style="margin-top: 20px;">
        <el-form-item label="收货地址" required>
          <el-input
            v-model="orderForm.address"
            placeholder="请输入收货地址"
            type="textarea"
            rows="3"
          />
        </el-form-item>
        <el-form-item label="联系电话" required>
          <el-input
            v-model="orderForm.contactPhone"
            placeholder="请输入联系电话"
          />
        </el-form-item>
      </el-form>

      <template #footer>
        <el-button @click="showCheckoutDialog = false">取消</el-button>
        <el-button type="primary" @click="submitOrder" :loading="submitting">
          确认下单
        </el-button>
      </template>
    </el-dialog>
  </el-container>
</template>

<style scoped>
.el-header {
  background-color: #f5f7fa;
  text-align: center;
  line-height: 60px;
}

.el-footer {
  text-align: center;
  padding: 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.empty-cart {
  text-align: center;
  padding: 50px;
  color: #909399;
}

.total-price {
  font-size: 18px;
  font-weight: bold;
  color: #f56c6c;
}

.checkout-summary {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  padding: 16px;
  background-color: #fafafa;
}

.checkout-summary h3 {
  margin: 0 0 12px 0;
  color: #303133;
}

.order-items {
  margin-bottom: 12px;
}

.order-item {
  display: flex;
  justify-content: space-between;
  padding: 4px 0;
  border-bottom: 1px solid #f0f0f0;
}

.order-item:last-child {
  border-bottom: none;
}

.order-total {
  text-align: right;
  font-size: 16px;
  color: #f56c6c;
}
</style>