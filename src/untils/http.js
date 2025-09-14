import axios from 'axios';
import { ElMessage } from 'element-plus'
import 'element-plus/theme-chalk/el-message.css'

const httpInstance= axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 5000,
})

httpInstance.interceptors.request.use(
  config => {
    return config;
  },
  error => Promise.reject(error)
);

// 响应拦截器
httpInstance.interceptors.response.use(
  res => res.data, // 直接返回数据部分
  err => {
    ElMessage({
      type: 'warning',
      message: err.response.data.message,
      duration: 1500,
      center: true
    })
    return Promise.reject(err);
  }
);

export default httpInstance
