/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2024-10-07 17:16:18
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-23 13:57:06
 * @FilePath: /gc-carpool-admin/src/utils/oss.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/* eslint-disable prefer-const */
import OSS from "ali-oss";
// getStsToken,
// import { getUploadToken, getDownloadToken } from "@/api/modules/common";
let ossConfig = null;
let prescription = new Date().getTime();

const OssFuncUpload = async (type) => {
  let now = new Date().getTime();
  if (prescription - now < 600000) {
    let params = {
      type
    };
    let res = await getUploadToken(params);
    ossConfig = res.data;
    console.log(ossConfig, "oss上传token");
    prescription = new Date(ossConfig.expiration).getTime();
  }
  // 设置客户端请求访问凭证的地址。
  const client = new OSS({
    // yourRegion填写Bucket所在地域。以华东1（杭州）为例，yourRegion填写为oss-cn-hangzhou。
    region: ossConfig.region,
    accessKeyId: ossConfig.accessKeyId,
    accessKeySecret: ossConfig.accessKeySecret,
    stsToken: ossConfig.securityToken,
    bucket: ossConfig.bucket
  });
  return client;
};

async function putFile(fileName, file, type) {
  try {
    // 填写OSS文件完整路径和本地文件的完整路径。OSS文件完整路径中不能包含Bucket名称。
    // 如果本地文件的完整路径中未指定本地路径，则默认从示例程序所属项目对应本地路径中上传文件。
    // const result = await oss.put(fileName);
    let oss = await OssFuncUpload(type);
    let newFileName = ossConfig.path + fileName;
    let result = await oss.put(newFileName, file);
    // console.log(result, "上传11111", ossConfig);
    return {
      url: `${ossConfig.viewUrl}/${result.name}`,
      res: result.res,
      name: result.name
    };
    // return {
    //   url: "https://gcjt-ad.oss-cn-beijing.aliyuncs.com/" + result.name,
    //   res: result.res,
    //   name: result.name,
    // };
  } catch (e) {
    console.log(e);
  }
}

const OssFuncLook = async () => {
  let now = new Date().getTime();
  if (prescription - now < 600000) {
    let result = await getDownloadToken();
    console.log(result, "oss查看token");
    ossConfig = result.data;
    prescription = new Date(ossConfig.expiration).getTime();
  }
  // 设置客户端请求访问凭证的地址。
  const client = new OSS({
    // yourRegion填写Bucket所在地域。以华东1（杭州）为例，yourRegion填写为oss-cn-hangzhou。
    region: ossConfig.region,
    accessKeyId: ossConfig.accessKeyId,
    accessKeySecret: ossConfig.accessKeySecret,
    stsToken: ossConfig.securityToken,
    bucket: ossConfig.bucket
  });
  return client;
};

// async function getUrl(name) {
//   try {
//     // 填写Object完整路径和本地文件的完整路径。Object完整路径中不能包含Bucket名称。
//     // 如果指定的本地文件存在会覆盖，不存在则新建。
//     // 如果未指定本地路径，则下载后的文件默认保存到示例程序所属项目对应本地路径中。
//     let oss = await OssFuncLook();
//     const result = await oss.signatureUrl(name);
//     return result;
//   } catch (e) {
//     console.log(e);
//   }
// }
/**
 * 通过Token获取认证图片url
 */
const getOssCertificationUrl = async (name) => {
  try {
    let oss = await OssFuncLook();
    const result = await oss.signatureUrl(name);
    return result;
  } catch (e) {
    console.log(e);
  }
};

export { putFile, getOssCertificationUrl };
