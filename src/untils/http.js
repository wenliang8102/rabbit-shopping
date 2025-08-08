import axios from 'axios';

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
    return Promise.reject(err);
  }
);

export default httpInstance
