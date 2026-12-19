import { Hono } from "hono";
import { cors } from "hono/cors";
import { createAuth } from "./lib/auth";
import onboardingRoute from "./routes/onboarding";
import bugReportsRoute from "./routes/bug-reports";

type AppEnv = {
  Bindings: CloudflareBindings;
};

const app = new Hono<AppEnv>();

app.use(
  "/api/*",
  cors({
    origin: "http://localhost:3000",
    allowHeaders: ["Content-Type", "Authorization"],
    allowMethods: ["GET", "POST", "PUT", "OPTIONS"],
    credentials: true,
  }),
);

app.all("/api/auth/*", (c) => {
  return createAuth(c.env).handler(c.req.raw);
});

app.route("/api/onboarding", onboardingRoute);
app.route("/api/bug-reports", bugReportsRoute);

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

export default app;