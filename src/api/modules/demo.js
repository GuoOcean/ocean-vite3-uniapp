/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 16:48:02
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 17:26:16
 * @FilePath: /mall-wechat/src/api/modules/demo.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * 测试
 */
import { get } from "@/api/config/serviceHttps";
import { PORT } from "@/api/config/servicePort";

export default {
  API_DEMO_GET: () => {
    console.log(import.meta.env.VITE_APP_MODE, "import.meta.env.VITE_APP_MODE");
    // ${PORT}
    return get("/posts");
  }
};
