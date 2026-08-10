// routes/dashboard.route.ts
import { Router } from "express";
import * as dashboardController from "../controllers/dashboard.controller";

const router = Router();

// GET /api/dashboard/inventory-value - Get total inventory value
router.get("/inventory-value", dashboardController.getInventoryValue);

// GET /api/dashboard/moves-summary - Get total/count of in and out moves (in given period)
router.get("/moves-summary", dashboardController.getMovesSummary);

router.get("/moves-graph-in", dashboardController.getMovesGraphIn);
// GET /api/dashboard/moves-graph - Get data for dashboard graph (OUT moves only)
router.get("/moves-graph-out", dashboardController.getMovesGraphOut);

export default router;
