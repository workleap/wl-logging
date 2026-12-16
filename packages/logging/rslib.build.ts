import { defineConfig } from "@rslib/core";
import path from "node:path";

// The package is compiled file by file (bundleless) from its tsconfig.build.json file.
export default defineConfig({
    mode: "production",
    lib: [
        {
            format: "esm",
            syntax: "esnext",
            bundle: false,
            dts: true
        }
    ],
    source: {
        entry: {
            index: "./src/**"
        },
        tsconfigPath: path.resolve("./tsconfig.build.json")
    },
    output: {
        target: "web",
        distPath: {
            root: "./dist"
        },
        cleanDistPath: true,
        minify: false,
        sourceMap: {
            js: "source-map",
            css: true
        }
    }
});
