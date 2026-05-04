<script setup>
import { ref, onMounted, computed } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useUserStore } from '@/stores/UserStore';
import orderApi from '@/api/Order.js';
import OrderItem from '@/components/OrderItem.vue';

const userStore = useUserStore();
const orders = ref([]);
const loading = ref(false);
const showDetailDialog = ref(false);
const currentOrder = ref(null);

// 判断是否为管理员
const isAdmin = computed(() => userStore.userInfo?.role === 'Admin');

// 获取订单列表
const fetchOrders = async () => {
  loading.value = true;
  try {
    const res = isAdmin.value ? await orderApi.getAllOrders() : await orderApi.getMyOrders();
    orders.value = res || [];
    console.log('订单列表:', orders.value);
  } catch (error) {
    console.error('获取订单列表失败', error);
    ElMessage.error('获取订单列表失败');
  } finally {
    loading.value = false;
  }
};

// 查看订单详情
const viewOrderDetail = async (orderId) => {
  try {
    const res = await orderApi.getOrderDetail(orderId);
    currentOrder.value = res.data || res;  // 兼容返回格式
    showDetailDialog.value = true;
  } catch (error) {
    console.error('获取订单详情失败', error);
    ElMessage.error('获取订单详情失败');
  }
};

// 取消订单
const cancelOrder = async (orderId) => {
  try {
    await ElMessageBox.confirm('确定要取消这个订单吗？', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    });
    await orderApi.cancelOrder(orderId);
    ElMessage.success('订单已取消');
    fetchOrders();
  } catch (error) {
    if (error !== 'cancel') {
      console.error('取消订单失败', error);
      ElMessage.error('取消订单失败');
    }
  }
};

// 更新订单状态（管理员）
const updateOrderStatus = async (orderId, newStatus) => {
  try {
    await orderApi.updateOrderStatus(orderId, newStatus);
    ElMessage.success('订单状态已更新');
    fetchOrders();
  } catch (error) {
    console.error('更新订单状态失败', error);
    ElMessage.error('更新订单状态失败');
  }
};

// 获取状态标签类型（用于 el-tag）
const getStatusType = (status) => {
  const typeMap = {
    Pending: 'warning',
    Paid: 'success',
    Shipped: 'info',
    Completed: 'success',
    Cancelled: 'danger'
  };
  return typeMap[status] || 'info';
};

// 状态映射
const statusMap = {
  Pending: '待支付',
  Paid: '已支付',
  Shipped: '已发货',
  Completed: '已完成',
  Cancelled: '已取消'
};

const statusOptions = [
  { label: '待支付', value: 'Pending' },
  { label: '已支付', value: 'Paid' },
  { label: '已发货', value: 'Shipped' },
  { label: '已完成', value: 'Completed' },
  { label: '已取消', value: 'Cancelled' }
];

// 支付方法
const payOrder = async (orderId) => {
  try {
    await orderApi.PayOrder(orderId);
    ElMessage.success('支付成功');
    fetchOrders();
  } catch (error) {
    ElMessage.error('支付失败');
  }
};

onMounted(() => {
  fetchOrders();
});
</script>

<template>
  <div class="orders-container">
    <div class="page-header">
      <h2>{{ isAdmin ? '订单管理' : '我的订单' }}</h2>
    </div>

    <div v-loading="loading" class="orders-content">
      <el-empty v-if="!loading && orders.length === 0" description="暂无订单" />

      <div v-else class="orders-list">
        <!-- 修复1：key 使用 order.orderId -->
        <el-card v-for="order in orders" :key="order.orderId" class="order-card" shadow="hover">
          <div class="order-header">
            <div class="order-info">
              <span class="order-id">订单号: {{ order.orderNumber }}</span>
              <!-- 修复2：使用 createDate 而不是 orderDate -->
              <span class="order-date">下单时间: {{ new Date(order.createDate).toLocaleString() }}</span>
            </div>
            <div class="order-status">
              <!-- 修复3：使用 state 而不是 status -->
              <el-tag :type="getStatusType(order.state)">{{ statusMap[order.state] || order.state }}</el-tag>
            </div>
          </div>

          <!-- 修复4：订单列表没有 items，暂时不显示，或者显示提示 -->
          <div class="order-items">
            <div v-if="!order.items || order.items.length === 0" class="order-items-placeholder">
              <el-text type="info">点击"查看详情"查看商品列表</el-text>
            </div>
            <OrderItem 
              v-else
              v-for="item in order.items" 
              :key="item.bookId" 
              :orderItem="item" 
            />
          </div>

          <div class="order-footer">
            <div class="order-total">
              <!-- 修复5：使用 total 而不是 totalAmount -->
              总价: <span class="total-price">{{ order.total }} 元</span>
            </div>
            <div class="order-actions">
              <el-button size="small" @click="viewOrderDetail(order.orderId)">查看详情</el-button>
              <el-button
                v-if="!isAdmin && order.state === 'Pending'"
                size="small"
                type="danger"
                @click="cancelOrder(order.orderId)"
              >
                取消订单
              </el-button>
              <el-button
                v-if="!isAdmin && order.state === 'Pending'"
                size="small"
                type="primary"
                @click="payOrder(order.orderId)"
              >
                支付
              </el-button>
              <el-select
                v-if="isAdmin"
                :model-value="order.state"
                size="small"
                @change="(val) => updateOrderStatus(order.orderId, val)"
                placeholder="更新状态"
                style="width: 120px; margin-left: 10px;"
              >
                <el-option
                  v-for="option in statusOptions"
                  :key="option.value"
                  :label="option.label"
                  :value="option.value"
                />
              </el-select>
            </div>
          </div>
        </el-card>
      </div>
    </div>

    <!-- 订单详情对话框 -->
    <el-dialog v-model="showDetailDialog" title="订单详情" width="600px">
      <div v-if="currentOrder" class="order-detail">
        <div class="detail-section">
          <h3>订单信息</h3>
          <p>订单号: {{ currentOrder.orderNumber }}</p>
          <p>下单时间: {{ new Date(currentOrder.createDate || currentOrder.orderDate).toLocaleString() }}</p>
          <p>状态: {{ statusMap[currentOrder.state || currentOrder.status] || currentOrder.state }}</p>
          <p>收货地址: {{ currentOrder.address }}</p>
          <p>收货人: {{ currentOrder.userName }}</p>
          <p>联系电话: {{ currentOrder.contactPhone }}</p>
        </div>

        <div class="detail-section">
          <h3>商品列表</h3>
          <div v-if="!currentOrder.items || currentOrder.items.length === 0" class="empty-items">
            <el-text type="info">暂无商品信息</el-text>
          </div>
          <div v-else v-for="item in currentOrder.items" :key="item.bookId" class="detail-item">
            <img :src="item.image" alt="书籍封面" class="detail-image" />
            <div class="detail-info">
              <h4>{{ item.bookTitle || item.title }}</h4>
              
              <p>数量: {{ item.quantity }}</p>
              <p>单价: {{ item.unitPrice }} 元</p>
              <p>小计: {{ item.subtotal }} 元</p>
            </div>
          </div>
        </div>

        <div class="detail-total">
          <strong>总价: {{ currentOrder.total || currentOrder.totalAmount }} 元</strong>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<style scoped>
.orders-container {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.page-header {
  margin-bottom: 24px;
}

.page-header h2 {
  color: #333;
}

.orders-content {
  min-height: 400px;
}

.orders-list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.order-card {
  border-radius: 8px;
}

.order-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.order-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.order-id {
  font-weight: bold;
  color: #333;
}

.order-date {
  color: #666;
  font-size: 14px;
}

.order-status {
  font-weight: bold;
}

.order-items {
  margin-bottom: 16px;
  min-height: 60px;
}

.order-items-placeholder {
  padding: 12px;
  text-align: center;
  background-color: #f5f5f5;
  border-radius: 4px;
}

.order-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 16px;
  padding-top: 16px;
  border-top: 1px solid #f0f0f0;
}

.order-total {
  font-size: 16px;
}

.total-price {
  color: #e74c3c;
  font-weight: bold;
  font-size: 18px;
}

.order-actions {
  display: flex;
  gap: 8px;
}

.order-detail {
  max-height: 600px;
  overflow-y: auto;
}

.detail-section {
  margin-bottom: 20px;
}

.detail-section h3 {
  margin-bottom: 10px;
  color: #333;
}

.detail-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 0;
  border-bottom: 1px solid #f0f0f0;
}

.detail-image {
  width: 80px;
  height: 100px;
  object-fit: cover;
  border-radius: 4px;
}

.detail-info h4 {
  margin: 0 0 4px 0;
}

.detail-info p {
  margin: 2px 0;
  font-size: 14px;
}

.detail-total {
  text-align: right;
  font-size: 18px;
  color: #e74c3c;
  margin-top: 20px;
}

.empty-items {
  text-align: center;
  padding: 20px;
}

@media (max-width: 768px) {
  .order-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 8px;
  }

  .order-footer {
    flex-direction: column;
    gap: 12px;
  }

  .order-actions {
    flex-wrap: wrap;
  }
}
</style>