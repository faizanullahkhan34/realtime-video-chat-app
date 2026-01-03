import axios from "axios";

const API = axios.create({
    baseURL: process.env.VITE_BACKEND_URL || "http://localhost:5000",
});

export const loginUser = (data: any) => API.post("/api/auth/login", data);
export const registerUser = (data: any) => API.post("/api/auth/register", data);
export const sendChatMessage = (data: { roomId: string, sender: string, text: string }) => API.post("/api/chat/send", data);


export default API;

