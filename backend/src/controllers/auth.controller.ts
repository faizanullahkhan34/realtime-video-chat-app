import { Request, Response } from "express";
import * as AuthService from "../services/auth.service";

export const registerController = async (req: Request, res: Response) => {
    const result = await AuthService.register(req.body);
    res.json(result);
};

export const loginController = async (req: Request, res: Response) => {
    const result = await AuthService.login(req.body);
    res.json(result);
};
