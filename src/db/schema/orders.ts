import {
    doublePrecision,
    integer,
    pgEnum,
    pgTable,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";

export const methodOrderMenu = pgEnum("order_method", [
    "pix",
    "debit",
    "credit",
    "cash",
]);

export const orders = pgTable("orders", {
    id: uuid("id").primaryKey().defaultRandom(),
    code: integer("code").notNull(),
    totalPrice: doublePrecision("totalPrice").notNull().default(0),
    method: methodOrderMenu("method").notNull(),
    deletedAt: timestamp("deleted_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Order = typeof orders.$inferSelect;
export type NewOrder = typeof orders.$inferInsert;
