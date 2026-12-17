import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const githubApiDevPlugin = (token) => ({
  name: "github-api-dev",
  configureServer(server) {
    server.middlewares.use("/api/github", async (req, res, next) => {
      try {
        const { handleGithubRequest } =
          await server.ssrLoadModule("/api/github.js");
        await handleGithubRequest(req, res, token);
      } catch (error) {
        next(error);
      }
    });
  },
});

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, "");

  return {
    plugins: [react(), tailwindcss(), githubApiDevPlugin(env.GITHUB_TOKEN)],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});
