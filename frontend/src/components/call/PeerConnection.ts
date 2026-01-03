import { SocketContext } from "../../context/SocketContext";
import { useContext } from "react";

export const usePeerConnection = (remoteVideo?: React.RefObject<HTMLVideoElement | null>) => {
    const { socket } = useContext(SocketContext);

    const pc = new RTCPeerConnection({
        iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
    });

    // Remote stream handler
    pc.ontrack = (event) => {
        if (remoteVideo?.current && event.streams[0]) {
            remoteVideo.current.srcObject = event.streams[0];
        }
    };

    // ICE candidate exchange
    pc.onicecandidate = (event) => {
        if (event.candidate && socket) {
            socket.emit("ice-candidate", event.candidate);
        }
    };

    return pc;
};
