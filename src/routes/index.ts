import { Router, Request, Response } from "express";
import categoriesRoutes from "./categories.routes";
import productsRoutes from "./products.routes";

const router = Router();

router.get("/ping", (req: Request, res: Response) => {
    res.json({ pong: true });
});

router.use("/categories", categoriesRoutes);
router.use("/products", productsRoutes);

export default router;
