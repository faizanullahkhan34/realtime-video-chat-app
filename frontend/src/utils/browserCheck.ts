export const isBrowserSupported = () =>
    !!(navigator.mediaDevices && window.RTCPeerConnection);
