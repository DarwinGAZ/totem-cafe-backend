import { Router } from "express";
import * as productController from "../controllers/products.controller";

const router = Router();

router.post("/", productController.createProduct);
router.get("/", productController.listProducts);
router.put("/:id", productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

export default router;
