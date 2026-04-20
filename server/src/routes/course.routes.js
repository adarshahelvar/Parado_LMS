import express from "express";
import {
createCourse,
getAllCourses,
getCourseById
} from "../controllers/course.controller.js";
import authMiddleware from "../middleware/auth.middleware.js";
import adminMiddleware from "../middleware/admin.middleware.js";

const router = express.Router();

// Admin
router.post("/", authMiddleware, adminMiddleware, createCourse);

// Public / User
router.get("/", getAllCourses);
router.get("/:id", getCourseById);

export default router;
