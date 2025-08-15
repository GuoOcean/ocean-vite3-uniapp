# Tabbar 本地图片使用指南

## 概述

本项目提供了完善的 tabbar 本地图片支持功能，可以根据不同的运行环境（H5、小程序、APP等）自动处理图片路径。

## 功能特性

1. **环境适配**：自动根据运行环境返回正确的图片路径
2. **插槽支持**：支持使用自定义图片替代图标字体
3. **状态管理**：自动根据激活状态显示不同的图片
4. **混合使用**：支持部分项目使用插槽，部分使用图标字体

## 工具函数

### `getLocalImageUrl(imagePath)`

动态导入本地图片资源，根据不同的运行环境返回正确的图片路径。

```javascript
import { getLocalImageUrl } from "@/utils";

// 使用示例
const imageUrl = getLocalImageUrl("tabbar/home_i_yes.png");
// H5 环境: /src/static/tabbar/home_i_yes.png
// 小程序环境: /static/tabbar/home_i_yes.png
// APP 环境: /static/tabbar/home_i_yes.png
```

### `getTabbarIconUrl(iconName, isActive)`

获取单个 tabbar 图标的本地图片路径。

```javascript
import { getTabbarIconUrl } from "@/utils";

// 获取激活状态的首页图标
const activeHomeIcon = getTabbarIconUrl("index", true);
// 结果: /static/tabbar/index_i_yes.png

// 获取非激活状态的首页图标
const inactiveHomeIcon = getTabbarIconUrl("index", false);
// 结果: /static/tabbar/index_i_no.png
```

### `getTabbarIconUrls(iconName)`

批量获取 tabbar 图标的激活和非激活状态图片路径。

```javascript
import { getTabbarIconUrls } from "@/utils";

// 获取首页图标的所有状态
const homeIcons = getTabbarIconUrls("index");
// 结果: {
//   activeImage: '/static/tabbar/index_i_yes.png',
//   inactiveImage: '/static/tabbar/index_i_no.png'
// }
```

## 在 useTabbar.js 中的使用

```javascript
import { getTabbarIconUrls } from "@/utils";

const tabbarItems = ref([
  {
    name: "home",
    value: null,
    active: true,
    title: "首页",
    icon: "home",
    slot: null // 使用图标字体
  },
  {
    name: "information",
    value: null,
    active: false,
    title: "直播",
    icon: "information",
    slot: getTabbarIconUrls("information") // 使用本地图片
  }
]);
```

## 图片文件命名规范

本地图片文件应遵循以下命名规范：

- 激活状态：`{iconName}_i_yes.png`
- 非激活状态：`{iconName}_i_no.png`

例如：

- `index_i_yes.png` - 首页激活状态图标
- `index_i_no.png` - 首页非激活状态图标
- `category_i_yes.png` - 分类激活状态图标
- `category_i_no.png` - 分类非激活状态图标

## 目录结构

```
src/
├── static/
│   └── tabbar/
│       ├── index_i_yes.png
│       ├── index_i_no.png
│       ├── category_i_yes.png
│       ├── category_i_no.png
│       ├── information_i_yes.png
│       ├── information_i_no.png
│       ├── cart_i_yes.png
│       ├── cart_i_no.png
│       ├── user_i_yes.png
│       └── user_i_no.png
```

## 切换使用方式

### 从图标字体切换到本地图片

```javascript
// 原来使用图标字体
{
  name: "home",
  icon: "home",
  slot: null
}

// 改为使用本地图片
{
  name: "home",
  icon: "home", // 保留作为备用
  slot: getTabbarIconUrls("index") // 注意：图片文件名是 index，不是 home
}
```

### 从本地图片切换到图标字体

```javascript
// 原来使用本地图片
{
  name: "information",
  icon: "information",
  slot: getTabbarIconUrls("information")
}

// 改为使用图标字体
{
  name: "information",
  icon: "information",
  slot: null
}
```

## 注意事项

1. **图片文件名映射**：确保图片文件名与 `iconName` 参数对应
2. **文件存在性**：确保对应的图片文件存在于 `src/static/tabbar/` 目录中
3. **性能考虑**：本地图片会增加包体积，请根据实际需求选择使用
4. **兼容性**：所有 uni-app 支持的平台都可以正常使用此功能

## 环境差异

- **H5 环境**：图片路径为 `/src/static/...`
- **小程序环境**：图片路径为 `/static/...`
- **APP 环境**：图片路径为 `/static/...`

这些差异由工具函数自动处理，开发者无需关心。
