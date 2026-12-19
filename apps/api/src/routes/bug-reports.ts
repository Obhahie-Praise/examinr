import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import * as schema from "../db/schema";
import { bugReports } from "../db/schema";
import { requireAuth } from "../middleware/auth";

type BugReportEnv = {
  Bindings: CloudflareBindings;
  Variables: {
    user: {
      id: string;
      name: string;
      email: string;
      image?: string | null;
    };
  };
};

const allowedcategories = ["bug", "content issue", "suggestion", "other"];

function totext(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function tostringarray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

const bugReportsRoute = new Hono<BugReportEnv>();

bugReportsRoute.post("/", requireAuth, async (c) => {
  const authuser = c.get("user");
  const body = await c.req.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return c.json({ message: "invalid request body" }, 400);
  }

  const payload = body as Record<string, unknown>;
  const category = totext(payload.category)?.toLowerCase() ?? "";
  const title = totext(payload.title);
  const description = totext(payload.description);
  const pageurl = totext(payload.page_url);
  const browserinfo = totext(payload.browser_info);
  const screenshots = tostringarray(payload.screenshots);

  if (!allowedcategories.includes(category)) {
    return c.json({ message: "please select a valid bug category" }, 400);
  }

  if (!title) {
    return c.json({ message: "short title is required" }, 400);
  }

  if (!description) {
    return c.json({ message: "problem description is required" }, 400);
  }

  const db = drizzle(c.env.examinr, { schema });
  const now = new Date();

  const [report] = await db
    .insert(bugReports)
    .values({
      id: crypto.randomUUID(),
      userId: authuser.id,
      category,
      title,
      description,
      pageUrl: pageurl,
      screenshots: screenshots.length > 0 ? screenshots : null,
      browserInfo: browserinfo,
      status: "open",
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  return c.json({ success: true, report }, 201);
});

export default bugReportsRoute;
