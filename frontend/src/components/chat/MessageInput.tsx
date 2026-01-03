import { useState, useContext } from "react";
import { useChat } from "../../hooks/useChat";
import { AuthContext } from "../../context/AuthContext";
import { sendChatMessage } from "../../api";

export default function MessageInput() {
    const [msg, setMsg] = useState("");
    const { sendMessage } = useChat();
    const { user } = useContext(AuthContext);

    const handleSend = async () => {
        if (!msg.trim() || !user) return;

        const messageData = {
            roomId: "global", // Defaulting to global for now
            sender: user.email,
            text: msg
        };

        try {
            // Save to MongoDB via backend
            await sendChatMessage(messageData);

            // Emit via socket for real-time broadcast
            sendMessage(msg, messageData.roomId, messageData.sender);

            setMsg("");
        } catch (error) {
            console.error("Failed to send message:", error);
        }
    };


    return (
        <div style={styles.container}>
            <input
                value={msg}
                onChange={(e) => setMsg(e.target.value)}
                placeholder="Type your message..."
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                style={styles.input}
            />
            <button onClick={handleSend} style={styles.btn}>
                Send
            </button>
        </div>
    );
}

const styles = {
    container: { display: "flex", gap: "10px" },
    input: { flex: 1, padding: "10px" },
    btn: { padding: "10px 20px", cursor: "pointer" },
};
