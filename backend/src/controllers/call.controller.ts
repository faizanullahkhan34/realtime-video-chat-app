import { Request, Response } from "express";
import * as CallService from "../services/call.service";

export const saveCallLog = async (req: Request, res: Response) => {
    try {
        const { caller, receiver, status, duration } = req.body;
        const call = await CallService.saveCall({ caller, receiver, status, duration });
        return res.status(201).json({ success: true, call });
    } catch (error: any) {
        return res.status(500).json({ success: false, message: error.message });
    }
};

export const getCallLogs = async (req: Request, res: Response) => {
    try {
        const { userId } = req.params;
        const logs = await CallService.getLogs(userId);
        return res.status(200).json({ success: true, logs });
    } catch (error: any) {
        return res.status(404).json({ success: false, message: error.message });
    }
};
