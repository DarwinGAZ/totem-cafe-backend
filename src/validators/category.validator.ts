import z from "zod";

export const createCategoryValidator = z.object({
    name: z.string().min(1, { message: "Nome é obrigatório" }),
    image: z.string().optional(),
});

export const categoryIdSchema = z.object({
    id: z.uuid("Formato de ID de categoria inválida"),
});

export const updateCategorySchema = z.object({
    name: z.string().min(1, "Nome é obrigatório").max(255).optional(),
    image: z.string().optional(),
});

export const listCategoriesSchema = z.object({
    includeProductCount: z.coerce.boolean().optional().default(false),
});
