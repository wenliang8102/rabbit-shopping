import axios from 'axios';
import { ElMessage } from 'element-plus'
import {useUserStore} from "@/stores/userStore.js";
import 'element-plus/theme-chalk/el-message.css'
import router from "@/router/index.js";

const httpInstance= axios.create({
  baseURL: 'http://pcapi-xiaotuxian-front-devtest.itheima.net',
  timeout: 20000,
})

httpInstance.interceptors.request.use(config => {
    const userStore = useUserStore()
    // 2. 按照后端的要求拼接token数据
    const token = userStore.userInfo.token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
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
    if(err.response.status===401){
      const userStore = useUserStore()
      userStore.clearUserInfo()
      // 跳转到登录页
      router.push('/login')
    }
    return Promise.reject(err);
  }
);

export default httpInstance

