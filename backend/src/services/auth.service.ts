import User from "../models/User.model";
import bcrypt from "bcryptjs";
import generateToken from "../utils/generateToken";

export const register = async ({ username, email, password }) => {
    const hashed = await bcrypt.hash(password, 10);
    const user = await User.create({ username, email, password: hashed });
    return { message: "User registered", user };
};

export const login = async ({ email, password }) => {
    const user = await User.findOne({ email });
    if (!user) return { error: "User not found" };

    const match = await bcrypt.compare(password, user.password);
    if (!match) return { error: "Invalid credentials" };

    const token = generateToken(user._id.toString());
    return { message: "Login success", token, user };
};
