import { z } from "zod";

export type CreateOrderInput = z.infer<typeof createOrderSchema>;

export const createOrderItemSchema = z.object({
    productId: z.string().uuid("ID de produto inválido"),
    quantity: z.number().int().positive("Quantidade deve ser maior que zero"),
});

export const createOrderSchema = z.object({
    items: z
        .array(createOrderItemSchema)
        .min(1, "O pedido precisa ter pelo menos um item"),
    method: z.enum(["pix", "debit", "credit", "cash"]),
});

export const orderIdSchema = z.object({
    id: z.string().uuid("ID de pedido inválido"),
});

export const listOrdersSchema = z.object({
    offset: z.coerce.number().int().nonnegative().optional().default(0),
    limit: z.coerce.number().int().positive().max(100).optional().default(10),
});
