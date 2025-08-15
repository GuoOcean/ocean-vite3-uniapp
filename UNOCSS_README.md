# UnoCSS 配置说明

## 🎨 配置概览

本项目使用 UnoCSS 作为原子化 CSS 框架，专门针对 UniApp 多端开发进行了优化配置。

## ⚡ 核心特性

### 1. 多端兼容
- ✅ **UniApp 预设**: 自动处理 `rpx` 单位和平台差异
- ✅ **安全区域适配**: 支持 iPhone X 等刘海屏设备
- ✅ **主题系统**: 支持动态主题切换

### 2. 开发效率
- 🚀 **图标支持**: 内置 Iconify 图标库
- 🚀 **属性化写法**: 支持 HTML 属性形式的样式
- 🚀 **分组语法**: 减少重复的 CSS 类名
- 🚀 **CSS 指令**: 支持 `@apply` 等指令

### 3. 自定义扩展
- 🎯 **快捷方式**: 预定义常用样式组合
- 🎯 **自定义规则**: 安全区域适配规则
- 🎯 **主题配置**: 自定义颜色和字体大小

## 📦 预设配置

| 预设 | 功能 | 说明 |
|------|------|------|
| `presetUni()` | UniApp 支持 | 多端兼容的原子化 CSS |
| `presetIcons()` | 图标支持 | Iconify 图标库集成 |
| `presetAttributify()` | 属性化写法 | HTML 属性形式的样式 |

## 🔧 使用示例

### 基础样式
```html
<!-- 传统写法 -->
<div class="bg-red-500 text-white p-4 rounded">内容</div>

<!-- 属性化写法 -->
<div bg="red-500" text="white" p="4" rounded>内容</div>
```

### 图标使用
```html
<!-- Carbon 图标库 -->
<div class="i-carbon-home text-2xl"></div>
<div class="i-carbon-user text-lg text-blue-500"></div>

<!-- Material Design Icons -->
<div class="i-mdi-heart text-red-500"></div>
<div class="i-mdi-shopping-cart"></div>
```

### 分组语法
```html
<!-- 分组写法 -->
<div class="hover:(bg-blue-500 text-white) font-(bold mono)">
  悬停效果和字体样式
</div>

<!-- 等价于 -->
<div class="hover:bg-blue-500 hover:text-white font-bold font-mono">
  悬停效果和字体样式
</div>
```

### 快捷方式
```html
<!-- 使用自定义快捷方式 -->
<div class="center">
  <!-- 等价于 flex justify-center items-center -->
  居中内容
</div>
```

### 安全区域适配
```html
<!-- 完整安全区域适配 -->
<div class="p-safe">全方向安全区域</div>

<!-- 顶部安全区域 -->
<header class="pt-safe">顶部导航</header>

<!-- 底部安全区域 -->
<footer class="pb-safe">底部导航</footer>
```

### 主题色使用
```html
<!-- 使用主题色 -->
<button class="bg-primary text-white">主题按钮</button>
<div class="text-primary border-primary">主题文字和边框</div>
```

### 自定义字体大小
```html
<!-- 超小字体 -->
<p class="text-2xs">20rpx 的小字体</p>
<span class="text-3xs">18rpx 的超小字体</span>
```

## 🎨 CSS 指令使用

### @apply 指令
```css
.custom-button {
  @apply bg-blue-500 text-white px-4 py-2 rounded;
  @apply hover:bg-blue-600 transition-colors;
}

.card {
  @apply bg-white rounded-lg shadow-sm p-4;
}
```

### 响应式设计
```css
.responsive-text {
  @apply text-sm;
  
  @screen md {
    @apply text-base;
  }
  
  @screen lg {
    @apply text-lg;
  }
}
```

## 📱 实际应用场景

### 商品卡片
```html
<template>
  <div class="bg-white rounded-lg shadow-sm overflow-hidden">
    <!-- 商品图片 -->
    <div class="aspect-square bg-gray-100 center">
      <div class="i-carbon-image text-4xl text-gray-400"></div>
    </div>
    
    <!-- 商品信息 -->
    <div class="p-4">
      <h3 class="font-medium text-base line-clamp-2">商品标题</h3>
      <p class="text-2xs text-gray-500 mt-1">商品描述</p>
      
      <!-- 价格和按钮 -->
      <div class="flex items-center justify-between mt-3">
        <span class="text-primary text-lg font-bold">¥99.00</span>
        <button class="bg-primary text-white px-3 py-1.5 rounded text-sm">
          立即购买
        </button>
      </div>
    </div>
  </div>
</template>
```

### 页面布局
```html
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 状态栏适配的顶部 -->
    <header class="bg-white pt-safe">
      <div class="px-4 py-3 center">
        <h1 class="text-lg font-medium">页面标题</h1>
      </div>
    </header>
    
    <!-- 主要内容 -->
    <main class="flex-1 px-4 py-6">
      <div class="grid grid-cols-2 gap-4">
        <!-- 内容网格 -->
      </div>
    </main>
    
    <!-- 底部导航适配 -->
    <footer class="bg-white border-t pb-safe">
      <div class="flex justify-around py-2">
        <div class="center flex-col">
          <div class="i-carbon-home text-xl"></div>
          <span class="text-3xs mt-1">首页</span>
        </div>
        <div class="center flex-col">
          <div class="i-carbon-shopping-cart text-xl"></div>
          <span class="text-3xs mt-1">购物车</span>
        </div>
      </div>
    </footer>
  </div>
</template>
```

## ⚠️ 注意事项

### 1. 平台兼容性
- 某些 CSS 特性在小程序中可能不支持
- `rpx` 单位在 H5 端会自动转换为 `rem`
- 安全区域适配主要针对 iOS 设备

### 2. 性能优化
- 避免过度使用复杂的嵌套选择器
- 合理使用 `@apply` 指令，避免生成过大的 CSS 文件
- 图标使用时确保按需加载

### 3. 开发建议
- 优先使用预设的原子化类名
- 复杂样式可以使用 `@apply` 指令组合
- 利用快捷方式减少重复代码

## 🔗 相关资源

- [UnoCSS 官方文档](https://unocss.dev/)
- [UniApp UnoCSS 预设](https://github.com/uni-helper/unocss-preset-uni)
- [Iconify 图标搜索](https://icon-sets.iconify.design/)
- [CSS 安全区域](https://developer.mozilla.org/zh-CN/docs/Web/CSS/env)

## 🚀 快速开始

1. **安装依赖** (已配置)
   ```bash
   npm install unocss @uni-helper/unocss-preset-uni
   ```

2. **使用样式**
   ```html
   <div class="bg-primary text-white center p-4 rounded">
     开始使用 UnoCSS
   </div>
   ```

3. **查看效果**
   ```bash
   npm run dev
   ```

---

> 💡 **提示**: UnoCSS 采用即时编译，只有实际使用的样式才会被生成，确保了最小的 CSS 体积。
