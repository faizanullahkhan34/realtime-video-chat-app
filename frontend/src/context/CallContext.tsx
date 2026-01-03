import React, { createContext, useContext, useEffect, useRef, useState } from "react";
import { SocketContext } from "./SocketContext";
import { useNavigate } from "react-router-dom";

export interface CallContextProps {
    stream: MediaStream | null;
    remoteStream: MediaStream | null;
    receivingCall: boolean;
    caller: string;
    callerSignal: any;
    callAccepted: boolean;
    callUser: (id: string) => Promise<void>;
    answerCall: () => Promise<void>;
    leaveCall: () => void;
    socketId: string | null;
    remoteVideoRef: React.RefObject<HTMLVideoElement | null>;
}



export const CallContext = createContext<CallContextProps | null>(null);

export const CallProvider = ({ children }: { children: React.ReactNode }) => {
    const { socket, socketId } = useContext(SocketContext);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [remoteStream, setRemoteStream] = useState<MediaStream | null>(null);
    const [receivingCall, setReceivingCall] = useState(false);
    const [caller, setCaller] = useState("");
    const [callerSignal, setCallerSignal] = useState<any>();
    const [callAccepted, setCallAccepted] = useState(false);

    const peerConnection = useRef<RTCPeerConnection | null>(null);
    const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
    const currentCallTarget = useRef("");
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const navigate = useNavigate();

    const getMedia = async () => {
        try {
            const currentStream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            setStream(currentStream);
            return currentStream;
        } catch (err) {
            console.error("Failed to get local stream", err);
            return null;
        }
    };

    useEffect(() => {
        audioRef.current = new Audio("https://www.soundjay.com/phone/phone-calling-1.mp3");
        audioRef.current.loop = true;

        getMedia(); // Initial attempt

        if (socket) {
            socket.on("call_received", (data) => {
                setReceivingCall(true);
                setCaller(data.from);
                setCallerSignal(data.signal);
                audioRef.current?.play().catch(e => console.error("Audio play failed:", e));
            });

            socket.on("ice_candidate", (candidate) => {
                if (peerConnection.current) {
                    peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate)).catch(e => console.error("ICE Candidate Error:", e));
                }
            });

            socket.on("call_ended", () => {
                stopCall();
            });
        }

        return () => {
            if (socket) {
                socket.off("call_received");
                socket.off("ice_candidate");
                socket.off("call_accepted");
                socket.off("call_ended");
            }
        };
    }, [socket]);

    const stopCall = () => {
        setCallAccepted(false);
        setReceivingCall(false);
        setRemoteStream(null);
        audioRef.current?.pause();
        if (audioRef.current) audioRef.current.currentTime = 0;

        if (peerConnection.current) {
            peerConnection.current.close();
            peerConnection.current = null;
        }

        // Stop all tracks in the stream to release the camera/mic
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            setStream(null);
        }

        navigate("/chat");
    };


    const createPeer = (targetUserId: string, localStream: MediaStream) => {
        const pc = new RTCPeerConnection({
            iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
        });

        pc.onicecandidate = (event) => {
            if (event.candidate) {
                socket?.emit("ice_candidate", { to: targetUserId, candidate: event.candidate });
            }
        };

        pc.ontrack = (event) => {
            console.log("Remote track received");
            if (event.streams[0]) {
                setRemoteStream(event.streams[0]);
            }
        };

        localStream.getTracks().forEach(track => pc.addTrack(track, localStream));

        peerConnection.current = pc;
        return pc;
    };

    const callUser = async (id: string) => {
        currentCallTarget.current = id;
        const localStream = stream || await getMedia();
        if (!localStream) return;

        const pc = createPeer(id, localStream);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        socket?.emit("call_user", {
            to: id,
            signal: offer,
            from: socketId,
            name: "User"
        });

        socket?.on("call_accepted", (signal) => {
            setCallAccepted(true);
            pc.setRemoteDescription(new RTCSessionDescription(signal));
        });
    };

    const answerCall = async () => {
        const localStream = await getMedia();
        if (!localStream) return;

        setCallAccepted(true);
        setReceivingCall(false);
        audioRef.current?.pause();

        const pc = createPeer(caller, localStream);
        await pc.setRemoteDescription(new RTCSessionDescription(callerSignal));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        socket?.emit("answer_call", { signal: answer, to: caller });
    };

    const leaveCall = () => {
        const target = caller || currentCallTarget.current;
        socket?.emit("disconnect_call", { to: target });
        stopCall();
    };

    return (
        <CallContext.Provider value={{
            stream,
            remoteStream,
            receivingCall,
            caller,
            callerSignal,
            callAccepted,
            callUser,
            answerCall,
            leaveCall,
            socketId,
            remoteVideoRef
        }}>
            {children}
        </CallContext.Provider>
    );
};
