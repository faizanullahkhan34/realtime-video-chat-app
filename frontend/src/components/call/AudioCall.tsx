import { useEffect } from "react";
import { usePeerConnection } from "./PeerConnection";

export default function AudioCall() {
    const pc = usePeerConnection();

    useEffect(() => {
        navigator.mediaDevices.getUserMedia({ audio: true }).then(stream => {
            stream.getAudioTracks().forEach(track => pc.addTrack(track, stream));
        });
    }, []);

    return <h2>🔊 Audio Call Active...</h2>;
}
