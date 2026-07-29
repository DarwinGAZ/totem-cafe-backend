import z from "zod";

export const createProductValidator = z.object({
    name: z.string().min(1, { message: "Nome é obrigatório" }),
    categoryId: z.uuid({ message: "Formato de ID de categoria inválido" }),
    description: z.string().optional(),
    available: z.boolean().optional(),
    image: z.string().optional(),
    unitPrice: z.coerce
        .number()
        .int()
        .positive({ message: "Preço unitário inválido" }),
    quantity: z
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
        .int()
        .positive({ message: "Preço unitário inválido" })
        .optional(),
    quantity: z
        .number()
        .int()
        .nonnegative({ message: "Quantidade inválida" })
        .optional(),
});
