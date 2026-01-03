import CallLog from "../models/CallLog.model";

interface CallPayload {
    caller: string;
    receiver: string;
    status: string;
    duration?: number;
}

export const saveCall = async ({ caller, receiver, status, duration }: CallPayload) => {
    try {
        const call = await CallLog.create({ caller, receiver, status, duration });
        return call;
    } catch (error: any) {
        throw new Error("Error saving call log: " + error.message);
    }
};

export const getLogs = async (userId: string) => {
    try {
        const logs = await CallLog.find({
            $or: [{ caller: userId }, { receiver: userId }],
        }).sort({ createdAt: -1 });

        return logs;
    } catch (error: any) {
        throw new Error("Error fetching call logs: " + error.message);
    }
};
