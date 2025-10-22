import Fastify from "fastify";
import cors from "@fastify/cors";
import fastifyStatic from "@fastify/static";
import { fileURLToPath } from "url";
import { dirname, join } from "path";
import dotenv from "dotenv";
import connectDB from "./config/database.js";

import { registerHealthRoutes } from "./routes/health.route.js";
import { registerProductRoutes } from "./routes/product.routes.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = Fastify({
  logger: {
    transport:
      process.env.NODE_ENV === "development"
        ? { target: "pino-pretty" }
        : undefined,
  },
});

async function buildServer() {
  await app.register(cors, {
    origin: process.env.CORS_ORIGIN?.split(",") ?? true,
    credentials: true,
  });

  await app.register(fastifyStatic, {
    root: join(__dirname, "public"),
    prefix: "/public/",
  });

  registerHealthRoutes(app);
  registerProductRoutes(app);

  app.get("/", async () => ({ ok: true, service: "apple-backend" }));
}

async function start() {
  try {
    await connectDB();
    await buildServer();

    const port = process.env.PORT;
    const host = "0.0.0.0";

    await app.listen({ port, host });
    app.log.info(`Server listening on ${port}`);
  } catch (error) {
    app.log.error(error);
    process.exit(1);
  }
}

start();
