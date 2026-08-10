import { and, eq, gte, isNull, lte, sql } from "drizzle-orm";
import { db } from "../db/connection";
import { moves, products } from "../db/schema";
import { DateRangeInput } from "../validators/dashboard.validator";

function buildDateConditions(range: DateRangeInput) {
    const conditions = [];
    if (range.startDate) {
        conditions.push(gte(moves.createdAt, new Date(range.startDate)));
    }
    if (range.endDate) {
        const endDate = new Date(range.endDate);
        endDate.setUTCHours(23, 59, 59, 999);
        conditions.push(lte(moves.createdAt, endDate));
    }
    return conditions;
}

export const getInventoryValue = async () => {
    const result = await db
        .select({
            totalValue: sql<number>`SUM(${products.quantity} * ${products.unitPrice})`,
        })
        .from(products)
        .where(isNull(products.deletedAt));

    if (result[0]?.totalValue) return Number(result[0].totalValue);
    return 0;
};

export const getMovesSummary = async (range: DateRangeInput) => {
    const conditions = buildDateConditions(range);

    const result = await db
        .select({
            type: moves.type,
            totalValue: sql<number>`SUM(${moves.amount})`,
            count: sql<number>`COUNT(*)`,
        })
        .from(moves)
        .where(and(...conditions, isNull(moves.deletedAt)))
        .groupBy(moves.type);

    const summary = {
        in: { value: 0, count: 0 },
        out: { value: 0, count: 0 },
    };

    result.forEach((row) => {
        summary[row.type as "in" | "out"] = {
            value: Number(row.totalValue),
            count: Number(row.count),
        };
    });

    return summary;
};

export const getMovesGraphIn = async (range: DateRangeInput) => {
    const conditions = [eq(moves.type, "in"), ...buildDateConditions(range)];

    const dateFormatted = sql<string>`TO_CHAR(${moves.createdAt}, 'YYYY-MM-DD')`;

    const results = await db
        .select({
            date: dateFormatted,
            totalValue: sql<number>`SUM(${moves.amount})`,
        })
        .from(moves)
        .where(and(...conditions, isNull(moves.deletedAt)))
        .groupBy(dateFormatted)
        .orderBy(dateFormatted);

    return results.map((r) => ({ ...r, totalValue: Number(r.totalValue) }));
};

export const getMovesGraphOut = async (range: DateRangeInput) => {
    const conditions = [eq(moves.type, "out"), ...buildDateConditions(range)];

    const dateFormatted = sql<string>`TO_CHAR(${moves.createdAt}, 'YYYY-MM-DD')`;

    const results = await db
        .select({
            date: dateFormatted,
            totalValue: sql<number>`SUM(${moves.amount})`,
        })
        .from(moves)
        .where(and(...conditions, isNull(moves.deletedAt)))
        .groupBy(dateFormatted)
        .orderBy(dateFormatted);

    return results.map((r) => ({ ...r, totalValue: Number(r.totalValue) }));
};
