import mongoose from "mongoose";

const callLogSchema = new mongoose.Schema(
    {
        caller: String,
        receiver: String,
        status: String,
        duration: Number,
    },
    { timestamps: true }
);

export default mongoose.model("CallLog", callLogSchema);
