import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const players = pgTable("players", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  uid: text("uid").notNull().unique(),
  name: text("name").notNull(),
  likes: integer("likes").notNull().default(0),
});

export const insertPlayerSchema = createInsertSchema(players).pick({
  uid: true,
  name: true,
  likes: true,
});

export const likesRequestSchema = z.object({
  uid: z.string().min(1, "معرف الحساب مطلوب"),
});

export type InsertPlayer = z.infer<typeof insertPlayerSchema>;
export type Player = typeof players.$inferSelect;
export type LikesRequest = z.infer<typeof likesRequestSchema>;

// Player info from external API
export interface PlayerInfo {
  name: string;
  likes: number;
  uid: string;
}
