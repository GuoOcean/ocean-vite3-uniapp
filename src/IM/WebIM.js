// 导入环信sdk
import websdk from "easemob-websdk/uniApp/Easemob-chat";

// 导入环信配置
import config from "./WebIMConfig";

// 导入mitt
import mitt from "../mitt/mitt";

// 导入
import { local } from "@/utils/storage";
// 导入处理消息
// import { handleMessage } from "@/utils/modules/handleMessage";

// 导入api
// const { GET_UNREAD_COUNT_API } = useRequest();

// 导入全局toast
const { show: showToast } = useGlobalToast();

// 初始化IM SDK
let WebIM = {};
WebIM = window.WebIM = websdk;
WebIM.config = config;
// eslint-disable-next-line new-cap
WebIM.conn = new WebIM.connection({
  isReport: false,
  appKey: WebIM.config.appkey,
  isMultiLoginSessions: WebIM.config.isMultiLoginSessions,
  https: WebIM.config.https,
  isAutoLogin: true,
  heartBeatWait: WebIM.config.heartBeatWait,
  autoReconnectNumMax: WebIM.config.autoReconnectNumMax,
  autoReconnectInterval: WebIM.config.autoReconnectInterval,
  isStropheLog: WebIM.config.isStropheLog,
  delivery: WebIM.config.delivery,

  // 公有云 isHttpDNS 默认配置为true
  isHttpDNS: WebIM.config.isHttpDNS,
  open(opt) {
    this.curOpenOpt = opt;
    WebIM.conn.open(opt);
    this.closed = false;
  },
  reopen() {
    if (this.closed) {
      WebIM.conn.open(this.curOpenOpt);
      this.closed = false;
    }
  }
  //   appKey: WebIM.config.appkey,
  //   isMultiLoginSessions: WebIM.config.isMultiLoginSessions,
  //   https: WebIM.config.https, //typeof WebIM.config.https === "boolean" ? WebIM.config.https : location.protocol === "https:",
  //   url: WebIM.config.socketServer,
  //   apiUrl: WebIM.config.apiURL,
  //   isAutoLogin: false,
  //   heartBeatWait: 30000, //WebIM.config.heartBeatWait,
  //   autoReconnectNumMax: WebIM.config.autoReconnectNumMax, // 自动重连次数
  //   autoReconnectInterval: WebIM.config.autoReconnectInterval
  //   isDebug: WebIM.config.isDebug
});

WebIM.conn.listen({
  onOpened: function (message) {
    // 连接成功回调
    console.log(`连接成功：${message}`);
  },
  // 连接关闭回调
  onClosed: function (message) {
    console.log("断开,", message);
    const userInfo = local.get("userInfo") && JSON.parse(local.get("userInfo"));
    if (userInfo) {
      const userName = userInfo.hxUname.toLowerCase();
      const password = userInfo.hxPass;
      local.set("imUserName", userName); // 保存用户名
      const options = {
        apiUrl: WebIM.config.apiURL,
        user: userName,
        pwd: password,
        appKey: WebIM.config.appkey
      };
      WebIM.conn.open(options);
    }
  },
  // 收到文本消息
  onTextMessage: function (message) {
    // debugger;
    console.log("onTextMessage", message);
    const handleMessage = {
      ...message,
      chatType: "singleChat",
      msgType: "txt", // 消息类型
      fromId: message.from, // 发送者环信id
      targetId: message.to, // 接收者环信id
      text: message.data, // 消息内容
      msgTimestamp: Date.now(), // 当前接收消息的时间戳
      msgId: message.id // 消息id
    };
    // 通过mitt来通知上屏消息
    mitt.emit("upScreenChatHistory", handleMessage);
    // 获取未读数
    GET_UNREAD_COUNT_APIFN();
  },
  // 收到图片消息
  onPictureMessage: function (message) {
    console.log("onPictureMessage", message);
    // 通过mitt来通知上屏消息
    const handleMessage = {
      ...message,
      chatType: "singleChat",
      msgType: "img", // 消息类型
      fromId: message.from, // 发送者环信id
      targetId: message.to, // 接收者环信id
      url: `${message.ext.img_url}/${message.filename}`, // 消息内容-图片地址
      msgTimestamp: Date.now(), // 当前接收消息的时间戳
      msgId: message.id // 消息id
    };
    mitt.emit("upScreenChatHistory", handleMessage);
    // 获取未读数
    GET_UNREAD_COUNT_APIFN();
  },
  // 收到音频消息
  onAudioMessage: function (message) {
    console.log("onAudioMessage收到音频消息", message);
    // 通过mitt来通知上屏消息
    const handleMessage = {
      ...message,
      chatType: "singleChat",
      msgType: "audio", // 消息类型
      fromId: message.from, // 发送者环信id
      targetId: message.to, // 接收者环信id
      url: `${message.ext.audio_url}/${message.filename}`, // 消息内容-图片地址
      msgTimestamp: Date.now(), // 当前接收消息的时间戳
      msgId: message.id // 消息id
    };
    // 通过mitt来通知上屏消息
    mitt.emit("upScreenChatHistory", handleMessage);
    // 获取未读数
    GET_UNREAD_COUNT_APIFN();
  },
  // 收到自定义消息
  onCustomMessage: function (message) {
    console.log("onCustomMessage", message);
    // 通过mitt来通知上屏消息
    const handleMessage = {
      ...message,
      chatType: "singleChat",
      msgType: "custom", // 消息类型
      fromId: message.from, // 发送者环信id
      targetId: message.to, // 接收者环信id
      msgTimestamp: Date.now(), // 当前接收消息的时间戳
      msgId: message.id // 消息id
    };
    // 通过mitt来通知上屏消息
    mitt.emit("upScreenChatHistory", handleMessage);
    // 获取未读数
    GET_UNREAD_COUNT_APIFN();
  },
  // 收到透传消息
  onCmdMessage: function (message) {
    // debugger;
    // 通过mitt来通知上屏消息
    mitt.emit("upScreenChatHistory", message);
    console.log("onCmdMessage", message);
    // 获取未读数
    GET_UNREAD_COUNT_APIFN();
  },
  // 本机网络连接成功
  onOnline: function () {
    console.log("onOnline 网络已连接");
    // 获取未读数
    GET_UNREAD_COUNT_APIFN();
  },
  // 本机网络掉线
  onOffline: function () {
    console.log("onOffline 网络已断开");
  },
  // 失败回调
  onError: function (message) {
    console.log("onError", message);
    // if (message.type == 0) {
    //     return console.log('请输入账号密码');
    // } else if (message.type == 28) {
    //     return console.log('未登陆');
    // } else if (_.get(message, 'data.type') === 17 && JSON.parse(message.data.data).error_description == 'user not found') {
    //     return console.log('用户名不存在！');
    // } else if (_.get(message, 'data.type') === 17 && JSON.parse(message.data.data).error_description == 'invalid password') {
    //     return console.log('密码无效！');
    // } else if (_.get(message, 'data.type') === 17 && JSON.parse(message.data.data).error_description == 'user not activated') {
    //     return console.log('用户已被封禁！');
    // } else if (message.type == '504') {
    //     return console.log('消息撤回失败');
    // }
  },
  onRecallMessage: (message) => {
    // message.status = "recall";
    // message.msg = "对方撤回了一条消息";
  },
  // 收到消息送达服务器回执
  onReceivedMessage: function (message) {
    // message.status = "sent";
  },
  // 收到消息送达客户端回执
  onDeliveredMessage: function (message) {
    // console.log('onDeliveredMessage', message);
    // store.commit("updateMessageStatus", message);
  },
  // 收到消息已读回执
  onReadMessage: function (message) {
    console.log("onReadMessage111111收到消息已读回执", message);
    // 通过mitt来通知上屏消息
    const handleMessage = {
      ...message,
      chatType: "singleChat",
      msgType: "read", // 消息类型
      fromId: message.from, // 发送者环信id
      targetId: message.to, // 接收者环信id
      msgTimestamp: Date.now() // 当前接收消息的时间戳
    };
    // 通过mitt来通知消息已读
    mitt.emit("upScreenReadMessage", handleMessage);
  }
});

// 获取未读数
export const GET_UNREAD_COUNT_APIFN = async () => {
  // 检查用户是否已登录
  // const userStore = useOutsideUserStore();
  // const { token } = storeToRefs(userStore);
  // if (!token.value) {
  //   console.log("用户未登录，跳过未读数获取");
  //   return;
  // }
  // try {
  //   const result = await GET_UNREAD_COUNT_API();
  //   console.log("获取未读数结果:", result);
  //   if (result.code != 200) {
  //     showToast(result.msg);
  //     return;
  //   }
  //   const unreadCount = result.data;
  //   console.log("未读数量:", unreadCount);
  //   // 通过mitt来通知未读数
  //   mitt.emit("getUnreadCount", unreadCount);
  // } catch (error) {
  //   console.error("获取未读数失败:", error);
  //   showToast("获取未读数失败");
  // }
};

export default WebIM;
