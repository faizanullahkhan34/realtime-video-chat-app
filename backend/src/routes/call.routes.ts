import { Router } from "express";
import { saveCallLog, getCallLogs } from "../controllers/call.controller";
import { validateCallLog } from "../utils/validators";

const router = Router();

router.post("/log", validateCallLog, saveCallLog);
router.get("/logs/:userId", getCallLogs);

export default router;
