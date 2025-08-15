<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-15 13:37:12
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 13:37:46
 * @FilePath: /gc-new_media/src/pages/login/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <view>
    <wd-button type="primary" @click="handleLogin">登录</wd-button>
  </view>
</template>

<script setup>
import { useRouter } from "vue-router";

const router = useRouter();

const handleLogin = () => {
  router.push("/");
};

onLoad(() => {
  console.log("onLoad");
});
</script>

<style lang="scss" scoped></style>
