/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-08-15 16:55:58
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-08-15 17:33:57
 * @FilePath: /gc-new_media/src/utils/globalData/index.js
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */

/**
 * 此文件用于定义放在全局的一些属性
 */
import { useDictBusiness } from "../dict";
// 基础图片路径 -- 后续可能放在环境变量中
const hostUrl = "https://imgcdn.guochuanyoupin.com";
// 图片路径 -- 后续可能放在环境变量中
const carImgUrl = "https://gcjt-car.oss-cn-beijing.aliyuncs.com/resource/wechat";

const globalData = {
  $baseImgUrl: `${hostUrl}/resource/wechat/baseimages`,
  $wechatImImages: `${hostUrl}/resource/wechat/imimages`,
  $imImages: `${hostUrl}/resource/mediaWechat`,
  $carImgUrl: carImgUrl,
  useDictBusiness
};

/**
 * 默认抛出一个函数
 * 用来在全局上定义一些全局属性
 * 需要在main.js中调用
 * @param {*} app
 */
export default function useGlobalData(app) {
  for (const key in globalData) {
    app.config.globalProperties[key] = globalData[key];
  }
}
