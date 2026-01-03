export interface WebRTCSignal {
    from: string;
    to: string;
    signal: any;
}

export const handleSignal = (signal: WebRTCSignal) => {
    console.log("📡 WebRTC Signal: ", signal);
};
