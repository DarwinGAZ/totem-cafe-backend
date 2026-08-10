// controllers/dashboard.controller.ts
import { RequestHandler } from "express";
import * as dashboardService from "../services/dashboard.service";
import { dateRangeSchema } from "../validators/dashboard.validator";

export const getInventoryValue: RequestHandler = async (req, res) => {
    const totalValue = await dashboardService.getInventoryValue();
    res.status(200).json({ error: null, data: { totalValue } });
};

export const getMovesSummary: RequestHandler = async (req, res) => {
    const query = dateRangeSchema.parse(req.query);
    const data = await dashboardService.getMovesSummary(query);
    res.status(200).json({ error: null, data });
};

export const getMovesGraphOut: RequestHandler = async (req, res) => {
    const query = dateRangeSchema.parse(req.query);
    const data = await dashboardService.getMovesGraphOut(query);
    res.status(200).json({ error: null, data });
};

export const getMovesGraphIn: RequestHandler = async (req, res) => {
    const query = dateRangeSchema.parse(req.query);
    const data = await dashboardService.getMovesGraphIn(query);
    res.status(200).json({ error: null, data });
};
