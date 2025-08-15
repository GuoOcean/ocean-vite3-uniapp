<!--
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-11 20:55:29
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 16:41:29
 * @FilePath: /mall-wechat/src/pages/index/index.vue
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
-->
<template>
  <view class="content">
    <image class="logo" src="/static/logo.png"></image>
    <view class="text-area">
      <text class="title">{{ title }}</text>
      <text class="i-ep-apple w-40rpx h-40rpx color-red"></text>
    </view>

    <wd-button @click="setTheme">切换主题，当前模式：{{ theme }}</wd-button>
    <!-- <wd-button type="primary">主要按钮</wd-button> -->

    <view><button type="primary" @click="getList">点击请求数据</button></view>
    <view><button type="primary" @click="goToTest">点击跳转测试页面</button></view>
    <view><button type="primary" @click="goToLogin">点击跳转登录页面</button></view>

    <view class="p-2">
      <view
        v-for="item in list"
        :key="item.id"
        class="my-15rpx b-b-solid b-b-1rpx b-b-color-[#cccccc]"
      >
        <text class="text-18rpx font-bold">{{ item.title }}</text>
        <view class="mt-4 text-12rpx color-[#9999]">{{ item.body }}</view>
      </view>
    </view>
  </view>
</template>

<script setup>
import { navigateToLoginFromTabbar, navigateToLogin } from "@/router/auth";
import { useTheme } from "@/composables/useTheme";
const { API_DEMO_GET, getUserList } = useRequest();
const { show: showToast } = useGlobalToast();
const list = ref([]);
const router = useRouter();

const { theme, toggleTheme } = useTheme();

const title = ref("Hello");

const setTheme = () => {
  toggleTheme();
};

const getList = async () => {
  const res = await getUserList();
  list.value = res;
  console.log("res", res);
};

const goToTest = () => {
  router.push({
    name: "indexSubPages"
  });
};

const goToLogin = async () => {
  try {
    // 方式1：使用 Promise 方式处理跳转结果
    await navigateToLoginFromTabbar();
  } catch (error) {
    console.error("跳转登录页失败:", error);
    showToast("跳转失败，请重试");
  }
};

onLoad(() => {
  // console.log("onLoad");
});

onShow(() => {
  // console.log("onShow");
});

onReady(() => {
  // console.log("onReady");
});

onHide(() => {
  // console.log("onHide");
});

onUnload(() => {
  // console.log("onUnload");
});
</script>

<style lang="scss">
.content {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
}

.logo {
  height: 200rpx;
  width: 200rpx;
  margin-top: 200rpx;
  margin-left: auto;
  margin-right: auto;
  margin-bottom: 50rpx;
}

.text-area {
  display: flex;
  justify-content: center;
}

.title {
  font-size: 36rpx;
  color: #8f8f94;
}
</style>
