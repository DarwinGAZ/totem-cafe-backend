import { RequestHandler } from "express";
import * as userService from "../services/user.service";
import { createUserSchema } from "../validators/user.validator";

export const createUser: RequestHandler = async (req, res) => {
    const data = createUserSchema.parse(req.body);
    const user = await userService.createUser(data);
    res.status(201).json({ error: null, data: user });
};
