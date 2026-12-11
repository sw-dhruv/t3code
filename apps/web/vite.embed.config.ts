import { defineConfig, mergeConfig, type ConfigEnv, type UserConfig } from "vite-plus";

import baseConfig from "./vite.config";
import { embedCssScopePlugin } from "./vite/embedCssScope";

export default defineConfig(async (env: ConfigEnv) => {
  const base = (
    typeof baseConfig === "function" ? await baseConfig(env) : await baseConfig
  ) as UserConfig;
  return mergeConfig(base, {
    base: "./",
    plugins: [embedCssScopePlugin()],
    publicDir: false,
    build: {
      outDir: "dist-embed",
      sourcemap: false,
      rolldownOptions: {
        input: { "t3-workbench": "src/embed/index.ts" },
        preserveEntrySignatures: "exports-only",
        output: {
          entryFileNames: "[name].js",
        },
      },
    },
  } satisfies UserConfig);
});
