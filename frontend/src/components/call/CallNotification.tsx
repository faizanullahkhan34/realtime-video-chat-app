import { useContext } from "react";
import { CallContext, CallContextProps } from "../../context/CallContext";
import { useNavigate } from "react-router-dom";

export default function CallNotification() {
    const context = useContext(CallContext) as CallContextProps;
    const navigate = useNavigate();

    if (!context || !context.receivingCall || context.callAccepted) return null;

    const { caller, answerCall, leaveCall } = context;

    const handleAnswer = () => {
        answerCall();
        navigate("/call");
    };


    return (
        <div style={styles.overlay}>
            <div style={styles.modal}>
                <h3>📞 Incoming Video Call</h3>
                <p>User {context.caller} is calling you...</p>
                <div style={styles.actions}>
                    <button onClick={handleAnswer} style={styles.answerBtn}>
                        Answer
                    </button>
                    <button onClick={context.leaveCall} style={styles.declineBtn}>
                        Decline
                    </button>
                </div>
            </div>
        </div>
    );
}

const styles = {
    overlay: {
        position: "fixed" as const,
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.8)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        zIndex: 9999,
    },
    modal: {
        background: "white",
        padding: "2rem",
        borderRadius: "15px",
        textAlign: "center" as const,
        color: "#333",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
        width: "100%",
        maxWidth: "400px",
    },
    actions: {
        display: "flex",
        gap: "1rem",
        justifyContent: "center",
        marginTop: "1.5rem",
    },
    answerBtn: {
        padding: "0.8rem 1.5rem",
        background: "#4caf50",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold" as const,
    },
    declineBtn: {
        padding: "0.8rem 1.5rem",
        background: "#f44336",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold" as const,
    }
};
