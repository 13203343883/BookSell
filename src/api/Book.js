import request from '@/utils/request'

// 获取书籍列表（支持分类筛选、关键词搜索、排序、分页）

/**
 * 获取图书列表（支持分页、筛选、排序）
 * @param {Object} options - 查询参数
 * @param {number} [options.categoryId] - 分类ID，可选
 * @param {string} [options.keyword] - 搜索关键词（标题或作者）
 * @param {string} [options.sortBy] - 排序方式：price, price_desc, favor, stock
 * @param {number} [options.page=1] - 页码
 * @param {number} [options.pageSize=12] - 每页数量
 * @returns {Promise<Object>} 返回分页结果，包含 total, page, pageSize, totalPages, items
 */
export const GetBooks = ({
    categoryId = null,
    keyword = '',
    sortBy = '',
    page = 1,
    pageSize = 12
} = {}) => {
    const params = {};
    if (categoryId) params.categoryId = categoryId;
    if (keyword) params.keyword = keyword;
    if (sortBy) params.sortBy = sortBy;
    params.page = page;
    params.pageSize = pageSize;
    
    return request.get("/Book", { params });
};

// 根据ID获取单本书籍（会自动增加热度）
export const GetBookById = (id) => {
    return request.get(`/Book/${id}`);
};

// 获取热门图书
export const GetTopBooks = (count = 10) => {
    return request.get(`/Book/top/${count}`);
};

// 获取最新图书
export const GetNewBooks = (count = 10) => {
    return request.get(`/Book/new/${count}`);
};

// 创建书籍
export const CreateBook = (data) => {
    return request.post("/Book", data);
};

// 删除书籍
export const DeleteBook = (id) => {
    return request.delete(`/Book/${id}`);
};

// 更新书籍
export const UpdateBook = (id, updates) => {
    return request.patch(`/Book/${id}`, updates);
};