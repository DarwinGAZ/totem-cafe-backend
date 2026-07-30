import {
    boolean,
    doublePrecision,
    integer,
    numeric,
    pgTable,
    text,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";
import { categories } from "./categories";

export const products = pgTable("products", {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    categoryId: uuid("categoryId")
        .notNull()
        .references(() => categories.id),
    description: text("description"),
    available: boolean("available").notNull().default(false),
    image: text("image"),
    unitPrice: doublePrecision("unitPrice").notNull(),
    quantity: integer("quantity").notNull().default(0),
    deletedAt: timestamp("deleted_at"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
    updatedAt: timestamp("updated_at").notNull().defaultNow(),
});

export type Product = typeof products.$inferSelect;
export type NewProduct = typeof products.$inferInsert;
