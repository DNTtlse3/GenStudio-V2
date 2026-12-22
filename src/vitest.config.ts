import { defineConfig } from "vitest/config";
import { loadEnv } from "vite";
import { fileURLToPath, URL } from "node:url";

export default defineConfig(() => {
    const env = loadEnv("test", process.cwd(), "");

    return {
        resolve: {
            alias: {
                "@": fileURLToPath(new URL(".", import.meta.url)),
            },
        },

        test: {
            environment: "node",
            env,
        },
    };
});
