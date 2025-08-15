/**
 * 用户相关 API 接口
 *
 * 使用 serviceHttps 中封装的 HTTP 方法
 * 提供用户管理相关的接口调用
 *
 * @description 用户模块的 API 接口定义
 */

// ===== 导入 HTTP 方法 =====
import { get, post, put, del } from "@/api/config/serviceHttps";

/**
 * 用户 API 接口集合
 */
export default {
  /**
   * 获取用户列表
   *
   * @param {Object} params - 查询参数
   * @param {Number} params.page - 页码
   * @param {Number} params.size - 每页数量
   * @param {String} params.keyword - 搜索关键词
   * @returns {Promise} 用户列表数据
   */
  getUserList: (params) => get("/api/users", params),

  /**
   * 获取用户详情
   *
   * @param {Number|String} id - 用户ID
   * @returns {Promise} 用户详情数据
   */
  getUserDetail: (id) => get(`/api/users/${id}`),

  /**
   * 创建用户
   *
   * @param {Object} userData - 用户数据
   * @param {String} userData.name - 用户名
   * @param {String} userData.email - 邮箱
   * @param {String} userData.phone - 手机号
   * @returns {Promise} 创建结果
   */
  createUser: (userData) => post("/api/users", userData),

  /**
   * 更新用户信息
   *
   * @param {Number|String} id - 用户ID
   * @param {Object} userData - 更新的用户数据
   * @returns {Promise} 更新结果
   */
  updateUser: (id, userData) => put(`/api/users/${id}`, userData),

  /**
   * 删除用户
   *
   * @param {Number|String} id - 用户ID
   * @returns {Promise} 删除结果
   */
  deleteUser: (id) => del(`/api/users/${id}`),

  /**
   * 批量删除用户
   *
   * @param {Array} ids - 用户ID数组
   * @returns {Promise} 删除结果
   */
  batchDeleteUsers: (ids) => del("/api/users/batch", { ids }),

  /**
   * 用户登录
   *
   * @param {Object} loginData - 登录数据
   * @param {String} loginData.username - 用户名
   * @param {String} loginData.password - 密码
   * @returns {Promise} 登录结果
   */
  login: (loginData) => post("/api/auth/login", loginData),

  /**
   * 用户注册
   *
   * @param {Object} registerData - 注册数据
   * @param {String} registerData.username - 用户名
   * @param {String} registerData.password - 密码
   * @param {String} registerData.email - 邮箱
   * @returns {Promise} 注册结果
   */
  register: (registerData) => post("/api/auth/register", registerData),

  /**
   * 获取当前用户信息
   *
   * @returns {Promise} 当前用户信息
   */
  getCurrentUser: () => get("/api/auth/me"),

  /**
   * 用户登出
   *
   * @returns {Promise} 登出结果
   */
  logout: () => post("/api/auth/logout"),

  /**
   * 修改密码
   *
   * @param {Object} passwordData - 密码数据
   * @param {String} passwordData.oldPassword - 旧密码
   * @param {String} passwordData.newPassword - 新密码
   * @returns {Promise} 修改结果
   */
  changePassword: (passwordData) => put("/api/auth/password", passwordData),

  /**
   * 上传用户头像
   *
   * @param {FormData} formData - 包含头像文件的表单数据
   * @returns {Promise} 上传结果
   */
  uploadAvatar: (formData) =>
    post("/api/users/avatar", formData, {
      headers: {
        "Content-Type": "multipart/form-data"
      }
    })
};
