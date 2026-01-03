import http from "http";
import app from "./app";
import { Server } from "socket.io";
import { initSocketServer } from "./config/socket";
import dotenv from "dotenv";
dotenv.config();

const server = http.createServer(app);

const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL, methods: ["GET", "POST"] },
});

initSocketServer(io);

const PORT = process.env.PORT || 5000;
server.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
