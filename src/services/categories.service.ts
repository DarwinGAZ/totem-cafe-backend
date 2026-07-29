import { and, eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import { categories, NewCategory, products } from "../db/schema";
import { AppError } from "../utils/apperror";

export const createCategory = async (data: NewCategory) => {
    const result = await db.insert(categories).values(data).returning();
    return result[0];
};

export const listCategories = async () => {
    const result = await db
        .select()
        .from(categories)
        .where(isNull(categories.deletedAt));

    return result;
};

export const updateCategory = async (
    id: string,
    data: Partial<NewCategory>,
) => {
    const updateData = { ...data, updatedAt: new Date() };
    const result = await db
        .update(categories)
        .set(updateData)
        .where(eq(categories.id, id))
        .returning();

    if (!result[0]) return null;
    return result[0];
};

export const deleteCategory = async (id: string) => {
    const existingProduct = await db
        .select()
        .from(products)
        .where(and(eq(products.categoryId, id), isNull(products.deletedAt)))
        .limit(1);

    if (existingProduct[0]) {
        throw new AppError(
            "Não é possível excluir uma categoria com produtos",
            400,
        );
    }

    const result = await db
        .update(categories)
        .set({ deletedAt: new Date() })
        .where(eq(categories.id, id))
        .returning();
    if (!result[0]) return null;
    return result[0];
};
