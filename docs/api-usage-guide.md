# API 使用指南

## 概述

现在您的 `serviceHttps.js` 文件已经修复并可以正常使用。该文件提供了便捷的 HTTP 请求方法封装。

## 文件结构

```
src/api/
├── index.js              # API 统一入口
├── request.js            # 基础请求封装
├── service.js            # axios 实例配置
├── config/
│   └── serviceHttps.js   # HTTP 方法封装
└── modules/
    └── user.js           # 用户相关 API（示例）
```

## 使用方式

### 方式 1：直接使用 HTTP 方法

```javascript
// 导入 HTTP 方法
import { get, post, put, del } from '@/api/config/serviceHttps'

// 或者从统一入口导入
import { get, post, put, del } from '@/api'

// 使用示例
const fetchUsers = async () => {
  try {
    const users = await get('/api/users', { page: 1, size: 10 })
    console.log(users)
  } catch (error) {
    console.error('获取用户列表失败:', error)
  }
}

const createUser = async (userData) => {
  try {
    const result = await post('/api/users', userData)
    console.log('创建成功:', result)
  } catch (error) {
    console.error('创建用户失败:', error)
  }
}
```

### 方式 2：使用封装的 API 模块

```javascript
// 导入特定的 API 模块
import { userApi } from '@/api/modules/user'

// 或者使用 useRequest 获取所有 API
import { useRequest } from '@/api'
const apis = useRequest()

// 使用示例
const handleLogin = async () => {
  try {
    const result = await userApi.login({
      username: 'admin',
      password: '123456'
    })
    console.log('登录成功:', result)
  } catch (error) {
    console.error('登录失败:', error)
  }
}
```

### 方式 3：在 Vue 组件中使用

```vue
<template>
  <div>
    <div v-for="user in userList" :key="user.id">
      {{ user.name }}
    </div>
    <button @click="loadUsers">加载用户</button>
    <button @click="handleCreateUser">创建用户</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { get, post } from '@/api'
// 或者使用封装的 API
import { userApi } from '@/api/modules/user'

const userList = ref([])

// 方法 1：直接使用 HTTP 方法
const loadUsers = async () => {
  try {
    const result = await get('/api/users', {
      page: 1,
      size: 10
    })
    userList.value = result.data || result
  } catch (error) {
    uni.showToast({
      title: '加载失败',
      icon: 'error'
    })
  }
}

// 方法 2：使用封装的 API
const handleCreateUser = async () => {
  try {
    await userApi.createUser({
      name: '新用户',
      email: 'user@example.com'
    })
    uni.showToast({
      title: '创建成功',
      icon: 'success'
    })
    loadUsers() // 重新加载列表
  } catch (error) {
    uni.showToast({
      title: '创建失败',
      icon: 'error'
    })
  }
}
</script>
```

## HTTP 方法说明

### get(url, params, config)

```javascript
// 基础用法
get('/api/users')

// 带查询参数
get('/api/users', { page: 1, size: 10 })

// 带额外配置
get('/api/users', { page: 1 }, {
  timeout: 5000,
  headers: { 'Custom-Header': 'value' }
})
```

### post(url, data, config)

```javascript
// 基础用法
post('/api/users', {
  name: '张三',
  email: 'zhangsan@example.com'
})

// 带额外配置
post('/api/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' }
})
```

### put(url, data, config)

```javascript
// 更新用户信息
put('/api/users/1', {
  name: '李四',
  email: 'lisi@example.com'
})
```

### del(url, data, config)

```javascript
// 删除单个用户
del('/api/users/1')

// 批量删除
del('/api/users/batch', {
  ids: [1, 2, 3]
})
```

## 创建新的 API 模块

### 1. 创建模块文件

在 `src/api/modules/` 目录下创建新的 API 模块：

```javascript
// src/api/modules/product.js
import { get, post, put, del } from '@/api/config/serviceHttps'

export const productApi = {
  // 获取商品列表
  getProductList: (params) => get('/api/products', params),
  
  // 获取商品详情
  getProductDetail: (id) => get(`/api/products/${id}`),
  
  // 创建商品
  createProduct: (data) => post('/api/products', data),
  
  // 更新商品
  updateProduct: (id, data) => put(`/api/products/${id}`, data),
  
  // 删除商品
  deleteProduct: (id) => del(`/api/products/${id}`)
}

export default productApi
```

### 2. 自动导入

创建的模块会自动被 `src/api/index.js` 导入，可以通过以下方式使用：

```javascript
// 方式 1：直接导入
import { productApi } from '@/api/modules/product'

// 方式 2：通过 useRequest
import { useRequest } from '@/api'
const apis = useRequest()
apis.getProductList()
```

## 错误处理

### 全局错误处理

错误处理在 `src/api/service.js` 中统一配置，包括：

- HTTP 状态码错误
- 业务状态码错误
- 网络错误
- 超时错误

### 局部错误处理

```javascript
const handleApiCall = async () => {
  try {
    const result = await get('/api/data')
    // 处理成功结果
  } catch (error) {
    // 处理错误
    if (error.response) {
      // 服务器响应错误
      console.error('服务器错误:', error.response.status)
    } else if (error.request) {
      // 网络错误
      console.error('网络错误')
    } else {
      // 其他错误
      console.error('请求配置错误')
    }
  }
}
```

## 最佳实践

### 1. 模块化组织

- 按业务模块划分 API 文件
- 使用统一的命名规范
- 添加详细的 JSDoc 注释

### 2. 错误处理

- 在组件中进行具体的错误处理
- 使用 uni.showToast 显示用户友好的错误信息
- 记录详细的错误日志

### 3. 类型安全

- 为 API 参数和返回值添加 JSDoc 类型注释
- 使用 TypeScript 时定义接口类型

### 4. 性能优化

- 合理使用请求缓存
- 避免重复请求
- 使用防抖和节流

## 常见问题

### Q: 如何添加请求拦截器？

A: 在 `src/api/service.js` 中的请求拦截器中添加逻辑。

### Q: 如何处理文件上传？

A: 使用 FormData 和正确的 Content-Type：

```javascript
const uploadFile = (file) => {
  const formData = new FormData()
  formData.append('file', file)
  
  return post('/api/upload', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  })
}
```

### Q: 如何取消请求？

A: 使用 axios 的 CancelToken 功能（需要在 service.js 中配置）。
