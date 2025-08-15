<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 11:30:50
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 17:58:13
 * @FilePath: /mall-wechat/src/components/GlobalLoading.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
const { loadingOptions, currentPage } = storeToRefs(useGlobalLoading());

const { close: closeGlobalLoading } = useGlobalLoading();

const loading = useToast("globalLoading");
const currentPath = getCurrentPath();

// #ifdef MP-ALIPAY
const hackAlipayVisible = ref(false);

nextTick(() => {
  hackAlipayVisible.value = true;
});
// #endif

watch(
  () => loadingOptions.value,
  (newVal) => {
    if (newVal && newVal.show) {
      if (currentPage.value === currentPath) {
        loading.loading(loadingOptions.value);
      }
    } else {
      loading.close();
    }
  }
);
</script>

<script>
export default {
  options: {
    virtualHost: true,
    addGlobalClass: true,
    styleIsolation: "shared"
  }
};
</script>

<template>
  <!-- #ifdef MP-ALIPAY -->
  <wd-toast v-if="hackAlipayVisible" selector="globalLoading" :closed="closeGlobalLoading" />
  <!-- #endif -->
  <!-- #ifndef MP-ALIPAY -->
  <wd-toast selector="globalLoading" :closed="closeGlobalLoading" />
  <!-- #endif -->
</template>
