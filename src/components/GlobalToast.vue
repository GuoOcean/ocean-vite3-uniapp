<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 11:30:50
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 17:57:41
 * @FilePath: /mall-wechat/src/components/GlobalToast.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
const { toastOptions, currentPage } = storeToRefs(useGlobalToast());

const { close: closeGlobalToast } = useGlobalToast();

const toast = useToast("globalToast");
const currentPath = getCurrentPath();

// #ifdef MP-ALIPAY
const hackAlipayVisible = ref(false);

nextTick(() => {
  hackAlipayVisible.value = true;
});
// #endif

watch(
  () => toastOptions.value,
  (newVal) => {
    if (newVal && newVal.show) {
      if (currentPage.value === currentPath) {
        toast.show(toastOptions.value);
      }
    } else {
      toast.close();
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
  <wd-toast v-if="hackAlipayVisible" selector="globalToast" :closed="closeGlobalToast" />
  <!-- #endif -->
  <!-- #ifndef MP-ALIPAY -->
  <wd-toast selector="globalToast" :closed="closeGlobalToast" />
  <!-- #endif -->
</template>
