import { Router, Request, Response } from "express";
import categoriesRoutes from "./categories.routes";
import productsRoutes from "./products.routes";
import authRoutes from "./auth.routes";
import userRoutes from "./user.routes";
import ordersRoutes from "./orders.routes";
import movesRoutes from "./moves.routes";
import dashboardRoutes from "./dashboard.routes";
import printerRoutes from "./printer.routes";

const router = Router();

router.get("/ping", (req: Request, res: Response) => {
    res.json({ pong: true });
});

router.use("/categories", categoriesRoutes);
router.use("/products", productsRoutes);
router.use("/auth", authRoutes);
router.use("/users", userRoutes);
router.use("/orders", ordersRoutes);
router.use("/moves", movesRoutes);
router.use("/dashboard", dashboardRoutes);
router.use("/printer", printerRoutes);

export default router;
