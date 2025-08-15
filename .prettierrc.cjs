/*
 * @Author: guohaiyang 1517366319@qq.com
 * @Date: 2025-07-18 13:46:17
 * @LastEditors: guohaiyang 1517366319@qq.com
 * @LastEditTime: 2025-07-18 14:12:55
 * @FilePath: /mall-wechat/.prettierrc.cjs
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
/**
 * Prettier 代码格式化配置
 *
 * 针对 UniApp + Vue3 + Vite 项目的代码格式化规则
 * 使用双引号和分号的代码风格
 *
 * @see https://prettier.io/docs/en/configuration.html
 */
module.exports = {
  // 一行的字符数，如果超过会进行换行，默认为80，官方建议设100-120其中一个数
  printWidth: 100,

  // 一个tab代表几个空格数，默认就是2
  tabWidth: 2,

  // 启用tab取代空格符缩进，默认为false
  useTabs: false,

  // 行尾是否使用分号，默认为true
  // 设置为 true，保持使用分号的代码风格
  semi: true,

  // 字符串是否使用单引号，默认为false，即使用双引号
  // 设置为 false，保持使用双引号的代码风格
  singleQuote: false,

  // 给对象里的属性名是否要加上引号，默认为as-needed，即根据需要决定
  quoteProps: "as-needed",

  // 是否使用尾逗号，有三个可选值"<none|es5|all>"
  // 设置为 "none"，不在对象和数组的最后一个元素后添加逗号
  trailingComma: "none",

  // 在jsx里是否使用单引号
  // 设置为 false，与 singleQuote 保持一致，使用双引号
  jsxSingleQuote: false,

  // 对象大括号直接是否有空格，默认为true，效果：{ foo: bar }
  bracketSpacing: true,

  // 在 JSX 中把 '>' 单独放一行
  bracketSameLine: false,

  // 箭头函数参数括号，默认avoid，可选 avoid | always
  // avoid: 能省略括号的时候就省略 例如x => x
  // always: 总是有括号 例如(x) => x
  arrowParens: "always",

  // 换行符使用 lf 结尾是 \n \r \n\r auto
  endOfLine: "auto",

  // HTML 空白敏感性
  htmlWhitespaceSensitivity: "css",

  // 控制在散文中如何换行
  proseWrap: "preserve",

  // 指定要使用的解析器，不需要写文件开头的 @prettier
  requirePragma: false,

  // 可以在文件顶部插入一个特殊标记，指定该文件已使用 Prettier 格式化
  insertPragma: false,

  // Vue 文件脚本和样式标签缩进
  vueIndentScriptAndStyle: false,
};
