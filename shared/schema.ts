import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, date } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  username: text("username").notNull().unique(),
  password: text("password").notNull(),
});

export const insertUserSchema = createInsertSchema(users).pick({
  username: true,
  password: true,
});

export type InsertUser = z.infer<typeof insertUserSchema>;
export type User = typeof users.$inferSelect;

export interface Event {
  id: string;
  title: string;
  date: string;
  endDate?: string;
  location: string;
  venue: string;
  description: string;
  registrationUrl?: string;
  status: "upcoming" | "past" | "registration_open";
  imageUrl?: string;
  categories: string[];
}

export interface MatchResult {
  player1: string;
  player2: string;
  scores: {
    tableTennis: { player1: number; player2: number };
    badminton: { player1: number; player2: number };
    squash: { player1: number; player2: number };
    tennis: { player1: number; player2: number };
  };
  total: { player1: number; player2: number };
  winner: "player1" | "player2";
}

export interface TournamentResult {
  id: string;
  eventId: string;
  eventTitle: string;
  date: string;
  location: string;
  category: string;
  matches: MatchResult[];
}

export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  imageUrl?: string;
  tags: string[];
}

export interface GalleryImage {
  id: string;
  url: string;
  caption: string;
  eventId?: string;
  eventName?: string;
  date: string;
  photographer?: string;
}

export interface Partner {
  id: string;
  name: string;
  description: string;
  logoUrl?: string;
  link?: string;
}

export interface ContactInfo {
  email: string;
  facebook: string;
  instagram: string;
  president: string;
}

export const insertEventSchema = z.object({
  title: z.string().min(1),
  date: z.string(),
  endDate: z.string().optional(),
  location: z.string().min(1),
  venue: z.string().min(1),
  description: z.string(),
  registrationUrl: z.string().url().optional(),
  status: z.enum(["upcoming", "past", "registration_open"]),
  imageUrl: z.string().optional(),
  categories: z.array(z.string()),
});

export type InsertEvent = z.infer<typeof insertEventSchema>;

export const insertNewsSchema = z.object({
  title: z.string().min(1),
  excerpt: z.string().min(1),
  content: z.string().min(1),
  date: z.string(),
  author: z.string().min(1),
  imageUrl: z.string().optional(),
  tags: z.array(z.string()),
});

export type InsertNews = z.infer<typeof insertNewsSchema>;
