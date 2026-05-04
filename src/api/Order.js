import request from '@/utils/request';

/**
 * 订单相关接口
 */
const orderApi = {
  /**
   * 创建订单（从购物车下单）
   * @param {Object} data - 订单信息
   * @param {string} data.address - 收货地址
   * @param {string} data.contactPhone - 联系电话
   * @returns {Promise}
   */
  createOrder(data) {
    return request({
      url: '/Order',
      method: 'post',
      data
    });
  },

  /**
   * 获取我的订单列表
   * @returns {Promise}
   */
  getMyOrders() {
    return request({
      url: '/Order',
      method: 'get'
    });
  },

  /**
   * 获取订单详情
   * @param {number} orderId - 订单ID
   * @returns {Promise}
   */
  getOrderDetail(orderId) {
    return request({
      url: `/Order/${orderId}`,
      method: 'get'
    });
  },

  /**
   * 取消订单
   * @param {number} orderId - 订单ID
   * @returns {Promise}
   */
  cancelOrder(orderId) {
    return request({
      url: `/Order/${orderId}/cancel`,
      method: 'put'
    });
  },

  PayOrder(orderId) {
    return request({
      url: `/Order/${orderId}/pay`,
      method: 'put'
    });
  },


  /**
   * 【管理员】获取所有订单
   * @returns {Promise}
   */
  getAllOrders() {
    return request({
      url: '/Order/admin/all',
      method: 'get'
    });
  },

  /**
   * 【管理员】更新订单状态
   * @param {number} orderId - 订单ID
   * @param {string} status - 状态：Paid, Shipped, Completed
   * @returns {Promise}
   */
  updateOrderStatus(orderId, status) {
    return request({
      url: `/Order/admin/${orderId}/status`,
      method: 'put',
      data: { status }
    });
  }
};




export default orderApi;