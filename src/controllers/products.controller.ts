import { RequestHandler } from "express";
import {
    createProductValidator,
    listProductsSchema,
    productIdSchema,
    updateProductSchema,
} from "../validators/product.validator";
import * as productService from "../services/products.service";
import { AppError } from "../utils/apperror";
import { categoryIdSchema } from "../validators/category.validator";
import fs from "fs/promises";

export const createProduct: RequestHandler = async (req, res, next) => {
    try {
        const productData = { ...req.body };

        if (req.file) {
            productData.image = `/uploads/${req.file.filename}`;
        }

        if (typeof productData.available === "string") {
            productData.available = productData.available === "true";
        }

        const data = createProductValidator.parse(productData);

        const product = await productService.createProduct(data);

        res.status(201).json({ error: null, data: product });
    } catch (error) {
        if (req.file) {
            try {
                await fs.unlink(req.file.path);
                console.log(
                    "🗑️ Arquivo órfão apagado com sucesso:",
                    req.file.path,
                );
            } catch (fsError) {
                console.error(
                    "🚨 Erro fatal ao tentar apagar a imagem:",
                    fsError,
                );
            }
        }

        res.status(400).json({
            error:
                error instanceof Error
                    ? error.message
                    : "Erro desconhecido ao criar produto",
            data: null,
        });
    }
};

export const listProducts: RequestHandler = async (req, res) => {
    const { offset, limit, name } = listProductsSchema.parse(req.query);
    const products = await productService.listProducts(offset, limit, name);
    res.status(200).json({ error: null, data: products });
};

export const getProductById: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);
    const product = await productService.getProductById(id);

    if (!product) throw new AppError("Produto não encontrado", 404);

    res.status(200).json({ error: null, data: product });
};

export const getProductByCategory: RequestHandler = async (req, res) => {
    const { id } = categoryIdSchema.parse(req.params);
    const products = await productService.getProductsByCategory(id);

    res.status(200).json({ error: null, data: products });
};

export const updateProduct: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);
    const updateData = { ...req.body };

    if (req.file) {
        updateData.image = `/uploads/${req.file.filename}`;
    }

    if (typeof updateData.available === "string") {
        updateData.available = updateData.available === "true";
    }

    const data = updateProductSchema.parse(updateData);

    const updatedProduct = await productService.updateProduct(id, data);

    if (!updatedProduct) throw new AppError("Produto não encontrado", 404);

    res.status(200).json({ error: null, data: updatedProduct });
};

export const deleteProduct: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);

    const deletedProduct = await productService.deleteProduct(id);

    if (!deletedProduct) throw new AppError("Produto não encontrado", 404);

    res.status(200).json({ error: null, data: deletedProduct });
};
