import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), "");

  return {
    plugins: [
      react(),
      {
        name: "anthropic-local-proxy",
        configureServer(server) {
          server.middlewares.use("/api/anthropic", async (req, res) => {
            if (req.method !== "POST") {
              res.statusCode = 405;
              res.end("Method Not Allowed");
              return;
            }

            const apiKey = env.ANTHROPIC_API_KEY;
            if (!apiKey) {
              res.statusCode = 500;
              res.setHeader("Content-Type", "application/json");
              res.end(JSON.stringify({
                error: {
                  message: "Missing ANTHROPIC_API_KEY. Add it to .env.local to enable AI roleplay."
                }
              }));
              return;
            }

            let body = "";
            req.on("data", chunk => { body += chunk; });
            req.on("end", async () => {
              try {
                const upstream = await fetch("https://api.anthropic.com/v1/messages", {
                  method: "POST",
                  headers: {
                    "Content-Type": "application/json",
                    "x-api-key": apiKey,
                    "anthropic-version": "2023-06-01"
                  },
                  body
                });

                const text = await upstream.text();
                res.statusCode = upstream.status;
                res.setHeader("Content-Type", upstream.headers.get("content-type") || "application/json");
                res.end(text);
              } catch (error) {
                res.statusCode = 500;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ error: { message: error?.message || String(error) } }));
              }
            });
          });
        }
      }
    ],
    server: {
      port: 5173,
      open: true
    }
  };
});
