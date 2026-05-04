import axios from "axios";
import { ElMessage } from "element-plus";

const request = axios.create({
    baseURL: "http://localhost:5106/api",
    timeout: 5000,
    headers: {
        "Content-Type": "application/json"
    }
});
// 请求拦截器：自动带 token
request.interceptors.request.use(
    (config) => {
        // 从 localStorage 获取 token
        const token = localStorage.getItem("token");
        if (token) {
            // 加到请求头
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);


request.interceptors.response.use(
    (response) => {

        return response.data;
    },
    (error) => {
       
        if (error.response) {
            const { status } = error.response;
            switch (status) {
                case 401:
                    // 未登录：清空 token，跳转登录页
                    localStorage.removeItem("token");
                    ElMessage.error("登录已过期，请重新登录");
                    // 跳转到登录页（需要引入 router）
                    // router.push("/login");
                    break;
                case 403:
                    ElMessage.error("没有权限访问");
                    break;
                case 404:
                    ElMessage.error("请求的资源不存在");
                    break;
                case 500:
                    ElMessage.error("服务器错误，请稍后再试");
                    break;
                default:
                    ElMessage.error(error.response.data?.message || "请求失败");
            }
        } else if (error.request) {
            // 请求发出但没有收到响应（网络问题）
            ElMessage.error("网络连接失败，请检查网络");
        } else {
            // 其他错误
            ElMessage.error("请求配置错误");
        }
        return Promise.reject(error);
    }
);

export default request;