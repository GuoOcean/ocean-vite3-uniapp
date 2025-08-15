/*
 * @Author: weisheng
 * @Date: 2024-10-29 22:12:54
 * @LastEditTime: 2025-08-15 12:50:35
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @Description: Tabbar 组合式函数
 * @FilePath: /mall-wechat/src/composables/useTabbar.js
 * 记得注释
 */
import { getTabbarIconUrls } from "@/utils";

const tabbarItems = ref([
  {
    name: "home",
    value: null,
    active: true,
    title: "首页",
    icon: "home",
    slot: getTabbarIconUrls("index") // 使用图标字体，如需本地图片可改为: getTabbarIconUrls("index")
  },
  {
    name: "order",
    value: null,
    active: false,
    title: "订单",
    icon: "order",
    slot: getTabbarIconUrls("order") // 使用图标字体，如需本地图片可改为: getTabbarIconUrls("order")
  },
  {
    name: "information",
    value: null,
    active: false,
    title: "消息",
    icon: "information",
    slot: getTabbarIconUrls("information") // 使用本地图片
  },
  {
    name: "user",
    value: null,
    active: false,
    title: "我的",
    icon: "user",
    slot: getTabbarIconUrls("user") // 使用图标字体，如需本地图片可改为: getTabbarIconUrls("user")
  }
]);

export function useTabbar() {
  const tabbarList = computed(() => tabbarItems.value);

  const activeTabbar = computed(() => {
    const item = tabbarItems.value.find((item) => item.active);
    return item || tabbarItems.value[0];
  });

  const getTabbarItemValue = (name) => {
    const item = tabbarItems.value.find((item) => item.name === name);
    return item && item.value ? item.value : null;
  };

  const setTabbarItem = (name, value) => {
    const tabbarItem = tabbarItems.value.find((item) => item.name === name);
    if (tabbarItem) {
      tabbarItem.value = value;
    }
  };

  const setTabbarItemActive = (name) => {
    tabbarItems.value.forEach((item) => {
      if (item.name === name) {
        item.active = true;
      } else {
        item.active = false;
      }
    });
  };

  // 判断指定的 tabbar 项是否使用插槽
  const getTabbarItemSlot = (name) => {
    const item = tabbarItems.value.find((item) => item.name === name);
    return item && item.slot ? item.slot : null;
  };

  // 获取 tabbar 项的插槽图片（根据激活状态）
  const getTabbarItemSlotImage = (name) => {
    const slot = getTabbarItemSlot(name);
    if (!slot) return null;

    const item = tabbarItems.value.find((item) => item.name === name);
    return item && item.active ? slot.activeImage : slot.inactiveImage;
  };

  // 判断是否有任何 tabbar 项使用插槽
  const hasTabbarItemSlot = () => {
    return tabbarItems.value.some((item) => item.slot !== null);
  };

  return {
    tabbarList,
    activeTabbar,
    getTabbarItemValue,
    setTabbarItem,
    setTabbarItemActive,
    getTabbarItemSlot,
    getTabbarItemSlotImage,
    hasTabbarItemSlot
  };
}
