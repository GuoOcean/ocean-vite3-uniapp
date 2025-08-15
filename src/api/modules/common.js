/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-15 17:17:58
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 17:32:11
 * @FilePath: /gc-new_media/src/api/modules/common.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * @name 公共模块
 */

// 导入请求
import { get, post } from "@/api/config/serviceHttps";
// 导入基础路径
import { PORT, PORT2 } from "@/api/config/servicePort";

/**
 * 获取单个字典列表
 * @param params
 */
export const getDictListByTypeApi = (params, hasIcon = false) => {
  return get(`${PORT}/dict/getBy/${params}`, { hasIcon });
};

/**
 * 获取oss上传凭证
 * @param params
 * @returns /aliyun/oss/credential
 */
export const getUploadToken = (params) => {
  return get(`${PORT}/system/common/aliyun/upload/credential`, params);
};
