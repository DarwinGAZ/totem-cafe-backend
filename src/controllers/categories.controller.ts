import { RequestHandler } from "express";
import {
    categoryIdSchema,
    createCategoryValidator,
    listCategoriesSchema,
    updateCategorySchema,
} from "../validators/category.validator";
import * as categoryService from "../services/categories.service";
import { AppError } from "../utils/apperror";

export const createCategory: RequestHandler = async (req, res) => {
    const categoryData = { ...req.body };

    if (req.file) {
        categoryData.image = `/uploads/${req.file.filename}`;
    }

    const data = createCategoryValidator.parse(categoryData);

    const category = await categoryService.createCategory(data);

    res.status(201).json({ error: null, data: category });
};

export const listCategories: RequestHandler = async (req, res) => {
    const { includeProductCount } = listCategoriesSchema.parse(req.query);
    const categories =
        await categoryService.listCategories(includeProductCount);
    res.status(200).json({ error: null, data: categories });
};

export const updateCategory: RequestHandler = async (req, res) => {
    const { id } = categoryIdSchema.parse(req.params);

    const updateData = { ...req.body };

    if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;
    }

    const data = updateCategorySchema.parse(updateData);

    const updatedCategory = await categoryService.updateCategory(id, data);

    if (!updatedCategory) throw new AppError("Categoria não encontrada", 404);

    res.status(200).json({ error: null, data: updatedCategory });
};

export const deleteCategory: RequestHandler = async (req, res) => {
    const { id } = categoryIdSchema.parse(req.params);

    const deletedCategory = await categoryService.deleteCategory(id);

    if (!deletedCategory) throw new AppError("Categoria não encontrada", 404);

    res.status(200).json({ error: null, data: deletedCategory });
};
