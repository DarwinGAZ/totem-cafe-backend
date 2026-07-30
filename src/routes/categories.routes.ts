import { Router } from "express";
import * as categoryController from "../controllers/categories.controller";
import { upload } from "../middlewares/upload";

const router = Router();

router.post("/", upload.single("image"), categoryController.createCategory);
router.get("/", categoryController.listCategories);
router.put("/:id", upload.single("image"), categoryController.updateCategory);
router.delete("/:id", categoryController.deleteCategory);

export default router;
