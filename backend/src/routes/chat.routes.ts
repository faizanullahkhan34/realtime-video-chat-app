import { Router } from "express";
import { sendMessage, getMessages } from "../controllers/chat.controller";
import { validateSendMessage } from "../utils/validators";

const router = Router();

router.post("/send", validateSendMessage, sendMessage);
router.get("/messages/:roomId", getMessages);

export default router;
