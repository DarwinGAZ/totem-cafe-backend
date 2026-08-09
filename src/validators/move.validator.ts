import { z } from "zod";

export const createMoveSchema = z.object({
    type: z.enum(["in", "out"]),
    category: z.enum(["expense", "withdrawal", "supply", "other", "sale"]),
    amount: z.number().positive(),
    description: z.string().optional(),
});

export const listMovesSchema = z.object({
    startDate: z.coerce.date().optional(),
    endDate: z.coerce.date().optional(),
    type: z.enum(["in", "out"]).optional(),
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
});

export const moveIdSchema = z.object({
    id: z.uuid(),
});
