export const usePeer = () => {
    const createPeer = () => {
        return new RTCPeerConnection({
            iceServers: [{ urls: "stun:stun.l.google.com:19302" }],
        });
    };

    return { createPeer };
};
