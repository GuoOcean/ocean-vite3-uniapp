/**
 * @Description: 本地存储
 * @Author zcf
 * @Date 2024-07-11 17:19
 * @E-mail boyzcf@qq.com
 */
const PREFIX = import.meta.env.VITE_APP_PREFIX;

const local = {
  has: (key) => {
    return !!uni.getStorageSync(`${PREFIX}${key}`);
  },
  get: (key) => {
    return uni.getStorageSync(`${PREFIX}${key}`);
  },
  set: (key, value) => {
    uni.setStorageSync(`${PREFIX}${key}`, value);
  },
  remove: (key) => {
    uni.removeStorageSync(`${PREFIX}${key}`);
  },
  clear: (key) => {
    // 支持按 key 清理，未传 key 时清空全部
    if (key) {
      try {
        uni.removeStorageSync(`${PREFIX}${key}`);
      } catch (e) {}
    } else {
      try {
        uni.clearStorageSync();
      } catch (e) {}
    }
  }
};

const storage = {
  local
};

// 默认导出完整的storage对象
export default storage;

// 命名导出local，方便解构导入
export { local };
