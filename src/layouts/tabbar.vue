<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 11:30:50
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 13:16:15
 * @FilePath: /mall-wechat/src/layouts/tabbar.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
const router = useRouter();

const route = useRoute();

const { themeVars, theme } = useTheme();

const {
  activeTabbar,
  getTabbarItemValue,
  setTabbarItemActive,
  tabbarList,
  getTabbarItemSlot,
  getTabbarItemSlotImage,
  hasTabbarItemSlot
} = useTabbar();

function handleTabbarChange({ value }) {
  setTabbarItemActive(value);
  router.pushTab({ name: value });
}

onMounted(() => {
  // #ifdef APP-PLUS
  uni.hideTabBar();
  // #endif
  nextTick(() => {
    if (route.name && route.name !== activeTabbar.value.name) {
      setTabbarItemActive(route.name);
    }
  });
});
</script>

<script>
export default {
  options: {
    addGlobalClass: true,
    virtualHost: true,
    styleIsolation: "shared"
  }
};
</script>

<template>
  <wd-config-provider
    :theme-vars="themeVars"
    :custom-class="`page-wraper ${theme} flex flex-col`"
    :theme="theme"
  >
    <slot />
    <wd-tabbar
      :model-value="activeTabbar.name"
      placeholder
      :bordered="false"
      safe-area-inset-bottom
      fixed
      @change="handleTabbarChange"
    >
      <!-- :icon="getTabbarItemSlot(item.name) ? undefined : item.icon" -->
      <wd-tabbar-item
        v-for="(item, index) in tabbarList"
        :key="index"
        :name="item.name"
        :value="getTabbarItemValue(item.name)"
        :title="item.title"
        custom-class="tabbar-item"
      >
        <!-- 插槽图标 -->
        <template v-if="getTabbarItemSlot(item.name)" #icon>
          <wd-img height="44rpx" width="44rpx" :src="getTabbarItemSlotImage(item.name)"></wd-img>
        </template>
      </wd-tabbar-item>
    </wd-tabbar>
    <!-- #ifdef MP-WEIXIN -->
    <privacy-popup />
    <!-- #endif -->
    <wd-notify />
    <wd-message-box />
    <wd-toast />
    <global-loading />
    <global-toast />
    <global-message />
  </wd-config-provider>
</template>

<style lang="scss">
.page-wraper {
  min-height: calc(100vh - var(--window-top));
  height: calc(100vh - var(--window-top));
  box-sizing: border-box;
  background: #f9f9f9;
}

.wot-theme-dark.page-wraper {
  background: #222;
}

:deep(.tabbar-item) {
  .wd-tabbar-item__body-title {
    font-size: 22rpx !important;
    margin-top: 4rpx !important;
  }
}
</style>
