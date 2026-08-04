// schema/moves.ts
import {
    doublePrecision,
    pgEnum,
    pgTable,
    text,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";
import { orders } from "./orders";

export const moveTypeEnum = pgEnum("move_type", ["in", "out"]);

// "sale" é gerada automaticamente pelo sistema, as demais são manuais
export const moveCategoryEnum = pgEnum("move_category", [
    "sale",
    "expense",
    "withdrawal",
    "supply",
    "other",
]);

export const moves = pgTable("moves", {
    id: uuid("id").primaryKey().defaultRandom(),
    type: moveTypeEnum("type").notNull(),
    category: moveCategoryEnum("category").notNull(),
    amount: doublePrecision("amount").notNull(),
    description: text("description"),
    orderId: uuid("order_id").references(() => orders.id),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at"),
    deletedAt: timestamp("deletedAt"),
});

export type Move = typeof moves.$inferSelect;
export type NewMove = typeof moves.$inferInsert;
