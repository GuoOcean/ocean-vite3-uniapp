# 全局 UI 状态管理指南

## 概述

本项目将全局 UI 相关的状态管理（Loading、Toast、Message）从 composables 中抽离到独立的 Pinia store 模块中，提供更好的状态管理和代码组织。

## 文件结构

```
src/
├── store/modules/
│   ├── globalLoading.js    # 全局加载状态管理
│   ├── globalToast.js      # 全局提示状态管理
│   └── globalMessage.js    # 全局消息框状态管理
└── composables/
    ├── useGlobalLoading.js  # 加载功能组合式 API
    ├── useGlobalToast.js    # 提示功能组合式 API
    └── useGlobalMessage.js  # 消息框功能组合式 API
```

## 使用方式

### 方式 1：使用组合式 API（推荐）

```javascript
// 在组件中使用
import { useGlobalLoading, useGlobalToast, useGlobalMessage } from '@/composables'

export default {
  setup() {
    const loading = useGlobalLoading()
    const toast = useGlobalToast()
    const message = useGlobalMessage()

    const handleAction = async () => {
      // 显示加载
      loading.show('加载中...')
      
      try {
        await someAsyncOperation()
        toast.success('操作成功')
      } catch (error) {
        toast.error('操作失败')
      } finally {
        loading.close()
      }
    }

    return {
      handleAction
    }
  }
}
```

### 方式 2：直接使用 Store

```javascript
// 直接使用 store
import { useGlobalLoadingStore, useGlobalToastStore, useGlobalMessageStore } from '@/store/modules'

export default {
  setup() {
    const loadingStore = useGlobalLoadingStore()
    const toastStore = useGlobalToastStore()
    const messageStore = useGlobalMessageStore()

    // 使用 store 方法
    loadingStore.loading('加载中...')
    toastStore.success('成功')
    messageStore.alert('提示')

    return {}
  }
}
```

## 功能详解

### 1. 全局加载 (GlobalLoading)

#### 状态
- `loadingOptions`: 加载选项配置
- `currentPage`: 当前页面路径
- `isLoading`: 是否正在加载

#### 方法
```javascript
const loading = useGlobalLoading()

// 显示加载
loading.show('加载中...')
loading.loading({
  msg: '数据加载中',
  duration: 3000
})

// 关闭加载
loading.close()
loading.hide()
```

### 2. 全局提示 (GlobalToast)

#### 状态
- `toastOptions`: 提示选项配置
- `currentPage`: 当前页面路径
- `isShowing`: 是否正在显示

#### 方法
```javascript
const toast = useGlobalToast()

// 基础提示
toast.show('普通提示')

// 不同类型的提示
toast.success('操作成功')
toast.error('操作失败')
toast.warning('警告信息')
toast.info('提示信息')

// 自定义选项
toast.show({
  msg: '自定义提示',
  duration: 3000,
  position: 'top'
})

// 关闭提示
toast.close()
```

### 3. 全局消息框 (GlobalMessage)

#### 状态
- `messageOptions`: 消息框选项配置
- `currentPage`: 当前页面路径
- `isShowing`: 是否正在显示

#### 方法
```javascript
const message = useGlobalMessage()

// 警告框（只有确认按钮）
message.alert('操作完成')
message.alert({
  title: '提示',
  content: '操作已完成',
  success: () => console.log('确认')
})

// 确认框（确认和取消按钮）
message.confirm('确定要删除吗？')
message.confirm({
  title: '确认删除',
  content: '删除后无法恢复',
  success: () => console.log('确认删除'),
  fail: () => console.log('取消删除')
})

// 输入框
message.prompt('请输入名称')
message.prompt({
  title: '输入信息',
  placeholder: '请输入姓名',
  success: (res) => console.log('输入:', res.value),
  fail: () => console.log('取消')
})

// 关闭消息框
message.close()
```

## 在 Vue 模板中使用

```vue
<template>
  <div>
    <!-- 加载状态 -->
    <div v-if="loading.isLoading">加载中...</div>
    
    <!-- 提示状态 -->
    <div v-if="toast.isShowing">{{ toast.toastOptions.msg }}</div>
    
    <!-- 消息框状态 -->
    <div v-if="message.isShowing">消息框显示中</div>
    
    <button @click="handleTest">测试功能</button>
  </div>
</template>

<script setup>
import { useGlobalLoading, useGlobalToast, useGlobalMessage } from '@/composables'

const loading = useGlobalLoading()
const toast = useGlobalToast()
const message = useGlobalMessage()

const handleTest = () => {
  // 显示确认框
  message.confirm({
    title: '确认操作',
    content: '确定要执行此操作吗？',
    success: async () => {
      // 显示加载
      loading.show('处理中...')
      
      try {
        // 模拟异步操作
        await new Promise(resolve => setTimeout(resolve, 2000))
        toast.success('操作成功')
      } catch (error) {
        toast.error('操作失败')
      } finally {
        loading.close()
      }
    },
    fail: () => {
      toast.info('已取消操作')
    }
  })
}
</script>
```

## 高级用法

### 1. 页面跟踪

所有的 UI 状态都会记录当前页面路径，便于调试和状态管理：

```javascript
const toast = useGlobalToast()
console.log(toast.currentPage) // 当前页面路径
```

### 2. 状态监听

```javascript
import { watch } from 'vue'

const loading = useGlobalLoading()

// 监听加载状态变化
watch(() => loading.isLoading, (isLoading) => {
  console.log('加载状态变化:', isLoading)
})
```

### 3. 全局配置

可以在应用启动时进行全局配置：

```javascript
// main.js
import { useGlobalToastStore } from '@/store/modules/globalToast'

const app = createApp(App)

// 配置默认选项
const toastStore = useGlobalToastStore()
// 可以在这里设置全局默认配置

app.mount('#app')
```

## 迁移指南

### 从旧版本迁移

如果您之前直接使用 store，现在推荐使用组合式 API：

```javascript
// 旧写法
import { useGlobalToast } from '@/composables/useGlobalToast'
const toastStore = useGlobalToast()
toastStore.success('成功')

// 新写法（推荐）
import { useGlobalToast } from '@/composables/useGlobalToast'
const toast = useGlobalToast()
toast.success('成功')

// 或者直接使用 store
import { useGlobalToastStore } from '@/store/modules/globalToast'
const toastStore = useGlobalToastStore()
toastStore.success('成功')
```

## 最佳实践

### 1. 统一错误处理

```javascript
// utils/errorHandler.js
import { useGlobalToast } from '@/composables/useGlobalToast'

export function handleApiError(error) {
  const toast = useGlobalToast()
  
  if (error.response) {
    toast.error(`请求失败: ${error.response.status}`)
  } else if (error.request) {
    toast.error('网络连接失败')
  } else {
    toast.error('请求配置错误')
  }
}
```

### 2. 加载状态管理

```javascript
// composables/useAsyncOperation.js
import { useGlobalLoading, useGlobalToast } from '@/composables'

export function useAsyncOperation() {
  const loading = useGlobalLoading()
  const toast = useGlobalToast()

  const execute = async (operation, loadingText = '处理中...') => {
    loading.show(loadingText)
    
    try {
      const result = await operation()
      toast.success('操作成功')
      return result
    } catch (error) {
      toast.error('操作失败')
      throw error
    } finally {
      loading.close()
    }
  }

  return { execute }
}
```

### 3. 确认操作封装

```javascript
// composables/useConfirm.js
import { useGlobalMessage } from '@/composables/useGlobalMessage'

export function useConfirm() {
  const message = useGlobalMessage()

  const confirm = (options) => {
    return new Promise((resolve, reject) => {
      message.confirm({
        ...options,
        success: resolve,
        fail: reject
      })
    })
  }

  return { confirm }
}

// 使用
const { confirm } = useConfirm()

const handleDelete = async () => {
  try {
    await confirm({
      title: '确认删除',
      content: '删除后无法恢复，确定要删除吗？'
    })
    
    // 用户确认后的操作
    await deleteItem()
  } catch {
    // 用户取消
    console.log('用户取消删除')
  }
}
```

## 注意事项

1. **兼容性**: 保持了向后兼容，旧的使用方式仍然有效
2. **性能**: 使用 computed 包装状态，确保响应式更新
3. **类型安全**: 添加了详细的 JSDoc 注释，便于开发时的类型提示
4. **状态隔离**: 每个功能模块独立管理，避免状态污染

## 相关文档

- [Pinia 官方文档](https://pinia.vuejs.org/)
- [Vue 3 Composition API](https://vuejs.org/guide/extras/composition-api-faq.html)
- [WotDesign 组件库](https://wot-design-uni.netlify.app/)
