import { defineConfig, loadEnv } from "@rsbuild/core";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";

const { parsed } = loadEnv({
    cwd: path.resolve("../..")
});

// The values are stringified because Rsbuild replaces the text as-is. An object is always provided,
// to ensure "process.env" is always available.
const environmentVariables = Object.fromEntries(Object.entries(parsed).map(([key, value]) => [key, JSON.stringify(value)]));

export default defineConfig({
    mode: "development",
    dev: {
        assetPrefix: "/",
        lazyCompilation: false,
        hmr: true
    },
    server: {
        host: "localhost",
        port: 8080,
        historyApiFallback: true
    },
    source: {
        entry: {
            index: path.resolve("./src/index.tsx")
        },
        define: {
            "process.env": environmentVariables
        }
    },
    output: {
        target: "web",
        minify: false,
        sourceMap: {
            js: "cheap-module-source-map",
            css: true
        }
    },
    html: {
        template: path.resolve("./public/index.html")
    },
    plugins: [pluginReact({ fastRefresh: true })]
});
