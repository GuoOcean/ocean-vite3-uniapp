# NPM 脚本使用指南

## 📋 代码质量检查脚本

### 基础 Lint 脚本

| 脚本 | 命令 | 说明 |
|------|------|------|
| `pnpm lint` | ESLint 检查 JS/Vue 文件 | 检查代码质量，最大警告数为 0 |
| `pnpm lint:fix` | ESLint 自动修复 | 自动修复可修复的 ESLint 错误 |
| `pnpm lint:style` | Stylelint 检查样式文件 | 检查 CSS/SCSS/Vue 样式 |
| `pnpm lint:style:fix` | Stylelint 自动修复 | 自动修复可修复的样式错误 |

### 组合 Lint 脚本

| 脚本 | 命令 | 说明 |
|------|------|------|
| `pnpm lint:all` | 检查所有文件 | 同时运行 ESLint 和 Stylelint |
| `pnpm lint:all:fix` | 修复所有文件 | 自动修复所有可修复的错误 |

### 格式化脚本

| 脚本 | 命令 | 说明 |
|------|------|------|
| `pnpm format` | Prettier 格式化 | 格式化所有支持的文件 |
| `pnpm format:check` | 检查格式化 | 检查文件是否符合格式化规范 |

### 综合脚本

| 脚本 | 命令 | 说明 |
|------|------|------|
| `pnpm check` | 全面检查 | 检查格式化 + 代码质量 |
| `pnpm fix` | 全面修复 | 格式化 + 自动修复所有问题 |

## 🚀 使用场景

### 1. 开发过程中

```bash
# 快速检查当前代码
pnpm lint

# 修复简单的格式问题
pnpm format

# 修复所有可修复的问题
pnpm fix
```

### 2. 提交前检查

```bash
# 全面检查（推荐）
pnpm check

# 如果有问题，自动修复
pnpm fix
```

### 3. CI/CD 流水线

```bash
# 在 CI 中使用检查模式
pnpm format:check
pnpm lint:all
```

## 📝 脚本详解

### ESLint 脚本

```json
{
  "lint": "eslint src --ext .js,.vue --max-warnings 0",
  "lint:fix": "eslint src --ext .js,.vue --fix"
}
```

- `--ext .js,.vue`: 只检查 JS 和 Vue 文件
- `--max-warnings 0`: 不允许任何警告
- `--fix`: 自动修复可修复的问题

### Stylelint 脚本

```json
{
  "lint:style": "stylelint \"src/**/*.{css,scss,vue}\"",
  "lint:style:fix": "stylelint \"src/**/*.{css,scss,vue}\" --fix"
}
```

- 检查 CSS、SCSS 和 Vue 文件中的样式
- `--fix`: 自动修复样式问题

### Prettier 脚本

```json
{
  "format": "prettier --write \"src/**/*.{js,vue,css,scss}\"",
  "format:check": "prettier --check \"src/**/*.{js,vue,css,scss}\""
}
```

- `--write`: 直接修改文件
- `--check`: 只检查不修改

## ⚡ 性能优化

### 1. 避免 ESLint 被 KILLED

如果遇到 ESLint 被 KILLED 的问题：

```bash
# 增加 Node.js 内存限制
NODE_OPTIONS="--max-old-space-size=4096" pnpm lint

# 或者分批检查
pnpm lint src/components
pnpm lint src/pages
pnpm lint src/api
```

### 2. 使用缓存

```bash
# ESLint 使用缓存
eslint src --cache --cache-location .eslintcache

# 可以在 package.json 中添加
"lint": "eslint src --ext .js,.vue --cache --max-warnings 0"
```

## 🔧 VS Code 集成

### 推荐设置

在 `.vscode/settings.json` 中添加：

```json
{
  "editor.formatOnSave": true,
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": true,
    "source.fixAll.stylelint": true
  },
  "eslint.validate": ["javascript", "vue"],
  "stylelint.validate": ["css", "scss", "vue"]
}
```

### 推荐扩展

```json
{
  "recommendations": [
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "stylelint.vscode-stylelint",
    "vue.volar"
  ]
}
```

## 🔄 Git Hooks 集成

项目已配置 `lint-staged`，在提交时自动运行：

```json
{
  "lint-staged": {
    "src/**/*.{js,jsx,vue}": [
      "prettier --write",
      "eslint --fix"
    ],
    "src/**/*.{css,scss,less}": [
      "prettier --write",
      "stylelint --fix"
    ]
  }
}
```

## 🐛 常见问题

### Q: ESLint 报告 "已声明但从未读取其值"

A: 这通常是因为函数参数未使用。可以：
1. 使用下划线前缀：`(_to, _from, next) => {}`
2. 或者在 ESLint 规则中配置忽略

### Q: Stylelint 报告空块错误

A: 已在配置中设置 `"block-no-empty": null` 允许空块。

### Q: 格式化后代码风格不一致

A: 确保 Prettier、ESLint 和 Stylelint 的配置一致，特别是引号和分号的设置。

## 📚 相关文档

- [ESLint 官方文档](https://eslint.org/)
- [Stylelint 官方文档](https://stylelint.io/)
- [Prettier 官方文档](https://prettier.io/)
- [lint-staged 文档](https://github.com/okonet/lint-staged)
