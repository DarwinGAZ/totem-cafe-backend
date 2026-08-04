import { RequestHandler } from "express";
import { AppError } from "../utils/apperror";
import * as userService from "../services/user.service";
import { authLoginSchema } from "../validators/auth.validator";

export const login: RequestHandler = async (req, res) => {
    const data = authLoginSchema.parse(req.body);
    const result = await userService.login(data.email, data.password);
    if (!result) {
        throw new AppError("Credenciais inválidas", 401);
    }
    res.json({ error: null, data: result });
};

export const logout: RequestHandler = async (req, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader) {
        const [_, token] = authHeader.split(" "); // Bearer 129038913
        if (token) {
            await userService.logout(token);
        }
    }

    res.json({
        error: null,
        data: { message: "Logout realizado com sucesso" },
    });
};
