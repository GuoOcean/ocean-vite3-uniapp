/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-15 09:09:31
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 19:34:47
 * @FilePath: /gc-new_media/pages.config.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineUniPages } from "@uni-helper/vite-plugin-uni-pages";

export default defineUniPages({
  pages: [
    {
      path: "pages/index/index",
      type: "home",
      name: "home",
      layout: "tabbar",
      style: {
        navigationBarTitleText: "首页"
      }
    },
    {
      path: "pages/order/index",
      type: "page",
      name: "order",
      layout: "tabbar",
      style: {
        navigationBarTitleText: "订单"
      }
    },
    {
      path: "pages/information/index",
      type: "page",
      name: "information",
      layout: "tabbar",
      style: {
        navigationBarTitleText: "消息"
      }
    },
    {
      path: "pages/user/index",
      type: "page",
      name: "user",
      layout: "tabbar",
      style: {
        navigationBarTitleText: "我的"
      }
    },
    {
      path: "pages/login/index",
      type: "page",
      name: "login",
      layout: "default",
      style: {
        navigationBarTitleText: "登录"
      }
    }
  ],
  globalStyle: {
    // 导航栏配置
    navigationBarBackgroundColor: "@navBgColor",
    navigationBarTextStyle: "@navTxtStyle",
    navigationBarTitleText: "ocean-vite3-uniapp",

    // 页面背景配置
    backgroundColor: "@bgColor",
    backgroundTextStyle: "@bgTxtStyle",
    backgroundColorTop: "@bgColorTop",
    backgroundColorBottom: "@bgColorBottom",

    // 下拉刷新配置
    enablePullDownRefresh: false,
    onReachBottomDistance: 50,

    // 动画配置
    animationType: "pop-in",
    animationDuration: 300
  },
  tabBar: {
    custom: true,
    // #ifdef MP-ALIPAY
    customize: true,
    // 暂时不生效。4.71.2025061206-alpha已修复：https://uniapp.dcloud.net.cn/release-note-alpha.html#_4-71-2025061206-alpha，我们等正式版发布后更新。
    overlay: true,
    // #endif
    height: "0",
    color: "@tabColor",
    selectedColor: "@tabSelectedColor",
    backgroundColor: "@tabBgColor",
    borderStyle: "@tabBorderStyle",
    list: [
      {
        pagePath: "pages/index/index"
      },
      {
        pagePath: "pages/order/index"
      },
      {
        pagePath: "pages/information/index"
      },
      {
        pagePath: "pages/user/index"
      }
    ]
  },
  subPackages: [
    {
      root: "subPages/indexSubPages",
      pages: [
        {
          path: "test/index",
          meta: { requiresAuth: true },
          type: "page",
          name: "indexSubPages"
        }
      ]
    }
  ]
});
