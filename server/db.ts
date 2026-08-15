import { eq } from "drizzle-orm";
import { drizzle } from "drizzle-orm/mysql2";
import { InsertUser, profiles, users } from "../drizzle/schema";
import { ENV } from './_core/env';
import type { UpdateProfileInput } from "./profileSchemas";

let _db: ReturnType<typeof drizzle> | null = null;

// Lazily create the drizzle instance so local tooling can run without a DB.
export async function getDb() {
  if (!_db && process.env.DATABASE_URL) {
    try {
      _db = drizzle(process.env.DATABASE_URL);
    } catch (error) {
      console.warn("[Database] Failed to connect:", error);
      _db = null;
    }
  }
  return _db;
}

export async function upsertUser(user: InsertUser): Promise<void> {
  if (!user.openId) {
    throw new Error("User openId is required for upsert");
  }

  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot upsert user: database not available");
    return;
  }

  try {
    const values: InsertUser = {
      openId: user.openId,
    };
    const updateSet: Record<string, unknown> = {};

    const textFields = ["name", "email", "loginMethod"] as const;
    type TextField = (typeof textFields)[number];

    const assignNullable = (field: TextField) => {
      const value = user[field];
      if (value === undefined) return;
      const normalized = value ?? null;
      values[field] = normalized;
      updateSet[field] = normalized;
    };

    textFields.forEach(assignNullable);

    if (user.lastSignedIn !== undefined) {
      values.lastSignedIn = user.lastSignedIn;
      updateSet.lastSignedIn = user.lastSignedIn;
    }
    if (user.role !== undefined) {
      values.role = user.role;
      updateSet.role = user.role;
    } else if (user.openId === ENV.ownerOpenId) {
      values.role = 'admin';
      updateSet.role = 'admin';
    }

    if (!values.lastSignedIn) {
      values.lastSignedIn = new Date();
    }

    if (Object.keys(updateSet).length === 0) {
      updateSet.lastSignedIn = new Date();
    }

    await db.insert(users).values(values).onDuplicateKeyUpdate({
      set: updateSet,
    });
  } catch (error) {
    console.error("[Database] Failed to upsert user:", error);
    throw error;
  }
}

export async function getUserByOpenId(openId: string) {
  const db = await getDb();
  if (!db) {
    console.warn("[Database] Cannot get user: database not available");
    return undefined;
  }

  const result = await db.select().from(users).where(eq(users.openId, openId)).limit(1);

  return result.length > 0 ? result[0] : undefined;
}

function defaultProfileName(name: string | null, email: string | null) {
  const cleanedName = name?.trim();
  if (cleanedName) return cleanedName.slice(0, 160);

  const emailPrefix = email?.split("@")[0]?.trim();
  return emailPrefix ? emailPrefix.slice(0, 160) : "FinTrack member";
}

export async function getOrCreateProfile(input: {
  userId: number;
  name: string | null;
  email: string | null;
}) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database connection is unavailable");
  }

  const existing = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, input.userId))
    .limit(1);

  if (existing[0]) return existing[0];

  await db.insert(profiles).values({
    userId: input.userId,
    fullName: defaultProfileName(input.name, input.email),
    currency: "USD",
  });

  const created = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, input.userId))
    .limit(1);

  if (!created[0]) {
    throw new Error("Profile creation did not return a record");
  }

  return created[0];
}

export async function updateProfileForUser(
  userId: number,
  input: UpdateProfileInput,
) {
  const db = await getDb();
  if (!db) {
    throw new Error("Database connection is unavailable");
  }

  await db
    .update(profiles)
    .set({
      fullName: input.fullName,
      currency: input.currency,
    })
    .where(eq(profiles.userId, userId));

  const updated = await db
    .select()
    .from(profiles)
    .where(eq(profiles.userId, userId))
    .limit(1);

  if (!updated[0]) {
    throw new Error("Profile not found");
  }

  return updated[0];
}
