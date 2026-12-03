import { sql } from "drizzle-orm";
import { integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
import { user } from "./auth-schema";

export const studentProfiles = sqliteTable("student_profiles", {
  id: text("id").primaryKey(),
  userId: text("user_id")
    .notNull()
    .unique()
    .references(() => user.id, { onDelete: "cascade" }),
  preferredName: text("preferred_name").notNull(),
  currentLevel: text("current_level").notNull(),
  schoolName: text("school_name"),
  schoolLocation: text("school_location"),
  intendedMajor: text("intended_major"),
  intendedInstitution: text("intended_institution"),
  targetScore: integer("target_score").notNull(),
  targetYear: integer("target_year").notNull(),
  exams: text("exams", { mode: "json" }).$type<string[]>().notNull(),
  subjects: text("subjects", { mode: "json" }).$type<string[]>().notNull(),
  createdAt: integer("created_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .notNull(),
  updatedAt: integer("updated_at", { mode: "timestamp_ms" })
    .default(sql`(cast(unixepoch('subsecond') * 1000 as integer))`)
    .$onUpdate(() => /* @__PURE__ */ new Date())
    .notNull(),
});

