import { useChat } from "../../hooks/useChat";

export default function MessageList() {
    const { messages } = useChat();

    return (
        <div style={styles.list}>
            {messages.map((msg, index) => (
                <div key={index} style={styles.msg}>
                    <strong style={styles.sender}>{msg.sender}:</strong>
                    <span>{msg.text}</span>
                </div>
            ))}
        </div>
    );
}

const styles = {
    list: {
        flex: 1,
        overflowY: "auto" as const,
        padding: "10px",
        border: "1px solid #ddd",
        marginBottom: "10px",
        display: "flex",
        flexDirection: "column" as const,
        gap: "8px",
    },
    msg: {
        background: "#f8f9fa",
        padding: "10px",
        borderRadius: "8px",
        boxShadow: "0 1px 2px rgba(0,0,0,0.05)",
        maxWidth: "80%",
    },
    sender: {
        display: "block",
        fontSize: "0.8rem",
        color: "#667eea",
        marginBottom: "4px",
    }
};

