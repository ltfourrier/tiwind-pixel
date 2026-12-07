import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Consume @tiwind/pixel from source so the playground gets HMR and does not
// depend on the package build. Drop these aliases to consume dist instead.
const pixelSrc = (path: string) =>
    fileURLToPath(new URL(`../../packages/pixel/src/${path}`, import.meta.url));

export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: [
            { find: /^@tiwind\/pixel\/styles\.css$/, replacement: pixelSrc("tokens.css") },
            { find: /^@tiwind\/pixel$/, replacement: pixelSrc("index.ts") },
        ],
    },
});
