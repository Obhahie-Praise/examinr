import { Hono } from "hono";
import { cors } from "hono/cors";
import { createAuth } from "./lib/auth";

type AppEnv = {
  Bindings: CloudflareBindings;
};

const app = new Hono<AppEnv>();

app.use(
  "/api/auth/*",
  cors({
    origin: "http://localhost:3000",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  }),
);

app.all("/api/auth/*", (c) => {
  return createAuth(c.env).handler(c.req.raw);
});

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

export default app;