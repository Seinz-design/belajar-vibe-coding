import { Elysia } from "elysia";
import { cors } from "@elysiajs/cors";
import { userRoutes } from "./routes";
import env from "./env";

const app = new Elysia()
  .use(cors())
  .get("/", () => ({ message: "Hello from Elysia! 🦊" }))
  .use(userRoutes)
  .listen(env.PORT);

console.log(`🦊 Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
