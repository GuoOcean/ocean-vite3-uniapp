# Vite 配置文件说明

## 📋 配置概览

本项目的 `vite.config.js` 是一个完整的 UniApp 商城项目构建配置，支持多端开发（H5、小程序、App）。

## 🔧 主要功能

### 1. 智能构建
- ✅ 开发环境：快速热更新，不压缩代码
- ✅ 生产环境：代码压缩、移除 console、优化体积
- ✅ 源码映射：可配置的 sourcemap 生成

### 2. 路径别名
```javascript
'@'     → './src'                    // 源码目录
'@root' → './'                       // 项目根目录  
'@img'  → './src/static/images'      // 图片资源
```

### 3. 自动化功能
- 🚀 **组件自动导入**: 无需手动 import 组件
- 🚀 **API 自动导入**: Vue、UniApp、Pinia API 自动可用
- 🚀 **路由自动生成**: 基于文件系统生成路由
- 🚀 **布局系统**: 自动处理页面布局

### 4. 开发体验
- 🔥 热模块替换 (HMR)
- 🔥 代理服务器（解决跨域）
- 🔥 原子化 CSS (UnoCSS)
- 🔥 SCSS 预处理器

## 📦 核心插件

| 插件 | 功能 | 说明 |
|------|------|------|
| `@dcloudio/vite-plugin-uni` | UniApp 核心 | 提供 UniApp 框架支持 |
| `unplugin-auto-import` | API 自动导入 | 自动导入 Vue、UniApp API |
| `unplugin-uni-router` | 路由生成 | 基于文件系统生成路由 |
| `@uni-helper/vite-plugin-uni-components` | 组件导入 | 自动导入组件 |
| `@uni-helper/vite-plugin-uni-layouts` | 布局系统 | 页面布局管理 |
| `unocss` | 原子化 CSS | 即时的原子化 CSS |

## 🌍 环境变量

在 `.env` 文件中配置：

```bash
# API 配置
VITE_APP_API_BASEURL=https://api.example.com
VITE_APP_PROXY=true
VITE_APP_PROXY_PREFIX=/api

# 构建配置
VITE_DELETE_CONSOLE=true
VITE_SHOW_SOURCEMAP=false
```

## 🚀 快速开始

### 开发环境
```bash
npm run dev
```

### 生产构建
```bash
npm run build
```

### 预览构建结果
```bash
npm run preview
```

## 💡 使用技巧

### 1. 导入文件
```javascript
// 使用别名导入
import MyComponent from '@/components/MyComponent.vue'
import utils from '@/utils/index.js'
import logo from '@img/logo.png'
```

### 2. 自动导入的 API
```javascript
// 无需 import，直接使用
const count = ref(0)           // Vue 3
const store = useStore()       // Pinia
uni.showToast({ title: 'Hello' }) // UniApp
```

### 3. 组件自动导入
```vue
<template>
  <!-- 无需 import，直接使用 -->
  <MyComponent />
  <nut-button>按钮</nut-button>
</template>
```

## ⚠️ 注意事项

1. **代理配置**: 仅在 H5 端生效，小程序需要配置合法域名
2. **环境变量**: 必须以 `VITE_` 开头才能在客户端使用
3. **路径别名**: 在模板中使用别名时注意平台兼容性
4. **插件顺序**: 不要随意调整插件加载顺序

## 🔍 故障排除

### 代理不生效
- 检查 `VITE_APP_PROXY` 是否为字符串 `"true"`
- 确认 `VITE_APP_PROXY_PREFIX` 和 `VITE_APP_API_BASEURL` 配置正确

### 组件导入失败
- 确认组件文件名符合 PascalCase 命名规范
- 检查组件是否在正确的目录下

### 热更新不生效
- 检查文件是否在 `watch.exclude` 列表中
- 重启开发服务器

## 📚 相关文档

- [Vite 官方文档](https://vitejs.dev/)
- [UniApp 开发文档](https://uniapp.dcloud.net.cn/)
- [Vue 3 文档](https://vuejs.org/)
- [UnoCSS 文档](https://unocss.dev/)

---

> 💡 **提示**: 这个配置文件已经过优化，适合大多数 UniApp 项目。如需自定义，请参考详细文档。
