import { useNavigate } from "react-router-dom";
import MessageList from "./MessageList";
import MessageInput from "./MessageInput";

export default function ChatWindow() {
    const navigate = useNavigate();

    return (
        <div style={styles.wrapper}>
            <div style={styles.header}>
                <h2>💬 Chat Window</h2>
                <button onClick={() => navigate("/call")} style={styles.callBtn}>
                    📹 Go to Video Call
                </button>
            </div>
            <MessageList />
            <MessageInput />
        </div>
    );
}

const styles = {
    wrapper: {
        width: "100%",
        height: "100vh",
        display: "flex",
        flexDirection: "column" as const,
        padding: "20px",
        border: "1px solid #ccc",
        background: "#fdfdfd",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "20px",
    },
    callBtn: {
        padding: "0.8rem 1.2rem",
        background: "#667eea",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold" as const,
    }
};

