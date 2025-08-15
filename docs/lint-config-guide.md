# 代码规范配置指南

## 概述

本项目使用 ESLint + Prettier 进行代码质量检查和格式化，配置针对 UniApp + Vue3 + Vite + Pinia 技术栈进行了优化。

## 配置文件说明

### ESLint 配置 (.eslintrc.cjs)

**为什么使用 `.eslintrc.cjs` 而不是 `eslint.config.mjs`？**

- 当前项目使用 ESLint 8.57.0 版本
- ESLint 8.x 版本使用传统的 `.eslintrc.*` 配置格式
- ESLint 9.x 开始使用新的 `eslint.config.mjs` 扁平配置格式
- 建议在升级到 ESLint 9.x 时再迁移到新格式

### Prettier 配置 (.prettierrc.cjs)

采用双引号和分号的代码风格，符合您的要求。

## 代码风格规范

### 🎯 核心规则

| 规则 | 配置 | 说明 |
|------|------|------|
| 引号 | 双引号 (`"`) | 字符串使用双引号 |
| 分号 | 必须 (`;`) | 语句结尾必须使用分号 |
| 缩进 | 2 空格 | 使用 2 个空格缩进 |
| 行宽 | 100 字符 | 单行最大 100 字符 |
| 尾逗号 | ES5 兼容 | 多行对象/数组使用尾逗号 |

### 📝 代码示例

```javascript
// ✅ 正确的代码风格
const userInfo = {
  name: "张三",
  age: 25,
  hobbies: ["读书", "游泳"],
};

function getUserName() {
  return userInfo.name;
}

// ❌ 错误的代码风格
const userInfo = {
  name: '张三',
  age: 25,
  hobbies: ['读书', '游泳']
}

function getUserName() {
  return userInfo.name
}
```

## 集成的插件和规则

### ESLint 插件

| 插件 | 作用 | 配置 |
|------|------|------|
| `eslint:recommended` | ESLint 推荐规则 | 基础语法检查 |
| `plugin:vue/vue3-essential` | Vue3 基础规则 | Vue3 语法检查 |
| `plugin:import/recommended` | Import/Export 检查 | 模块导入规范 |
| `standard` | JavaScript Standard Style | 代码风格规范 |
| `prettier` | Prettier 集成 | 格式化规则 |

### 自定义规则

```javascript
// 强制使用双引号和分号
"quotes": ["error", "double"],
"semi": ["error", "always"],

// 允许 console（开发阶段）
"no-console": "off",

// 关闭自动导入相关的误报
"no-unused-vars": "off",
"no-undef": "off",
```

## 全局变量配置

### UniApp 全局变量

```javascript
globals: {
  uni: true,                    // UniApp API
  wx: true,                     // 微信小程序 API
  getCurrentPages: true,        // 获取页面栈
  // ... 更多 UniApp 相关变量
}
```

### 自动导入变量

通过 `unplugin-auto-import` 自动导入的变量：

- Vue3 API: `ref`, `reactive`, `computed`, `watch` 等
- Pinia API: `defineStore`, `storeToRefs` 等
- UniApp 生命周期: `onLoad`, `onShow`, `onHide` 等
- 自定义 Hooks: `useTheme`, `useRequest` 等

## 使用方法

### 1. 手动检查和修复

```bash
# 检查代码
pnpm lint

# 自动修复
pnpm lint:fix

# 格式化代码
pnpm format
```

### 2. VS Code 集成

安装推荐的扩展：

```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "vue.volar"
  ]
}
```

VS Code 设置：

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true
  },
  "eslint.validate": [
    "javascript",
    "javascriptreact",
    "vue"
  ]
}
```

### 3. Git Hooks 集成

项目已配置 `lint-staged`，在提交时自动检查：

```json
{
  "lint-staged": {
    "src/**/*.{js,jsx,ts,tsx,css,scss}": [
      "prettier --write",
      "eslint --fix",
      "stylelint --fix"
    ]
  }
}
```

## 常见问题

### Q: 为什么关闭了 `no-unused-vars` 规则？

A: 因为使用了 `unplugin-auto-import`，很多变量是自动导入的，ESLint 无法识别，会产生误报。

### Q: 如何添加新的全局变量？

A: 在 `.eslintrc.cjs` 的 `globals` 部分添加：

```javascript
globals: {
  myGlobalVar: true,
  // 或者设置为只读
  myReadonlyVar: "readonly"
}
```

### Q: 如何忽略特定文件的检查？

A: 在文件顶部添加注释：

```javascript
/* eslint-disable */
// 或者忽略特定规则
/* eslint-disable no-console */
```

### Q: 如何自定义 Prettier 规则？

A: 修改 `.prettierrc.cjs` 文件中的配置项。

## 最佳实践

### 1. 代码提交前

- 确保代码通过 ESLint 检查
- 使用 Prettier 格式化代码
- 检查是否有 TypeScript 类型错误

### 2. 团队协作

- 统一使用相同的编辑器配置
- 定期更新 ESLint 和 Prettier 版本
- 及时同步配置文件的修改

### 3. 性能优化

- 使用 `.eslintignore` 忽略不需要检查的文件
- 在 CI/CD 中缓存 node_modules
- 使用增量检查减少检查时间

## 升级指南

### 升级到 ESLint 9.x

当准备升级到 ESLint 9.x 时：

1. 安装新版本：`pnpm add -D eslint@^9.0.0`
2. 迁移配置文件：`.eslintrc.cjs` → `eslint.config.mjs`
3. 使用扁平配置格式
4. 更新相关插件版本

### 配置迁移示例

```javascript
// eslint.config.mjs (ESLint 9.x 格式)
import js from '@eslint/js'
import vue from 'eslint-plugin-vue'
import prettier from 'eslint-config-prettier'

export default [
  js.configs.recommended,
  ...vue.configs['flat/essential'],
  prettier,
  {
    files: ['**/*.{js,vue}'],
    rules: {
      // 自定义规则
    }
  }
]
```

## 相关文档

- [ESLint 官方文档](https://eslint.org/)
- [Prettier 官方文档](https://prettier.io/)
- [Vue ESLint 插件](https://eslint.vuejs.org/)
- [JavaScript Standard Style](https://standardjs.com/)
