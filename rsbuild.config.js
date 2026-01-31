import { defineConfig } from "@rsbuild/core";
import { pluginReact } from"@rsbuild/plugin-react";
import { pluginNodePolyfill } from "@rsbuild/plugin-node-polyfill";

// Docs: https://rsbuild.rs/config/
export default defineConfig({
  source: {
      entry: {index: './src/index.jsx'}
    },
  plugins: [pluginReact(), pluginNodePolyfill()],
});
