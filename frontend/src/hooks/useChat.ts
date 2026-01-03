import { useContext, useState, useEffect } from "react";
import { SocketContext } from "../context/SocketContext";
import API from "../api";

interface Message {
    sender: string;
    text: string;
    roomId?: string;
}

export const useChat = (roomId: string = "global") => {
    const { socket } = useContext(SocketContext);
    const [messages, setMessages] = useState<Message[]>([]);

    useEffect(() => {
        const fetchMessages = async () => {
            try {
                const res = await API.get(`/api/chat/messages/${roomId}`);
                if (res.data.success) {
                    setMessages(res.data.messages);
                }
            } catch (error) {
                console.error("Error fetching messages:", error);
            }
        };

        fetchMessages();
    }, [roomId]);

    useEffect(() => {
        if (!socket) return;

        socket.emit("join_room", roomId);

        socket.on("receive_message", (data: Message) => {
            setMessages((prev) => [...prev, data]);
        });

        return () => {
            socket.off("receive_message");
        };
    }, [socket, roomId]);

    const sendMessage = (text: string, roomId: string = "global", sender: string = "") => {
        socket?.emit("send_message", { roomId, sender, text });
    };

    return { messages, sendMessage };
};
