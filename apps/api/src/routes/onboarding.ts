import { Hono } from "hono";
import { drizzle } from "drizzle-orm/d1";
import { eq } from "drizzle-orm";
import * as schema from "../db/schema";
import { studentProfiles, user } from "../db/schema";
import { requireAuth } from "../middleware/auth";

type OnboardingEnv = {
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

function toOptionalText(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

function toStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value
    .filter((item): item is string => typeof item === "string")
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

const onboardingRoute = new Hono<OnboardingEnv>();

onboardingRoute.get("/status", requireAuth, async (c) => {
  const authuser = c.get("user");
  const db = drizzle(c.env.examinr, { schema });

  const existing = await db
    .select({ id: studentProfiles.id })
    .from(studentProfiles)
    .where(eq(studentProfiles.userId, authuser.id))
    .get();

  return c.json({ completed: Boolean(existing) });
});

onboardingRoute.post("/", requireAuth, async (c) => {
  const authUser = c.get("user");
  const db = drizzle(c.env.examinr, { schema });

  const existing = await db
    .select({ id: studentProfiles.id })
    .from(studentProfiles)
    .where(eq(studentProfiles.userId, authUser.id))
    .get();

  if (existing) {
    return c.json({ message: "onboarding already completed" }, 409);
  }

  const body = await c.req.json().catch(() => null);

  if (!body || typeof body !== "object") {
    return c.json({ message: "Invalid request body" }, 400);
  }

  const payload = body as Record<string, unknown>;

  const fullname = toOptionalText(payload.fullname);
  const preferredName = toOptionalText(payload.preferedname);
  const profilePicUrl = toOptionalText(payload.profilepicurl);
  const currentLevel = toOptionalText(payload.currentlevel);
  const isNotInSchool = currentLevel === "not_in_school";
  const schoolName = isNotInSchool ? null : toOptionalText(payload.schoolname);
  const schoolLocation = isNotInSchool
    ? null
    : toOptionalText(payload.schoollocation);
  const intendedMajor = toOptionalText(payload.intendedmajor);
  const intendedInstitution = toOptionalText(payload.intendedinstitution);

  const rawScore =
    typeof payload.targetscore === "number"
      ? payload.targetscore
      : typeof payload.targetscore === "string"
        ? Number(payload.targetscore.trim())
        : NaN;
  const rawYear =
    typeof payload.targetyear === "number"
      ? payload.targetyear
      : typeof payload.targetyear === "string"
        ? Number(payload.targetyear.trim())
        : NaN;

  const exams = toStringArray(payload.exams);
  const subjects = toStringArray(payload.subjects);

  if (!fullname || !preferredName) {
    return c.json(
      { message: "Full name and preferred name are required" },
      400,
    );
  }

  if (!currentLevel) {
    return c.json({ message: "Current level is required" }, 400);
  }

  if (!Number.isInteger(rawScore) || rawScore <= 0) {
    return c.json(
      { message: "Target score must be a valid positive whole number" },
      400,
    );
  }

  if (!Number.isInteger(rawYear) || rawYear < 2024) {
    return c.json({ message: "Target year must be a valid year" }, 400);
  }

  if (exams.length === 0) {
    return c.json({ message: "At least one target exam is required" }, 400);
  }

  if (subjects.length === 0) {
    return c.json({ message: "At least one subject is required" }, 400);
  }

  await db
    .update(user)
    .set({
      name: fullname,
      ...(profilePicUrl ? { image: profilePicUrl } : {}),
    })
    .where(eq(user.id, authUser.id));

  const now = new Date();

  const [profile] = await db
    .insert(studentProfiles)
    .values({
      id: crypto.randomUUID(),
      userId: authUser.id,
      preferredName,
      currentLevel,
      schoolName,
      schoolLocation,
      intendedMajor,
      intendedInstitution,
      targetScore: rawScore,
      targetYear: rawYear,
      exams,
      subjects,
      createdAt: now,
      updatedAt: now,
    })
    .returning();

  return c.json({ success: true, profile });
});

export default onboardingRoute;

