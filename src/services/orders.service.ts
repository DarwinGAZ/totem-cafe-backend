import { and, desc, eq, inArray, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import {
    moves,
    NewOrder,
    NewOrderItem,
    orderItems,
    orders,
    products,
} from "../db/schema";
import { AppError } from "../utils/apperror";
import { CreateOrderInput } from "../validators/orders.validator";

const MAX_ORDER_CODE = 300;

export const createOrder = async (data: CreateOrderInput) => {
    return db.transaction(async (tx) => {
        const [lastOrder] = await tx
            .select({ code: orders.code })
            .from(orders)
            .orderBy(desc(orders.createdAt))
            .limit(1);

        const nextCode =
            !lastOrder || lastOrder.code >= MAX_ORDER_CODE
                ? 1
                : lastOrder.code + 1;

        let totalPrice = 0;
        const itemsToInsert: {
            productId: string;
            productName: string;
            unitPrice: number;
            quantity: number;
            subtotal: number;
        }[] = [];

        for (const item of data.items) {
            const [product] = await tx
                .select()
                .from(products)
                .where(
                    and(
                        eq(products.id, item.productId),
                        isNull(products.deletedAt),
                    ),
                )
                .limit(1);

            if (!product) {
                throw new AppError(
                    `Produto ${item.productId} não encontrado`,
                    404,
                );
            }

            if (!product.available) {
                throw new AppError(
                    `Produto "${product.name}" não está disponível`,
                    400,
                );
            }

            if (product.quantity < item.quantity) {
                throw new AppError(
                    `Estoque insuficiente para "${product.name}"`,
                    400,
                );
            }

            const subtotal = product.unitPrice * item.quantity;
            totalPrice += subtotal;

            itemsToInsert.push({
                productId: product.id,
                productName: product.name,
                unitPrice: product.unitPrice,
                quantity: item.quantity,
                subtotal,
            });

            await tx
                .update(products)
                .set({ quantity: product.quantity - item.quantity })
                .where(eq(products.id, product.id));
        }

        const [order] = await tx
            .insert(orders)
            .values({
                code: nextCode,
                totalPrice,
                method: data.method,
            })
            .returning();

        const insertedItems = await tx
            .insert(orderItems)
            .values(
                itemsToInsert.map((item) => ({ ...item, orderId: order.id })),
            )
            .returning();

        await tx.insert(moves).values({
            type: "in",
            category: "sale",
            amount: order.totalPrice,
            orderId: order.id,
            description: `Venda #${order.code}`,
        });

        return { ...order, items: insertedItems };
    });
};

export const listOrders = async (offset: number = 0, limit: number = 10) => {
    const ordersList = await db
        .select()
        .from(orders)
        .where(isNull(orders.deletedAt))
        .orderBy(desc(orders.createdAt))
        .offset(offset)
        .limit(limit);

    if (ordersList.length === 0) return [];

    const orderIds = ordersList.map((o) => o.id);

    const items = await db
        .select()
        .from(orderItems)
        .where(inArray(orderItems.orderId, orderIds));

    return ordersList.map((order) => ({
        ...order,
        items: items.filter((item) => item.orderId === order.id),
    }));
};

export const updateOrder = async (id: string, data: Partial<NewOrderItem>) => {
    const result = await db
        .update(orders)
        .set(data)
        .where(eq(orders.id, id))
        .returning();

    if (!result[0]) return null;
    return result[0];
};

export const deleteOrder = async (id: string) => {
    const result = await db
        .update(orders)
        .set({ deletedAt: new Date() })
        .where(eq(orders.id, id))
        .returning();

    if (!result[0]) return null;
    return result[0];
};

export const getOrderById = async (id: string) => {
    const result = await db
        .select()
        .from(orders)
        .where(eq(orders.id, id))
        .limit(1);

    if (!result || result.length === 0) return null;

    const order = result[0];

    const items = await db
        .select()
        .from(orderItems)
        .where(eq(orderItems.orderId, id));

    return {
        ...order,
        items: items,
    };
};
