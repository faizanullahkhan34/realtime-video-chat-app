import { useContext, useEffect, useRef, useState } from "react";
import { SocketContext } from "../context/SocketContext";

export const useCall = (remoteVideoRef: React.RefObject<HTMLVideoElement | null>) => {
    const { socket, socketId } = useContext(SocketContext);
    const [stream, setStream] = useState<MediaStream | null>(null);
    const [receivingCall, setReceivingCall] = useState(false);
    const [caller, setCaller] = useState("");
    const [callerSignal, setCallerSignal] = useState<any>();
    const [callAccepted, setCallAccepted] = useState(false);
    const [name, setName] = useState("");

    const peerConnection = useRef<RTCPeerConnection | null>(null);

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ video: true, audio: true }).then((currentStream) => {
            setStream(currentStream);
        });

        if (socket) {
            socket.on("call_received", (data) => {
                setReceivingCall(true);
                setCaller(data.from);
                setName(data.name);
                setCallerSignal(data.signal);
            });

            socket.on("ice_candidate", (candidate) => {
                if (peerConnection.current) {
                    peerConnection.current.addIceCandidate(new RTCIceCandidate(candidate));
                }
            });

            socket.on("call_ended", () => {
                setCallAccepted(false);
                setReceivingCall(false);
                peerConnection.current?.close();
                peerConnection.current = null;
                // Optionally reload or reset state
                window.location.reload();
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

    const createPeer = (targetUserId: string) => {
        const pc = new RTCPeerConnection({
            iceServers: [{ urls: "stun:stun.l.google.com:19302" }]
        });

        pc.onicecandidate = (event) => {
            if (event.candidate) {
                socket?.emit("ice_candidate", { to: targetUserId, candidate: event.candidate });
            }
        };

        pc.ontrack = (event) => {
            if (remoteVideoRef.current && event.streams[0]) {
                remoteVideoRef.current.srcObject = event.streams[0];
            }
        };

        if (stream) {
            stream.getTracks().forEach(track => pc.addTrack(track, stream));
        }

        peerConnection.current = pc;
        return pc;
    };

    const callUser = async (id: string) => {
        const pc = createPeer(id);
        const offer = await pc.createOffer();
        await pc.setLocalDescription(offer);

        socket?.emit("call_user", {
            to: id,
            signal: offer,
            from: socketId,
            name: "User" // You can pass actual username here
        });

        socket?.on("call_accepted", (signal) => {
            setCallAccepted(true);
            pc.setRemoteDescription(new RTCSessionDescription(signal));
        });
    };

    const answerCall = async () => {
        setCallAccepted(true);
        const pc = createPeer(caller);
        await pc.setRemoteDescription(new RTCSessionDescription(callerSignal));
        const answer = await pc.createAnswer();
        await pc.setLocalDescription(answer);

        socket?.emit("answer_call", { signal: answer, to: caller });
    };

    const leaveCall = () => {
        // Notify other user
        const target = caller || currentCallTarget.current;
        socket?.emit("disconnect_call", { to: target });

        setCallAccepted(false);
        peerConnection.current?.close();
        window.location.reload();
    };

    const currentCallTarget = useRef("");
    const originalCallUser = callUser;
    const callUserWithTracking = (id: string) => {
        currentCallTarget.current = id;
        return originalCallUser(id);
    };

    return {
        stream,
        receivingCall,
        caller,
        callerSignal,
        callAccepted,
        callUser: callUserWithTracking,
        answerCall,
        leaveCall,
        socketId
    };
};
