import { RequestHandler } from "express";
import {
    createMoveSchema,
    listMovesSchema,
    moveIdSchema,
} from "../validators/move.validator";
import * as moveService from "../services/moves.service";
import { AppError } from "../utils/apperror";

export const addMove: RequestHandler = async (req, res) => {
    const data = createMoveSchema.parse(req.body);

    const newMove = await moveService.addMove(data);

    res.status(201).json({ error: null, data: newMove });
};

export const listMoves: RequestHandler = async (req, res) => {
    const query = listMovesSchema.parse(req.query);
    const moves = await moveService.listMoves(query);
    res.status(200).json({ error: null, data: moves });
};

export const deleteMove: RequestHandler = async (req, res) => {
    const { id } = moveIdSchema.parse(req.params);
    const deletedMove = await moveService.deleteMove(id);

    if (!deletedMove) throw new AppError("Erro ao deletar movimentação", 500);

    return res.status(200).json({ error: null, data: deletedMove });
};
