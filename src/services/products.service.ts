import { and, eq, isNull } from "drizzle-orm";
import { db } from "../db/connection";
import { NewProduct, products } from "../db/schema";

export const createProduct = async (data: NewProduct) => {
    const result = await db.insert(products).values(data).returning();
    return result[0];
};

export const listProducts = async () => {
    const result = await db
        .select()
        .from(products)
        .where(isNull(products.deletedAt));

    return result;
};

export const getProductsByCategory = async (categoryId: string) => {
    const result = await db
        .select()
        .from(products)
        .where(
            and(
                eq(products.categoryId, categoryId),
                isNull(products.deletedAt),
            ),
        );

    return result;
};

export const updateProduct = async (id: string, data: Partial<NewProduct>) => {
    const updateData = { ...data, updatedAt: new Date() };
    const result = await db
        .update(products)
        .set(updateData)
        .where(eq(products.id, id))
        .returning();

    if (!result[0]) return null;
    return result[0];
};

export const deleteProduct = async (id: string) => {
    const result = await db
        .update(products)
        .set({ deletedAt: new Date() })
        .where(eq(products.id, id))
        .returning();

    if (!result[0]) return null;
    return result[0];
};
