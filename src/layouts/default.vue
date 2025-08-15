<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-17 14:17:21
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 13:17:56
 * @FilePath: /mall-wechat/src/layouts/default.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
import { useTheme } from "../composables/useTheme";
const { themeVars, theme } = useTheme();
// console.log(useTheme());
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
    :theme="theme"
    :custom-class="`page-wraper ${theme} flex flex-col`"
  >
    <slot />
    <wd-notify />
    <wd-message-box />
    <wd-toast />
    <global-loading />
    <global-toast />
    <global-message />
    <!-- #ifdef MP-WEIXIN -->
    <privacy-popup />
    <!-- #endif -->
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
</style>
