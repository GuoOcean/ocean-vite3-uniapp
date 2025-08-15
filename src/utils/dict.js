/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2024-10-20 19:03:23
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 17:35:45
 * @FilePath: /gc-carpool-admin/src/utils/dict.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { useOutsideDictStore } from "@/store/modules/dict";
// 导入请求
// import { getDictListByTypeApi } from "@/api/modules/common";

export const useDictBusiness = (...args) => {
  const res = ref({});
  return (() => {
    args.forEach(async (dictType, index) => {
      res.value[`dict_${dictType}`] = [];
      const dicts = useOutsideDictStore().getDict(`dict_${dictType}`);
      if (dicts) {
        res.value[`dict_${dictType}`] = dicts;
      } else {
        try {
          // 第一种处理方式
          // const { getDictListByTypeApi } = await import("@/api/modules/common");
          // 第二种处理方式
          const { getDictListByTypeApi } = useRequest();
          const result = await getDictListByTypeApi(dictType);
          // 处理特殊逻辑，1108 的 value 是 code
          res.value[`dict_${dictType}`] = result.data.map((p) => {
            let value;
            if (dictType == "1108") {
              value = p.code;
            } else {
              value = !isNaN(Number(p.code)) ? Number(p.code) : p.code;
            }
            return {
              label: p.name,
              value
            };
          });
          useOutsideDictStore().setDict(`dict_${dictType}`, res.value[`dict_${dictType}`]);
        } catch (error) {
          console.log(error);
        }
      }
    });
    return toRefs(res.value);
  })();
};
