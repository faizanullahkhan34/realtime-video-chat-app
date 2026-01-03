import { Request, Response } from "express";
import * as ChatService from "../services/chat.service";

export const sendMessage = async (req: Request, res: Response) => {
    try {
        const { roomId, sender, text } = req.body;
        const message = await ChatService.sendMessage({ roomId, sender, text });
        return res.status(200).json({ success: true, message });
    } catch (error: any) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const getMessages = async (req: Request, res: Response) => {
    try {
        const { roomId } = req.params;
        const messages = await ChatService.getMessages(roomId);
        return res.status(200).json({ success: true, messages });
    } catch (error: any) {
        return res.status(400).json({ success: false, message: error.message });
    }
};
