import { z } from "zod";

export const productSchema = z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    available: z.boolean(),
    unitPrice: z.number(),
    image: z.string(),
    categoryId: z.string(),
    createdAt: z.string().optional(),
    updatedAt: z.string().optional(),
});

export const omitProductSchema = z.object({
    product: productSchema,
    quantity: z.number().int().positive(),
});

export const printerSchema = z.object({
    cartItems: z.array(omitProductSchema).min(1),
    orderCode: z.coerce.number().default(0).catch(0),
});

export type PrinterSchemaType = z.infer<typeof printerSchema>;
