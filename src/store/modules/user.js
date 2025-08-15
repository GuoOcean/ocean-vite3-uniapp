/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-14 09:35:57
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 16:29:27
 * @FilePath: /gc-new_media/src/store/modules/user/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { defineStore } from "pinia";
import { piniaStore } from "@/store";
// 导入local
import { local } from "@/utils/storage";

// 常量定义：避免魔法字符串，便于维护
const STORAGE_KEYS = {
  TOKEN: "token",
  USER_INFO: "userInfo"
};

export const useUserStore = defineStore(
  "user",
  () => {
    // 响应式状态
    const token = ref(local.get(STORAGE_KEYS.TOKEN) || "");
    const userInfo = ref(local.get(STORAGE_KEYS.USER_INFO) || {});

    /**
     * 用户登录
     * @param {Object} params 登录参数 { phone, code }
     * @returns {Promise} 登录结果
     */
    const login = () => {
      token.value = "123456789";
      local.set(STORAGE_KEYS.TOKEN, token.value);
    };

    /**
     * 用户退出登录
     * @returns {Promise} 退出结果
     */
    const logout = () => {
      token.value = "";
      clearAuthData();
    };

    // 获取用户信息
    const getUserInfo = () => {
      userInfo.value = {
        name: "boyzcf",
        avatar: "https://cube.elemecdn.com/0/88/03b0d39583f48206768a7534e55bcpng.png",
        gender: 0,
        email: "boyzcf@qq.com",
        url: "https://gitboyzcf.github.io/",
        wechat: "wxboyzcf",
        address: ""
      };

      // 同步保存到本地存储
      local.set(STORAGE_KEYS.USER_INFO, userInfo.value);
    };

    /**
     * 清除认证数据
     */
    const clearAuthData = () => {
      console.log("=== 清除认证数据 ===");
      token.value = "";
      userInfo.value = {};
      local.clear(STORAGE_KEYS.TOKEN);
      local.clear(STORAGE_KEYS.USER_INFO);
      console.log("认证数据已清除");
    };

    return {
      token,
      userInfo,

      login, // 登录
      logout, // 退出登录
      getUserInfo, // 获取用户信息
      clearAuthData // 清除认证数据
    };
  },
  {
    persist: {
      key: `${import.meta.env.VITE_APP_PREFIX || ""}_pinia_user`,
      storage: {
        getItem: (key) => {
          try {
            if (typeof uni !== "undefined" && typeof uni.getStorageSync === "function") {
              const val = uni.getStorageSync(key);
              return val == null ? null : val;
            }
            if (typeof localStorage !== "undefined") {
              return localStorage.getItem(key);
            }
            return null;
          } catch (e) {
            return null;
          }
        },
        setItem: (key, value) => {
          try {
            if (typeof uni !== "undefined" && typeof uni.setStorageSync === "function") {
              uni.setStorageSync(key, value);
              return;
            }
            if (typeof localStorage !== "undefined") {
              localStorage.setItem(key, value);
            }
          } catch (e) {}
        },
        removeItem: (key) => {
          try {
            if (typeof uni !== "undefined" && typeof uni.removeStorageSync === "function") {
              uni.removeStorageSync(key);
              return;
            }
            if (typeof localStorage !== "undefined") {
              localStorage.removeItem(key);
            }
          } catch (e) {}
        }
      },

      // 持久化token和userInfo
      paths: ["token", "userInfo"]
    }
  }
);

export function useOutsideUserStore() {
  return useUserStore(piniaStore);
}
