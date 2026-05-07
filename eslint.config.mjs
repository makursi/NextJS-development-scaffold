import antfu from "@antfu/eslint-config";

export default antfu({
  react: true,
  nextjs: true,

  // ==========================================
  // 1. 项目类型：库 / 应用
  // type: 'lib'  表示你在开发一个 NPM 库/工具包
  // type: 'app'  表示你在开发业务应用（默认值）
  // ==========================================
  type: "app",

  ignores: [
    "**/fixtures", // 忽略所有 fixtures 文件夹
    // ... 你可以继续加：dist、node_modules 等
    // 你也可以忽略特定的文件/文件夹
    "**/dist",
    "**/node_modules",
    ".pnpm-store/**", // pnpm 缓存
    "**/migrations/*", // 数据库迁移文件
  ],
  stylistic: {
    indent: 2,
    quotes: "double", // 使用双引号
    semi: true, // 关闭行尾分号
  },
  typescript: true,

}, {
  // 自定义覆盖规则
  rules: {
  // // ─────────────────────────────────
  // // Next.js 企业级规范
  // // 强制遵循 Next 官方最佳实践、避免常见坑
  // // ─────────────────────────────────
  // // 禁止直接使用原生 <img> 标签，必须用 Next 内置 Image 组件做优化
    "next/no-img-element": "error",
    //   // 禁止用原生 <a> 跳转内部页面，必须用 Next Link 组件
    //   "next/no-html-link-for-pages": "error",
    //   // 禁止在页面中加载同步阻塞的 script 脚本，影响性能
    "next/no-sync-scripts": "error",
    //   // 禁止客户端组件直接写 async 顶层异步（Next13+ App Router 规范）
    //   "next/no-async-client-component": "error",
    //   // 禁止使用废弃的 <Head> 标签，App Router 统一用 metadata / generateMetadata
    //   "next/no-head-element": "error",
    //   // 禁止在 Document 的 Head 里单独写 title，统一用路由 metadata 管理
    //   "next/no-title-in-document-head": "error",
    //   // 禁止在页面内直接外链 css 标签，统一用模块样式 / 全局样式
    //   "next/no-css-tags": "error",
    //   // 禁止在页面自定义引入外部字体，遵循 Next 字体优化方案
    //   "next/no-page-custom-font": "error",
    //   // 检测 Next 内置 API、路由、配置常见拼写错误
    "next/no-typos": "error",
    //   // 强制 Google 字体设置合理的 display 加载策略，优化 FOIT 字体闪烁
    //   "next/google-font-display": "error",
    //   // 强制 Google 字体添加 preconnect 预连接，提升加载速度
    //   "next/google-font-preconnect": "error",
    //   // 禁止引入 Next 多余的自动 polyfill 冗余代码，减小打包体积
    //   "next/no-unwanted-polyfillio": "error",

    //   // ─────────────────────────────────
    //   // React 19 企业级规范
    //   // 强制函数式组件、Hook 最佳实践，淘汰老旧写法
    //   // ─────────────────────────────────
    //   // 禁止使用 forwardRef 高阶透传，React19 推荐新 ref 透传写法
    //   "react/no-forward-ref": "error",
    //   // 禁止使用类组件，强制全部用函数式组件 + Hooks
    //   "react/no-class-component": "error",
    //   // 禁止使用 createRef 老旧写法，统一用 useRef
    //   "react/no-create-ref": "error",
    //   // 禁止用 children 作为组件 props 传入，推荐嵌套标签写法
    //   "react/no-children-prop": "error",
    //   // 禁止用数组下标当 key，避免列表渲染错乱、副作用异常
    //   "react/no-array-index-key": "error",
    //   // 强制列表渲染必须给每一项设置 key，缺失直接报错
    //   "react/no-missing-key": "error",
    //   // 禁止列表出现重复 key，防止 React 渲染 Diff 异常
    //   "react/no-duplicate-key": "error",
    //   // 强制 useEffect / useCallback 依赖项完整，防止闭包陷阱
    //   "react/exhaustive-deps": "error",
    //   // 禁止在组件内部嵌套定义子组件，造成不必要重渲染
    //   "react/no-nested-component-definitions": "error",
    //   // 强制组件设置 displayName，便于调试工具识别组件名称
    //   "react/no-missing-component-display-name": "error",
    //   // 禁止无脑滥用 useCallback，没依赖变化时多余包裹
    //   "react/no-unnecessary-use-callback": "error",
    //   // 禁止无脑滥用 useMemo，无计算开销时多余缓存
    //   "react/no-unnecessary-use-memo": "error",

    //   // ─────────────────────────────────
    //   // React DOM 安全规范
    //   // 防止 XSS、样式、交互安全隐患
    //   // ─────────────────────────────────
    //   // 禁止危险的 dangerouslySetInnerHTML，避免 XSS 注入攻击
    //   "react-dom/no-dangerously-set-innerhtml": "error",
    //   // 禁止新标签页跳转不加 rel="noopener noreferrer"，安全漏洞防护
    //   "react-dom/no-unsafe-target-blank": "error",
    //   // 强制 button 必须指定 type（button/submit/reset），防止默认提交行为错乱
    //   "react-dom/no-missing-button-type": "error",
    //   // 禁止 iframe 缺少安全沙箱配置，防止跨域安全风险
    //   "react-dom/no-unsafe-iframe-sandbox": "error",

    //   // ─────────────────────────────────
    //   // Web API 内存泄漏防护
    //   // 强制在组件卸载时清理定时器、事件监听
    //   // ─────────────────────────────────
    //   // 强制移除组件挂载的事件监听，防止内存泄漏
    //   "react-web-api/no-leaked-event-listener": "error",
    //   // 强制清理 setInterval 定时器，组件卸载必清除
    //   "react-web-api/no-leaked-interval": "error",
    //   // 强制清理 setTimeout 延时器，避免卸载后回调还执行
    //   "react-web-api/no-leaked-timeout": "error",

    //   // ─────────────────────────────────
    //   // 项目统一命名规范
    //   // 约束 Context、Ref 命名风格，团队统一
    //   // ─────────────────────────────────
    //   // 约束 React Context 变量命名固定格式
    //   "react-naming-convention/context-name": "error",
    //   // 约束 useRef 变量命名规范，统一团队写法
    //   "react-naming-convention/ref-name": "error",

    // 通用规则
    // React19通用规范

    // JSX 属性换行规则：单行最多2个属性,多行时每行只能1个属性
    "react/jsx-max-props-per-line": ["error", {
      singleline: 2,
      multiline: 1,
    }],

    // JSX 内部缩进强制使用 2 个空格
    "react/jsx-indent": ["error", 2],
    // JSX 属性缩进强制使用 2 个空格
    "react/jsx-indent-props": ["error", 2],
    // 组件名必须使用大驼峰 PascalCase（如 UserCard、Button）
    "react/component-name-casing": ["error", "PascalCase"],
    // 没有子元素的标签必须自闭合（如 <div /> 而不是 <div></div>）
    "react/self-closing-comp": "error",
    // 禁止不必要的空片段 <></>（能不用就不用，更简洁）
    "react/jsx-no-useless-fragment": "error",
     // 禁止定义了却没使用的变量（避免代码冗余）
    "react/no-unused-vars": "error",
    // 警告使用危险的 dangerouslySetInnerHTML（防止 XSS）
    "react/no-danger": "warn",

    // TypeScript 通用规范
    // 允许重复声明变量（宽松一点，不报错）
    "ts/no-redeclare": "off",
     // 类型定义必须用 type，不能用 interface（个人开发默认关闭,团队统一风格使用）
    // "ts/consistent-type-definitions": ["error", "type"],
    // 使用 console.log 只警告，不报错
    "no-console": ["warn"],
    // 允许在文件最顶层使用 await（顶层 await）
    "antfu/no-top-level-await": "off",
    // 不强制要求使用 global.process（宽松）
    "node/prefer-global/process": "off",
    // 禁止直接使用 process.env（必须封装后使用，更安全）
    "node/no-process-env": ["error"],
  },
  // 自动排序
  // 自动排序 import 引入语句（整洁规范）
 "perfectionist/sort-imports": ["error", {
      tsconfigRootDir: ".",
    }],

    // 文件命名规范
     // 文件名必须使用 kebab-case（如 user-profile.tsx）
      "unicorn/filename-case": ["error", {
      case: "kebabCase",
      ignore: ["AGENTS.md","CLADUDE.md","SKILL.md","README.md", "next.config.js"], // 允许特例文件名不遵守 kebab-case
    }],
});
