import Message from "../models/Message.model";

interface ChatPayload {
    roomId: string;
    sender: string;
    text: string;
}

export const sendMessage = async ({ roomId, sender, text }: ChatPayload) => {
    try {
        const message = await Message.create({ roomId, sender, text });
        return message;
    } catch (error: any) {
        throw new Error("Error sending message: " + error.message);
    }
};

export const getMessages = async (roomId: string) => {
    try {
        const messages = await Message.find({ roomId }).sort({ createdAt: 1 });
        return messages;
    } catch (error: any) {
        throw new Error("Error fetching messages: " + error.message);
    }
};
