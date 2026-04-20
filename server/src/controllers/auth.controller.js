import {
signupService,
loginService
} from "../services/auth.service.js";

// Signup
export const signup = async (req, res) => {
const { user, token } = await signupService(req.body);

res.status(201).json({
success: true,
user,
token
});
};

// Login
export const login = async (req, res) => {
const { user, token } = await loginService(req.body);

res.status(200).json({
success: true,
user,
token
});
};

// Get current logged-in user
export const getMe = async (req, res) => {
res.status(200).json({
success: true,
user: req.user
});
};
