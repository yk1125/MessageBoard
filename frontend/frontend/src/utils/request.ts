import axios from 'axios'
import { showToast } from 'vant'

const request = axios.create({
  baseURL: '/api',  // 使用相对路径，让 Vite 代理转发
  timeout: 10000,
})

// 请求拦截器
request.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
request.interceptors.response.use(
  (response) => {
    // 如果后端返回的数据有 success 和 data 字段，返回 data
    // 否则直接返回整个 response.data
    const res = response.data
    if (res && typeof res === 'object' && 'data' in res) {
      return res.data
    }
    return res
  },
  (error) => {
    const message = error.response?.data?.message || error.message || '请求失败'
    showToast(message)
    return Promise.reject(error)
  }
)

export default request
