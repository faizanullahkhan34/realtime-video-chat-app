import { useRef, useState, useEffect, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { CallContext } from "../../context/CallContext";

export default function VideoCall() {
    const navigate = useNavigate();
    const context = useContext(CallContext);
    const localVideo = useRef<HTMLVideoElement>(null);

    if (!context) return null;

    const {
        stream,
        remoteStream,
        receivingCall,
        callAccepted,
        callUser,
        answerCall,
        leaveCall,
        socketId,
        remoteVideoRef
    } = context;

    const [idToCall, setIdToCall] = useState("");

    useEffect(() => {
        if (localVideo.current && stream) {
            localVideo.current.srcObject = stream;
        }
    }, [stream]);

    useEffect(() => {
        if (remoteVideoRef.current && remoteStream) {
            remoteVideoRef.current.srcObject = remoteStream;
        }
    }, [remoteStream, callAccepted]);



    return (
        <div style={styles.container}>
            <div style={styles.header}>
                <button onClick={() => navigate("/chat")} style={styles.backBtn}>
                    ⬅ Back to Chat
                </button>
                <h2 style={styles.title}>Video Call</h2>
            </div>

            <div style={styles.videoGrid}>
                <div style={styles.videoWrapper}>
                    <p style={styles.videoLabel}>You (ID: {socketId})</p>
                    <video ref={localVideo} autoPlay muted playsInline style={styles.video} />
                </div>
                {callAccepted && (
                    <div style={styles.videoWrapper}>
                        <p style={styles.videoLabel}>Remote User</p>
                        <video ref={remoteVideoRef} autoPlay playsInline style={styles.video} />
                    </div>
                )}

            </div>

            <div style={styles.controls}>
                {!callAccepted && (
                    <div style={styles.callBox}>
                        <input
                            placeholder="Enter ID to call"
                            value={idToCall}
                            onChange={(e) => setIdToCall(e.target.value)}
                            style={styles.input}
                        />
                        <button onClick={() => callUser(idToCall)} style={styles.callBtn}>
                            📞 Call
                        </button>
                    </div>
                )}

                {receivingCall && !callAccepted && (
                    <div style={styles.incomingBox}>
                        <p>Incoming Call...</p>
                        <button onClick={answerCall} style={styles.answerBtn}>
                            ✅ Answer
                        </button>
                    </div>
                )}

                {callAccepted && (
                    <button onClick={leaveCall} style={styles.endBtn}>
                        ❌ End Call
                    </button>
                )}
            </div>
        </div>
    );
}

const styles = {
    container: {
        background: "#1a1a1a",
        padding: "2rem",
        borderRadius: "15px",
        color: "white",
        textAlign: "center" as const,
        maxWidth: "900px",
        margin: "0 auto",
    },
    header: {
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        marginBottom: "2rem",
    },
    title: {
        margin: 0,
    },
    backBtn: {
        padding: "0.8rem 1.2rem",
        background: "#333",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold" as const,
    },
    videoGrid: {
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
        gap: "20px",
        marginBottom: "2rem",
    },
    videoWrapper: {
        background: "#000",
        borderRadius: "10px",
        overflow: "hidden",
        position: "relative" as const,
    },
    video: {
        width: "100%",
        borderRadius: "10px",
    },
    videoLabel: {
        position: "absolute" as const,
        top: "10px",
        left: "10px",
        background: "rgba(0,0,0,0.5)",
        padding: "2px 8px",
        borderRadius: "4px",
        fontSize: "0.8rem",
        zIndex: 1,
    },
    controls: {
        display: "flex",
        flexDirection: "column" as const,
        alignItems: "center",
        gap: "1rem",
    },
    callBox: {
        display: "flex",
        gap: "10px",
    },
    input: {
        padding: "0.8rem",
        borderRadius: "8px",
        border: "none",
        width: "250px",
    },
    callBtn: {
        padding: "0.8rem 1.5rem",
        background: "#4caf50",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold" as const,
    },
    incomingBox: {
        background: "#333",
        padding: "1rem",
        borderRadius: "10px",
        border: "2px solid #4caf50",
    },
    answerBtn: {
        padding: "0.5rem 1rem",
        background: "#4caf50",
        color: "white",
        border: "none",
        borderRadius: "5px",
        cursor: "pointer",
        marginTop: "10px",
    },
    endBtn: {
        padding: "0.8rem 2rem",
        background: "#f44336",
        color: "white",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        fontWeight: "bold" as const,
    }
};

