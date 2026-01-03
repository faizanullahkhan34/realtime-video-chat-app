import { Request, Response, NextFunction } from "express";

export const validateSendMessage = (req: Request, res: Response, next: NextFunction) => {
    const { roomId, sender, text } = req.body;
    if (!roomId || !sender || !text) {
        return res.status(400).json({ success: false, message: "Missing required chat fields." });
    }
    next();
};

export const validateCallLog = (req: Request, res: Response, next: NextFunction) => {
    const { caller, receiver, status } = req.body;
    if (!caller || !receiver || !status) {
        return res.status(400).json({ success: false, message: "Missing required call log fields." });
    }
    next();
};
