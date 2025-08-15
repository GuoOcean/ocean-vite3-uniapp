# Vite 配置文件详解

## 概述

本文档详细解释了 UniApp 商城项目的 Vite 配置文件 (`vite.config.js`)，该配置文件是项目构建和开发的核心配置。

## 项目架构

这是一个基于以下技术栈的 UniApp 项目：
- **Vite** - 现代化的前端构建工具
- **UniApp** - 跨平台开发框架
- **Vue 3** - 渐进式 JavaScript 框架
- **Pinia** - Vue 状态管理库
- **UnoCSS** - 原子化 CSS 框架
- **NutUI** - 移动端 Vue 组件库

## 配置文件结构

### 1. 依赖导入

```javascript
// 核心依赖
import { defineConfig, loadEnv } from 'vite'
import path from 'node:path'

// UniApp 相关插件
import uni from '@dcloudio/vite-plugin-uni'
import UniRouter from 'unplugin-uni-router/vite'
import UniManifest from '@uni-helper/vite-plugin-uni-manifest'
import UniLayouts from '@uni-helper/vite-plugin-uni-layouts'
import UniComponents from '@uni-helper/vite-plugin-uni-components'

// 开发效率插件
import AutoImport from 'unplugin-auto-import/vite'
import UnoCSS from 'unocss/vite'
```

### 2. 环境变量配置

项目使用以下环境变量：

| 变量名 | 说明 | 示例值 |
|--------|------|--------|
| `VITE_APP_API_BASEURL` | API 基础地址 | `https://api.example.com` |
| `VITE_APP_PROXY` | 是否启用代理 | `true` |
| `VITE_APP_PROXY_PREFIX` | 代理前缀 | `/api` |
| `VITE_DELETE_CONSOLE` | 生产环境是否删除 console | `true` |
| `VITE_SHOW_SOURCEMAP` | 是否生成 sourcemap | `false` |

### 3. 构建配置 (build)

#### 开发模式特殊处理
```javascript
// 解决 Windows 下开发模式控制台提示崩溃的问题
...(isDevelopment ? {
  watch: {
    exclude: ['node_modules/**', '/__uno.css']
  }
} : {})
```

#### 代码压缩配置
- **开发环境**: 不压缩代码，便于调试
- **生产环境**: 使用 Terser 压缩，移除 console 和 debugger

#### Sourcemap 配置
根据环境变量 `VITE_SHOW_SOURCEMAP` 决定是否生成源码映射文件。

### 4. 路径别名配置 (resolve.alias)

| 别名 | 实际路径 | 用途 |
|------|----------|------|
| `@` | `./src` | 源码目录 |
| `@root` | `./` | 项目根目录 |
| `@img` | `./src/static/images` | 图片资源目录 |

使用示例：
```javascript
import MyComponent from '@/components/MyComponent.vue'
import logo from '@img/logo.png'
```

### 5. 插件配置详解

#### UniComponents - 组件自动导入
自动导入项目中的 Vue 组件，无需手动 import。

#### UniLayouts - 布局系统
提供页面布局管理功能，支持嵌套布局。

#### UniManifest - 配置文件处理
处理 UniApp 的 `manifest.json` 配置文件。

#### UniRouter - 路由自动生成
基于文件系统自动生成路由配置，遵循约定优于配置的原则。

#### AutoImport - API 自动导入
自动导入常用 API，包括：
- Vue 3 Composition API
- UniApp API
- Pinia 状态管理 API
- 自定义 API (`@/api` 中的 `useRequest`)

扫描目录：
- `./src/store/modules/**` - Pinia store 模块
- `./src/hooks/**` - 自定义 hooks
- `./src/router/helper.js` - 路由辅助函数

#### UnoCSS - 原子化 CSS
提供即时的原子化 CSS 功能，类似 Tailwind CSS。

### 6. 开发服务器配置 (server)

#### 基础配置
- `host: '0.0.0.0'` - 允许外部设备访问
- `hmr: true` - 启用热模块替换

#### 代理配置
仅在 H5 端生效，用于解决开发环境的跨域问题：

```javascript
proxy: {
  [VITE_APP_PROXY_PREFIX]: {
    target: VITE_APP_API_BASEURL,
    changeOrigin: true,
    rewrite: (path) => path.replace(new RegExp(`^${VITE_APP_PROXY_PREFIX}`), '')
  }
}
```

### 7. CSS 预处理器配置

#### SCSS 配置
- 全局导入 NutUI 样式变量
- 使用现代编译器 API
- 忽略废弃 API 警告

```javascript
scss: {
  additionalData: `@import "nutui-uniapp/styles/variables.scss";`,
  api: 'modern-compiler',
  silenceDeprecations: ['legacy-js-api', 'import']
}
```

## 使用指南

### 开发环境启动
```bash
npm run dev
```

### 生产环境构建
```bash
npm run build
```

### 环境变量配置
在项目根目录创建对应的环境变量文件：
- `.env.development` - 开发环境
- `.env.production` - 生产环境

## 注意事项

1. **多端兼容性**: 代理配置仅在 H5 端生效，小程序和 App 端需要其他方式处理跨域
2. **路径别名**: 使用路径别名时注意在不同平台的兼容性
3. **插件顺序**: 插件的加载顺序可能影响功能，请保持当前顺序
4. **环境变量**: 所有自定义环境变量必须以 `VITE_` 开头才能在客户端代码中使用

## 常见问题

### Q: 为什么开发环境不压缩代码？
A: 开发环境不压缩代码是为了便于调试，提高开发效率。

### Q: 如何添加新的路径别名？
A: 在 `resolve.alias` 中添加新的别名配置即可。

### Q: 代理不生效怎么办？
A: 检查环境变量 `VITE_APP_PROXY` 是否为 `"true"`（字符串），以及代理配置是否正确。

## 相关文档

- [Vite 官方文档](https://vitejs.dev/)
- [UniApp 官方文档](https://uniapp.dcloud.net.cn/)
- [UnoCSS 文档](https://unocss.dev/)
- [NutUI 文档](https://nutui.jd.com/)
