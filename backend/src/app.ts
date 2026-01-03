import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectDB from "./config/db";

import authRoutes from "./routes/auth.routes";
import chatRoutes from "./routes/chat.routes";
import callRoutes from "./routes/call.routes";

dotenv.config();
const app: Application = express();

connectDB();
app.use(cors());
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);
app.use("/api/call", callRoutes);

export default app;
