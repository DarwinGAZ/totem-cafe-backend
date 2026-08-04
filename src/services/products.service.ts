import { and, eq, ilike, isNull, sql } from "drizzle-orm";
import { db } from "../db/connection";
import { categories, NewProduct, products } from "../db/schema";

export const createProduct = async (data: NewProduct) => {
    const result = await db.insert(products).values(data).returning();
    return result[0];
};

export const listProducts = async (
    offset: number = 0,
    limit: number = 10,
    name?: string,
) => {
    const whereCondition = name
        ? sql`${products.deletedAt} IS NULL AND ${ilike(products.name, `%${name}%`)}`
        : isNull(products.deletedAt);

    const productsList = await db
        .select({
            id: products.id,
            name: products.name,
            image: products.image,
            description: products.description,
            available: products.available,
            categoryId: products.categoryId,
            categoryName: categories.name,
            unitPrice: products.unitPrice,
            quantity: products.quantity,
            createdAt: products.createdAt,
            updatedAt: products.updatedAt,
        })
        .from(products)
        .leftJoin(categories, eq(products.categoryId, categories.id))
        .where(whereCondition)
        .offset(offset)
        .limit(limit);

    return productsList;
};

export const getProductById = async (id: string) => {
    const result = await db
        .select()
        .from(products)
        .where(eq(products.id, id))
        .limit(1);

    if (!result[0]) return null;
    return result[0];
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
