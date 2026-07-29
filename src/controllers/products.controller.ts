import { RequestHandler } from "express";
import {
    createProductValidator,
    productIdSchema,
    updateProductSchema,
} from "../validators/product.validator";
import * as productService from "../services/products.service";
import { AppError } from "../utils/apperror";

export const createProduct: RequestHandler = async (req, res) => {
    const data = createProductValidator.parse(req.body);
    const product = await productService.createProduct(data);

    res.status(201).json({ error: null, data: product });
};

export const listProducts: RequestHandler = async (req, res) => {
    const products = await productService.listProducts();
    res.status(200).json({ error: null, data: products });
};

export const updateProduct: RequestHandler = async (req, res) => {
    const { id } = productIdSchema.parse(req.params);
    const data = updateProductSchema.parse(req.body);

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
