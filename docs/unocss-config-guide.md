# UnoCSS 配置文件详解

## 概述

UnoCSS 是一个即时的原子化 CSS 引擎，类似于 Tailwind CSS，但更加轻量和灵活。本项目的 UnoCSS 配置专门针对 UniApp 多端开发进行了优化。

## 配置结构分析

### 1. 预设 (Presets)

#### presetUni()
- **作用**: UniApp 专用预设，提供多端兼容的原子化 CSS 类
- **特性**: 
  - 自动处理 `rpx` 单位转换
  - 处理不同平台的样式差异
  - 提供 UniApp 特有的样式类

#### presetIcons()
- **作用**: 支持使用 Iconify 图标库中的图标
- **配置说明**:
  ```javascript
  presetIcons({
    scale: 1.2,              // 图标放大 20%
    warn: true,              // 图标不存在时显示警告
    extraProperties: {
      display: 'inline-block',      // 行内块元素
      'vertical-align': 'middle'    // 垂直居中
    }
  })
  ```
- **使用示例**:
  ```html
  <div class="i-carbon-home"></div>        <!-- Carbon 图标库的 home 图标 -->
  <div class="i-mdi-account"></div>        <!-- Material Design Icons 的 account 图标 -->
  ```

#### presetAttributify()
- **作用**: 支持属性化写法，将 CSS 类写成 HTML 属性
- **配置说明**:
  ```javascript
  presetAttributify({
    ignoreAttributes: ['color']  // 避免与组件库冲突
  })
  ```
- **使用示例**:
  ```html
  <!-- 属性化写法 -->
  <div bg="red-500" text="white center" p="4">内容</div>
  
  <!-- 等价于传统写法 -->
  <div class="bg-red-500 text-white text-center p-4">内容</div>
  ```

### 2. 转换器 (Transformers)

#### transformerDirectives()
- **作用**: 启用 CSS 指令功能
- **支持的指令**:
  - `@apply`: 应用其他 CSS 类
  - `@screen`: 响应式断点
  - `theme()`: 访问主题变量

- **使用示例**:
  ```css
  .custom-button {
    @apply bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600;
  }
  
  .responsive-text {
    @apply text-sm;
    @screen md {
      @apply text-lg;
    }
  }
  ```

#### transformerVariantGroup()
- **作用**: 支持 CSS 类的分组语法
- **使用示例**:
  ```html
  <!-- 分组写法 -->
  <div class="hover:(bg-gray-400 font-medium) font-(light mono)">
    测试 UnoCSS
  </div>
  
  <!-- 等价于 -->
  <div class="hover:bg-gray-400 hover:font-medium font-light font-mono">
    测试 UnoCSS
  </div>
  ```

### 3. 快捷方式 (Shortcuts)

自定义的 CSS 类组合别名：

```javascript
shortcuts: [
  {
    center: 'flex justify-center items-center'  // 水平垂直居中
  }
]
```

**使用示例**:
```html
<div class="center">居中内容</div>
```

### 4. 自定义规则 (Rules)

#### 安全区域适配
针对 iPhone X 等刘海屏设备的安全区域适配：

| 类名 | CSS 属性 | 用途 |
|------|----------|------|
| `p-safe` | 四个方向的安全区域内边距 | 完整的安全区域适配 |
| `pt-safe` | `padding-top: env(safe-area-inset-top)` | 顶部安全区域 |
| `pb-safe` | `padding-bottom: env(safe-area-inset-bottom)` | 底部安全区域 |

**使用示例**:
```html
<!-- 页面容器，适配安全区域 -->
<div class="p-safe">
  <header class="pt-safe">顶部导航</header>
  <main>主要内容</main>
  <footer class="pb-safe">底部导航</footer>
</div>
```

### 5. 主题配置 (Theme)

#### 颜色主题
```javascript
colors: {
  primary: 'var(--wot-color-theme, #0957DE)'
}
```

- 使用 CSS 变量，支持动态主题切换
- 提供默认值 `#0957DE`（蓝色）
- **使用示例**:
  ```html
  <div class="text-primary bg-primary border-primary">主题色</div>
  ```

#### 字体大小
扩展的超小字体配置：

| 类名 | 字体大小 | 行高 | 用途 |
|------|----------|------|------|
| `text-2xs` | 20rpx | 28rpx | 极小文字 |
| `text-3xs` | 18rpx | 26rpx | 超极小文字 |

**使用示例**:
```html
<p class="text-2xs">小号提示文字</p>
<span class="text-3xs">版权信息</span>
```

## 实际应用示例

### 1. 商品卡片组件
```html
<template>
  <div class="bg-white rounded-lg p-4 shadow-sm">
    <!-- 商品图片 -->
    <div class="center h-200rpx bg-gray-100 rounded">
      <div class="i-carbon-image text-4xl text-gray-400"></div>
    </div>
    
    <!-- 商品信息 -->
    <div class="mt-3">
      <h3 class="text-base font-medium line-clamp-2">商品标题</h3>
      <p class="text-2xs text-gray-500 mt-1">商品描述</p>
      <div class="flex items-center justify-between mt-2">
        <span class="text-primary text-lg font-bold">¥99.00</span>
        <button class="bg-primary text-white px-3 py-1 rounded text-sm">
          加购物车
        </button>
      </div>
    </div>
  </div>
</template>
```

### 2. 页面布局
```html
<template>
  <div class="min-h-screen bg-gray-50">
    <!-- 顶部导航 -->
    <header class="bg-white pt-safe px-4 py-3 border-b">
      <div class="center">
        <h1 class="text-lg font-medium">商城首页</h1>
      </div>
    </header>
    
    <!-- 主要内容 -->
    <main class="px-4 py-6">
      <div class="grid grid-cols-2 gap-4">
        <!-- 商品列表 -->
      </div>
    </main>
    
    <!-- 底部导航 -->
    <footer class="bg-white pb-safe px-4 py-3 border-t">
      <div class="flex justify-around">
        <div class="center flex-col">
          <div class="i-carbon-home text-xl"></div>
          <span class="text-3xs mt-1">首页</span>
        </div>
      </div>
    </footer>
  </div>
</template>
```

## 最佳实践

### 1. 类名组织
- 使用分组语法减少重复：`hover:(bg-blue-500 text-white)`
- 利用快捷方式简化常用组合：`center`
- 合理使用属性化写法提高可读性

### 2. 响应式设计
```html
<div class="text-sm md:text-base lg:text-lg">
  响应式文字大小
</div>
```

### 3. 主题适配
```html
<!-- 使用主题色 -->
<button class="bg-primary text-white">
  主题按钮
</button>

<!-- 安全区域适配 -->
<div class="pt-safe pb-safe">
  适配刘海屏的内容
</div>
```

## 注意事项

1. **平台兼容性**: 某些 CSS 特性在不同平台表现可能不同
2. **性能考虑**: 避免过度使用复杂的选择器和嵌套
3. **图标使用**: 确保图标库已正确安装和配置
4. **主题变量**: CSS 变量需要在全局样式中定义

## 相关文档

- [UnoCSS 官方文档](https://unocss.dev/)
- [UniApp UnoCSS 预设](https://github.com/uni-helper/unocss-preset-uni)
- [Iconify 图标库](https://iconify.design/)
- [CSS 环境变量](https://developer.mozilla.org/zh-CN/docs/Web/CSS/env)
