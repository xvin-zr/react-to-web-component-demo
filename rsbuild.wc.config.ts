import { defineConfig } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";

export default defineConfig({
  plugins: [pluginReact()],

  source: {
    entry: {
      cmdk: "./src/register/cmdk.tsx",
    },
  },

  output: {
    distPath: {
      root: "dist-webcomponent",
      js: ".",
    },
    filename: {
      js: "cmdk.js",
    },
    filenameHash: false,
    legalComments: "inline",
  },

  performance: {
    chunkSplit: {
      strategy: "all-in-one",
    },
  },

  tools: {
    htmlPlugin: false,
  },
});
