import { Router } from "express";
import * as productController from "../controllers/products.controller";
import { upload } from "../middlewares/upload";

const router = Router();

router.post("/", upload.single("image"), productController.createProduct);
router.get("/", productController.listProducts);
router.get("/:id/p", productController.getProductById);
router.get("/:id", productController.getProductByCategory);
router.put("/:id", upload.single("image"), productController.updateProduct);
router.delete("/:id", productController.deleteProduct);

export default router;
