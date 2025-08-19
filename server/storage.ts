import {
  users,
  businessCards,
  type User,
  type UpsertUser,
  type BusinessCard,
  type InsertBusinessCard,
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, sql } from "drizzle-orm";
import { randomBytes } from "crypto";

export interface IStorage {
  // User operations - mandatory for Replit Auth
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Business card operations
  createBusinessCard(userId: string, cardData: InsertBusinessCard): Promise<BusinessCard>;
  getBusinessCard(id: string): Promise<BusinessCard | undefined>;
  getBusinessCardByHash(hash: string): Promise<BusinessCard | undefined>;
  getUserBusinessCards(userId: string): Promise<BusinessCard[]>;
  updateBusinessCard(id: string, cardData: Partial<InsertBusinessCard>): Promise<BusinessCard>;
  deleteBusinessCard(id: string): Promise<void>;
  incrementViewCount(hash: string): Promise<void>;
}

export class DatabaseStorage implements IStorage {
  // User operations - mandatory for Replit Auth
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Business card operations
  async createBusinessCard(userId: string, cardData: InsertBusinessCard): Promise<BusinessCard> {
    const hash = this.generateUniqueHash();
    const [card] = await db
      .insert(businessCards)
      .values({
        ...cardData,
        userId,
        hash,
      })
      .returning();
    return card;
  }

  async getBusinessCard(id: string): Promise<BusinessCard | undefined> {
    const [card] = await db
      .select()
      .from(businessCards)
      .where(eq(businessCards.id, id));
    return card;
  }

  async getBusinessCardByHash(hash: string): Promise<BusinessCard | undefined> {
    const [card] = await db
      .select()
      .from(businessCards)
      .where(eq(businessCards.hash, hash));
    return card;
  }

  async getUserBusinessCards(userId: string): Promise<BusinessCard[]> {
    return await db
      .select()
      .from(businessCards)
      .where(eq(businessCards.userId, userId))
      .orderBy(desc(businessCards.updatedAt));
  }

  async updateBusinessCard(id: string, cardData: Partial<InsertBusinessCard>): Promise<BusinessCard> {
    const [card] = await db
      .update(businessCards)
      .set({
        ...cardData,
        updatedAt: new Date(),
      })
      .where(eq(businessCards.id, id))
      .returning();
    return card;
  }

  async deleteBusinessCard(id: string): Promise<void> {
    await db.delete(businessCards).where(eq(businessCards.id, id));
  }

  async incrementViewCount(hash: string): Promise<void> {
    await db
      .update(businessCards)
      .set({
        viewCount: sql`${businessCards.viewCount} + 1`,
      })
      .where(eq(businessCards.hash, hash));
  }

  private generateUniqueHash(): string {
    return randomBytes(8).toString('hex');
  }
}

export const storage = new DatabaseStorage();
