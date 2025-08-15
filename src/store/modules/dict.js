/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2024-10-20 19:01:20
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 17:26:05
 * @FilePath: /gc-carpool-admin/src/store/modules/dict.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

import { defineStore } from "pinia";
import { piniaStore } from "@/store";

export const useDictStore = defineStore("dict", {
  state: () => ({
    dict: new Array([])
  }),
  actions: {
    // 获取字典
    getDict(_key) {
      if (_key == null && _key == "") {
        return null;
      }
      try {
        for (let i = 0; i < this.dict.length; i++) {
          if (this.dict[i].key == _key) {
            return this.dict[i].value;
          }
        }
      } catch (e) {
        return null;
      }
    },
    // 设置字典
    setDict(_key, value) {
      if (_key !== null && _key !== "") {
        this.dict.push({
          key: _key,
          value
        });
      }
    },
    // 删除字典
    removeDict(_key) {
      let bln = false;
      try {
        for (let i = 0; i < this.dict.length; i++) {
          if (this.dict[i].key == _key) {
            this.dict.splice(i, 1);
            return true;
          }
        }
      } catch (e) {
        bln = false;
      }
      return bln;
    },
    // 清空字典
    cleanDict() {
      this.dict = new Array([]);
    },
    // 初始字典
    initDict() {}
  }
});

export function useOutsideDictStore() {
  return useDictStore(piniaStore);
}
