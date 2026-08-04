import z from "zod";

export const createProductValidator = z.object({
    name: z.string().min(1, { message: "Nome é obrigatório" }),
    categoryId: z.uuid({ message: "Formato de ID de categoria inválido" }),
    description: z.string().optional(),
    available: z.boolean().optional(),
    image: z.string().optional(),
    unitPrice: z.coerce
        .number()
        .positive({ message: "Preço unitário inválido" }),
    quantity: z.coerce
        .number()
        .int()
        .nonnegative({ message: "Quantidade inválida" })
        .optional(),
});

export const productIdSchema = z.object({
    id: z.uuid({ message: "Formato de ID de produto inválido" }),
});

export const updateProductSchema = z.object({
    name: z
        .string()
        .min(1, { message: "Nome é obrigatório" })
        .max(255)
        .optional(),
    categoryId: z
        .uuid({ message: "Formato de ID de categoria inválido" })
        .optional(),
    description: z.string().optional(),
    available: z.boolean().optional(),
    image: z.string().optional(),
    unitPrice: z.coerce
        .number()
        .positive({ message: "Preço unitário inválido" })
        .optional(),
    quantity: z.coerce
        .number()
        .int()
        .nonnegative({ message: "Quantidade inválida" })
        .optional(),
});

export const listProductsSchema = z.object({
    name: z.string().min(2, "Nome do produto pequeno").optional(),
    offset: z.coerce.number().int().min(0).optional().default(0),
    limit: z.coerce.number().int().min(1).optional().default(10),
});
