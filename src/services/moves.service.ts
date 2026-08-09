import { and, desc, eq, gte, isNull, lte } from "drizzle-orm";
import { db } from "../db/connection";
import { moves, NewMove, orders } from "../db/schema";

export const addMove = async (data: NewMove) => {
    const result = await db.insert(moves).values(data).returning();
    return result[0];
};

export const listMoves = async (query: {
    startDate?: Date;
    endDate?: Date;
    type?: "in" | "out";
    page: number;
    limit: number;
}) => {
    const offset = (query.page - 1) * query.limit;

    const conditions = [
        query.startDate ? gte(moves.createdAt, query.startDate) : undefined,
        query.endDate ? lte(moves.createdAt, query.endDate) : undefined,
        query.type ? eq(moves.type, query.type) : undefined,
    ].filter(Boolean);

    const result = await db
        .select({
            id: moves.id,
            type: moves.type,
            category: moves.category,
            amount: moves.amount,
            description: moves.description,
            createdAt: moves.createdAt,
            orderId: moves.orderId,
            orderCode: orders.code,
        })
        .from(moves)
        .leftJoin(orders, eq(moves.orderId, orders.id))
        .where(
            and(
                isNull(moves.deletedAt),
                conditions.length ? and(...conditions) : undefined,
            ),
        )
        .orderBy(desc(moves.createdAt))
        .offset(offset)
        .limit(query.limit);

    return result;
};

export const deleteMove = async (id: string) => {
    const result = await db
        .update(moves)
        .set({ deletedAt: new Date() })
        .where(eq(moves.id, id))
        .returning();

    return result;
};
