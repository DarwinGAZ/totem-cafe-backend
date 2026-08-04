import { Router } from "express";
import * as moveController from "../controllers/moves.controller";

const router = Router();

router.post("/add", moveController.addMove);
router.get("/", moveController.listMoves);
router.delete("/:id", moveController.deleteMove);

export default router;
