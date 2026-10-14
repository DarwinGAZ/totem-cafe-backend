import { Router } from "express";
import * as printerController from "../controllers/printer.controller";
const router = Router();

router.post("/print", printerController.print);

export default router;
