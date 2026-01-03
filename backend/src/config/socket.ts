import { Server, Socket } from "socket.io";

export const initSocketServer = (io: Server) => {
    io.on("connection", (socket: Socket) => {
        console.log("🟢 Socket Connected:", socket.id);

        socket.on("join_room", (roomId) => socket.join(roomId));

        socket.on("send_message", (data) => {
            io.to(data.roomId).emit("receive_message", data);
        });

        socket.on("call_user", (data) => {
            io.to(data.to).emit("call_received", data);
        });

        socket.on("answer_call", (data) => {
            io.to(data.to).emit("call_accepted", data.signal);
        });

        socket.on("ice_candidate", (data) => {
            io.to(data.to).emit("ice_candidate", data.candidate);
        });

        socket.on("disconnect_call", (data) => {
            io.to(data.to).emit("call_ended");
        });

        socket.on("disconnect", () => console.log("🔴 Socket Disconnected:", socket.id));
    });
};
