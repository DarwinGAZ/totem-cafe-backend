import {
    doublePrecision,
    integer,
    pgTable,
    text,
    timestamp,
    uuid,
} from "drizzle-orm/pg-core";
import { orders } from "./orders";
import { products } from "./products";

export const orderItems = pgTable("order_items", {
    id: uuid("id").primaryKey().defaultRandom(),
    orderId: uuid("orderId")
        .notNull()
        .references(() => orders.id),
    productId: uuid("productId")
        .notNull()
        .references(() => products.id),
    // snapshot: garante que o pedido não muda de valor se o produto for editado depois
    productName: text("productName").notNull(),
    unitPrice: doublePrecision("unitPrice").notNull(),
    quantity: integer("quantity").notNull(),
    subtotal: doublePrecision("subtotal").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
});

export type OrderItem = typeof orderItems.$inferSelect;
export type NewOrderItem = typeof orderItems.$inferInsert;
