import { defineConfig, loadEnv } from "vite";
import path from "node:path";
import uni from "@dcloudio/vite-plugin-uni";
import AutoImport from "unplugin-auto-import/vite";
// import UniRouter from "unplugin-uni-router/vite";
import UniHelperPages from "@uni-helper/vite-plugin-uni-pages";
import UnoCSS from "unocss/vite";
// https://github.com/uni-helper
import UniManifest from "@uni-helper/vite-plugin-uni-manifest";
import UniLayouts from "@uni-helper/vite-plugin-uni-layouts";
import UniComponents from "@uni-helper/vite-plugin-uni-components";
import { WotResolver } from "@uni-helper/vite-plugin-uni-components/resolvers";

// https://vitejs.dev/config/
export default ({ command, mode }) => {
  console.log("🚀 Current mode:", mode); // 添加调试信息
  console.log("🚀 Current command:", command);

  // 明确指定环境文件目录
  const envDir = path.resolve(process.cwd());
  const env = loadEnv(mode, envDir, "");

  console.log("🚀 Loaded env:", {
    // 添加调试信息
    VITE_APP_API_BASEURL: env.VITE_APP_API_BASEURL,
    VITE_APP_ENV: env.VITE_APP_ENV
  });

  // 更精确的模式判断
  const isDevelopment = mode === "development";
  const isProduction = mode === "production";
  const isGray = mode === "gray";
  const isBuild = command === "build";

  const {
    VITE_APP_API_BASEURL,
    VITE_APP_PROXY,
    VITE_APP_PROXY_PREFIX,
    VITE_DELETE_CONSOLE,
    VITE_SHOW_SOURCEMAP,
    VITE_APP_PORT
  } = env;
  return defineConfig({
    // 明确指定环境文件目录
    envDir,
    envPrefix: "VITE_", // 明确指定环境变量前缀

    build: {
      /** 解决 Windows 下开发模式控制台提示崩溃的问题 */
      ...(isDevelopment && !isBuild
        ? {
            watch: {
              exclude: ["node_modules/**", "/__uno.css"]
            }
          }
        : {}),
      // minify: false,
      // 方便非h5端调试
      sourcemap: VITE_SHOW_SOURCEMAP === "true", // 默认是false
      target: "es6",
      // 开发环境不用压缩
      minify: isDevelopment ? false : "terser",
      terserOptions: {
        compress: {
          // 开发和灰度环境保留console，生产环境根据配置决定
          drop_console: isProduction ? VITE_DELETE_CONSOLE === "true" : false,
          drop_debugger: !isDevelopment
        }
      }
    },
    resolve: {
      alias: {
        "@": path.resolve("./src"),
        "@root": path.resolve("./"),
        "@img": path.resolve("./src/static/images")
      }
    },
    plugins: [
      UniComponents({
        dts: false,
        // resolvers: [WotResolver()]
        resolvers: [WotResolver()],
        // dts: "src/components.d.ts",
        dirs: ["src/components"],
        directoryAsNamespace: true
      }),
      // UniHelperPages({
      //   dts: "src/uni-pages.j.ts",
      //   subPackages: ["src/subPages/indexSubPages"]
      // }),
      UniHelperPages({
        dts: false
      }),
      UniLayouts(),
      UniManifest(),
      // UniRouter(),
      // UniKuRoot(),
      uni(),
      AutoImport({
        // dts: "src/auto-imports.d.ts",
        dts: false,
        imports: [
          "vue",
          "uni-app",
          "@vueuse/core",
          "pinia",
          {
            "@/api": ["useRequest"]
          },
          {
            from: "uni-mini-router",
            imports: ["createRouter", "useRouter", "useRoute"]
          },
          {
            from: "wot-design-uni",
            imports: ["useToast", "useMessage", "useNotify", "CommonUtil"]
          }
        ],
        dirs: [
          "src/store/modules/**",
          "src/hooks/**",
          "src/router/helper.js",
          "src/composables",
          "src/utils",
          "src/store",
          "src/api"
        ],
        vueTemplate: true,
        eslintrc: {
          enabled: true,
          globalsPropValue: true
        }
      }),
      UnoCSS()
    ],
    server: {
      host: "0.0.0.0",
      port: VITE_APP_PORT,
      hmr: true,
      open: true,
      cors: true, // 允许跨源
      // 仅 H5 端生效，其他端不生效（其他端走build，不走devServer)
      proxy: JSON.parse(VITE_APP_PROXY || "false")
        ? {
            [VITE_APP_PROXY_PREFIX]: {
              target: VITE_APP_API_BASEURL,
              changeOrigin: true,
              rewrite: (path) => path.replace(new RegExp(`^${VITE_APP_PROXY_PREFIX}`), "")
            }
          }
        : undefined
    },
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `@import "nutui-uniapp/styles/variables.scss";`,
          api: "modern-compiler",
          // 忽略警告提示
          silenceDeprecations: ["legacy-js-api", "import"]
        }
      }
    }
  });
};
