<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-14 09:35:57
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 12:59:17
 * @FilePath: /gc-new_media/src/components/GlobalMessage.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<script setup>
import { deepClone, isFunction } from "wot-design-uni/components/common/util";

const { messageOptions, currentPage } = storeToRefs(useGlobalMessage());

const messageBox = useMessage("globalMessage");
const currentPath = getCurrentPath();

// #ifdef MP-ALIPAY
const hackAlipayVisible = ref(false);

nextTick(() => {
  hackAlipayVisible.value = true;
});
// #endif

watch(
  () => messageOptions.value,
  (newVal) => {
    if (newVal) {
      if (currentPage.value === currentPath) {
        const option = deepClone(newVal);
        messageBox
          .show(option)
          .then((res) => {
            if (isFunction(option.success)) {
              option.success(res);
            }
          })
          .catch((err) => {
            if (isFunction(option.fail)) {
              option.fail(err);
            }
          });
      }
    } else {
      messageBox.close();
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
  <wd-message-box v-if="hackAlipayVisible" selector="globalMessage" />
  <!-- #endif -->
  <!-- #ifndef MP-ALIPAY -->
  <wd-message-box selector="globalMessage" />
  <!-- #endif -->
</template>
