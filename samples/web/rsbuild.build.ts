import { defineConfig, loadEnv } from "@rsbuild/core";
import { pluginImageCompress } from "@rsbuild/plugin-image-compress";
import { pluginReact } from "@rsbuild/plugin-react";
import path from "node:path";

const { parsed } = loadEnv({
    cwd: path.resolve("../..")
});

// The values are stringified because Rsbuild replaces the text as-is. An object is always provided,
// to ensure "process.env" is always available.
const environmentVariables = Object.fromEntries(Object.entries(parsed).map(([key, value]) => [key, JSON.stringify(value)]));

export default defineConfig({
    mode: "production",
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
        distPath: {
            root: path.resolve("./dist")
        },
        cleanDistPath: true,
        assetPrefix: "/",
        minify: true,
        sourceMap: {
            js: "source-map",
            css: true
        },
        // The polyfills come from the "core-js" dependency.
        polyfill: "usage"
    },
    splitChunks: {
        preset: "per-package",
        chunks: "all"
    },
    html: {
        template: path.resolve("./public/index.html")
    },
    plugins: [pluginReact({ fastRefresh: false }), pluginImageCompress(["jpeg", "png", "ico", "svg"])]
});
