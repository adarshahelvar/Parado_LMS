import User from "../models/user.model.js";
import { hashPassword, comparePassword } from "../utils/hash.js";
import { generateToken } from "../utils/jwt.js";

export const signupService = async ({ name, email, password }) => {
const existingUser = await User.findOne({ email });

if (existingUser) {
throw new Error("User already exists");
}

const hashedPassword = await hashPassword(password);

const user = await User.create({
name,
email,
password: hashedPassword
});

const token = generateToken({ id: user._id });

return { user, token };
};

export const loginService = async ({ email, password }) => {
const user = await User.findOne({ email }).select("+password");

if (!user) {
throw new Error("Invalid credentials");
}

const isMatch = await comparePassword(password, user.password);

if (!isMatch) {
throw new Error("Invalid credentials");
}

const token = generateToken({ id: user._id });

return { user, token };
};
