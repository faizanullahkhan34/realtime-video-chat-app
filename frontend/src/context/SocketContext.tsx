import { createContext, ReactNode, useEffect, useState } from "react";
import { io, Socket } from "socket.io-client";

export const SocketContext = createContext<{ socket: Socket | null; socketId: string | null }>({
    socket: null,
    socketId: null,
});

export const SocketProvider = ({ children }: { children: ReactNode }) => {
    const [socket, setSocket] = useState<Socket | null>(null);
    const [socketId, setSocketId] = useState<string | null>(null);

    useEffect(() => {
        const newSocket = io(process.env.VITE_SOCKET_URL || "http://localhost:5000", {
            transports: ["websocket"],
        });
        setSocket(newSocket);

        newSocket.on("connect", () => {
            setSocketId(newSocket.id || null);
        });

        return () => {
            newSocket.disconnect();
        };
    }, []);

    return (
        <SocketContext.Provider value={{ socket, socketId }}>
            {children}
        </SocketContext.Provider>
    );
};

