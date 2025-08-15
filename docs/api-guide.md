# API 请求封装使用指南

## 概述

本项目基于 axios 和 UniApp 适配器构建了一套完整的 HTTP 请求封装，支持多端开发，提供统一的错误处理和响应格式化。

## 架构设计

```
src/api/
├── request.js    # 请求配置和封装
├── service.js    # axios 实例和拦截器
├── utils.js      # 工具函数
└── index.js      # API 接口定义
```

## 核心特性

### 🚀 多端兼容
- 使用 `@uni-helper/axios-adapter` 适配器
- 支持 H5、小程序、App 等多个平台
- 自动处理平台差异

### 🔒 统一认证
- 自动添加 token 到请求头
- Token 过期自动跳转登录
- 支持刷新 token 机制

### 📝 错误处理
- HTTP 状态码统一处理
- 业务状态码统一处理
- 友好的错误提示

### ⚙️ 请求配置
- 统一的基础配置
- 支持自定义配置覆盖
- 请求/响应拦截器

## 使用方法

### 基础用法

```javascript
import { request } from '@/api/request'

// GET 请求
const getUserList = async () => {
  try {
    const res = await request({
      url: '/api/users',
      method: 'GET',
      params: {
        page: 1,
        size: 10
      }
    })
    console.log(res)
  } catch (error) {
    console.error('请求失败:', error)
  }
}

// POST 请求
const createUser = async (userData) => {
  try {
    const res = await request({
      url: '/api/users',
      method: 'POST',
      data: userData
    })
    console.log('创建成功:', res)
  } catch (error) {
    console.error('创建失败:', error)
  }
}
```

### 封装 API 接口

推荐在 `src/api/` 目录下按模块创建 API 文件：

```javascript
// src/api/user.js
import { request } from './request'

export const userApi = {
  // 获取用户列表
  getUserList: (params) => request({
    url: '/api/users',
    method: 'GET',
    params
  }),

  // 获取用户详情
  getUserDetail: (id) => request({
    url: `/api/users/${id}`,
    method: 'GET'
  }),

  // 创建用户
  createUser: (data) => request({
    url: '/api/users',
    method: 'POST',
    data
  }),

  // 更新用户
  updateUser: (id, data) => request({
    url: `/api/users/${id}`,
    method: 'PUT',
    data
  }),

  // 删除用户
  deleteUser: (id) => request({
    url: `/api/users/${id}`,
    method: 'DELETE'
  })
}
```

### 在组件中使用

```vue
<template>
  <div>
    <div v-for="user in userList" :key="user.id">
      {{ user.name }}
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { userApi } from '@/api/user'

const userList = ref([])

const loadUsers = async () => {
  try {
    const res = await userApi.getUserList({
      page: 1,
      size: 10
    })
    userList.value = res.list
  } catch (error) {
    uni.showToast({
      title: '加载失败',
      icon: 'error'
    })
  }
}

onMounted(() => {
  loadUsers()
})
</script>
```

## 状态码处理

### 业务状态码

| 状态码 | 说明 | 处理方式 |
|--------|------|----------|
| 200 | 成功 | 返回数据 |
| 400 | 请求错误 | 显示错误信息 |
| 401 | 未授权 | 跳转登录页 |
| 400001004 | Token 过期 | 跳转登录页 |

### HTTP 状态码

| 状态码 | 说明 | 处理方式 |
|--------|------|----------|
| 200-299 | 成功 | 正常处理 |
| 400 | 请求错误 | 显示错误提示 |
| 401 | 未授权 | 跳转登录 |
| 403 | 权限不足 | 显示权限错误 |
| 404 | 资源不存在 | 显示 404 错误 |
| 500 | 服务器错误 | 显示服务器错误 |

## 配置说明

### 环境变量配置

在 `.env` 文件中配置：

```bash
# API 基础地址
VITE_APP_API_BASEURL=https://api.example.com

# 请求超时时间（毫秒）
VITE_APP_REQUEST_TIMEOUT=10000

# 默认内容类型
VITE_APP_CONTENT_TYPE=application/json
```

### 请求拦截器扩展

在 `service.js` 中的请求拦截器中添加 token：

```javascript
request.interceptors.request.use(
  (config) => {
    // 添加 token
    const userStore = useUserStore()
    if (userStore.token) {
      config.headers.Authorization = `Bearer ${userStore.token}`
    }
    
    // 显示加载提示
    uni.showLoading({
      title: '加载中...'
    })
    
    return config
  },
  (error) => {
    uni.hideLoading()
    return Promise.reject(error)
  }
)
```

## 最佳实践

### 1. 错误处理

```javascript
// 统一错误处理
const handleApiError = (error) => {
  if (error.response) {
    // 服务器响应错误
    const { status, data } = error.response
    uni.showToast({
      title: data.message || '请求失败',
      icon: 'error'
    })
  } else if (error.request) {
    // 网络错误
    uni.showToast({
      title: '网络连接失败',
      icon: 'error'
    })
  } else {
    // 其他错误
    uni.showToast({
      title: '请求配置错误',
      icon: 'error'
    })
  }
}
```

### 2. 加载状态管理

```javascript
const loading = ref(false)

const fetchData = async () => {
  loading.value = true
  try {
    const res = await userApi.getUserList()
    // 处理数据
  } catch (error) {
    handleApiError(error)
  } finally {
    loading.value = false
  }
}
```

### 3. 请求取消

```javascript
import { CancelToken } from 'axios'

const source = CancelToken.source()

const fetchData = async () => {
  try {
    const res = await request({
      url: '/api/data',
      cancelToken: source.token
    })
  } catch (error) {
    if (axios.isCancel(error)) {
      console.log('请求被取消')
    }
  }
}

// 取消请求
const cancelRequest = () => {
  source.cancel('用户取消请求')
}
```

## 注意事项

1. **平台差异**: 小程序环境下某些 HTTP 方法可能不支持
2. **跨域问题**: H5 端需要配置代理或后端 CORS
3. **证书问题**: App 端可能需要配置 SSL 证书
4. **请求频率**: 注意接口调用频率限制
5. **数据格式**: 确保请求数据格式与后端接口一致

## 相关文档

- [Axios 官方文档](https://axios-http.com/)
- [UniApp 网络请求](https://uniapp.dcloud.net.cn/api/request/request.html)
- [uni-helper/axios-adapter](https://github.com/uni-helper/axios-adapter)
