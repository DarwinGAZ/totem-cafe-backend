import { Router } from "express";
import * as ordersController from "../controllers/orders.controller";

const router = Router();

router.post("/", ordersController.createOrder);

router.get("/", ordersController.listOrders);
router.get("/:id", ordersController.getOrderById);
router.put("/:id", ordersController.updateOrder);
router.delete("/:id", ordersController.deleteOrder);

export default router;
